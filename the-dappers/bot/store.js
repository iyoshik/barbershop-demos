import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DATA_DIR = path.join(__dirname, "data");
const LOCAL_DB_PATH = path.join(LOCAL_DATA_DIR, "orders.json");

function pickDefined(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null && v !== "") {
      out[k] = v;
    }
  }
  return out;
}

function createLocalStore() {
  function readDb() {
    try {
      if (!fs.existsSync(LOCAL_DB_PATH)) {
        return { orders: {}, events: [] };
      }
      const raw = fs.readFileSync(LOCAL_DB_PATH, "utf8");
      const parsed = JSON.parse(raw);
      return {
        orders: parsed.orders && typeof parsed.orders === "object" ? parsed.orders : {},
        events: Array.isArray(parsed.events) ? parsed.events : []
      };
    } catch {
      return { orders: {}, events: [] };
    }
  }

  function writeDb(db) {
    fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(db, null, 2), "utf8");
  }

  return {
    mode: "local-json",

    async upsertOrder(payload, eventType = "order_upserted", actorTgId = null) {
      const db = readDb();
      const now = new Date().toISOString();
      const orderCode = payload.order_code;
      const existing = db.orders[orderCode] || {
        order_code: orderCode,
        payment_method: "online",
        payment_status: "pending",
        delivery_status: "awaiting_payment",
        created_at: now
      };

      const incoming = pickDefined(payload);
      // Do not regress an already paid order back to pending/cash_reserved
      if (existing.payment_status === "paid" && incoming.payment_status && incoming.payment_status !== "paid") {
        delete incoming.payment_status;
      }

      const updated = {
        ...existing,
        ...incoming,
        order_code: orderCode,
        updated_at: now
      };

      db.orders[orderCode] = updated;
      db.events.push({
        order_code: orderCode,
        event_type: eventType,
        actor_tg_id: actorTgId,
        payload: {
          payment_method: updated.payment_method,
          payment_status: updated.payment_status
        },
        created_at: now
      });
      writeDb(db);
      return updated;
    },

    async bindClientToOrder({ orderCode, chatId, username, firstName, meta = {}, isCash = false }) {
      const db = readDb();
      const now = new Date().toISOString();
      const existing = db.orders[orderCode] || {
        order_code: orderCode,
        payment_method: isCash ? "cash" : "online",
        payment_status: isCash ? "cash_reserved" : "pending",
        delivery_status: "awaiting_payment",
        created_at: now
      };

      const cleanedMeta = pickDefined(meta);
      const nextStatus =
        existing.payment_status === "paid"
          ? "paid"
          : isCash
            ? "cash_reserved"
            : existing.payment_status || "pending";

      const updated = {
        ...cleanedMeta,
        ...existing,
        // Fill missing metadata fields from deep-link without overwriting richer API data
        package_id: existing.package_id || cleanedMeta.package_id || null,
        package_title: existing.package_title || cleanedMeta.package_title || null,
        price_label: existing.price_label || cleanedMeta.price_label || null,
        amount_uah: existing.amount_uah || cleanedMeta.amount_uah || null,
        bonus: existing.bonus || cleanedMeta.bonus || null,
        recipient_name: existing.recipient_name || cleanedMeta.recipient_name || null,
        delivery_channel: existing.delivery_channel || cleanedMeta.delivery_channel || "telegram",
        delivery_label: existing.delivery_label || cleanedMeta.delivery_label || null,
        certificate_type: existing.certificate_type || cleanedMeta.certificate_type || "electronic",
        order_code: orderCode,
        payment_method: existing.payment_status === "paid" ? existing.payment_method : (isCash ? "cash" : (existing.payment_method || "online")),
        payment_status: nextStatus,
        client_tg_chat_id: chatId,
        client_tg_username: username || existing.client_tg_username || null,
        client_tg_first_name: firstName || existing.client_tg_first_name || null,
        updated_at: now
      };

      db.orders[orderCode] = updated;
      db.events.push({
        order_code: orderCode,
        event_type: isCash ? "cash_reserved_via_bot" : "start_opened",
        actor_tg_id: chatId,
        payload: { username: username || null, isCash },
        created_at: now
      });
      writeDb(db);
      return updated;
    },

    async markCashAdminNotified(orderCode, adminMessageId) {
      const db = readDb();
      const existing = db.orders[orderCode];
      if (!existing) return null;
      existing.cash_admin_notified = true;
      if (adminMessageId) existing.admin_message_id = adminMessageId;
      existing.updated_at = new Date().toISOString();
      writeDb(db);
      return existing;
    },

    async getOrderByCode(orderCode) {
      const db = readDb();
      return db.orders[orderCode] || null;
    },

    async getActiveOrderByChatId(chatId) {
      const db = readDb();
      const list = Object.values(db.orders)
        .filter((o) => String(o.client_tg_chat_id) === String(chatId))
        .sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));

      if (list.length === 0) return null;
      return (
        list.find((o) => o.payment_status === "pending" || o.payment_status === "rejected") ||
        list[0]
      );
    },

    async saveReceipt({ orderCode, fileId, fileType, mimeType, caption, adminMessageId, actorId }) {
      const db = readDb();
      const now = new Date().toISOString();
      const existing = db.orders[orderCode];
      if (!existing) return null;

      const updated = {
        ...existing,
        payment_method: "online",
        payment_status: "receipt_submitted",
        receipt_file_id: fileId,
        receipt_file_type: fileType,
        receipt_mime_type: mimeType || null,
        receipt_caption: caption || null,
        receipt_submitted_at: now,
        admin_message_id: adminMessageId || existing.admin_message_id || null,
        updated_at: now
      };

      db.orders[orderCode] = updated;
      db.events.push({
        order_code: orderCode,
        event_type: "receipt_uploaded",
        actor_tg_id: actorId,
        payload: { fileType, mimeType: mimeType || null, adminMessageId },
        created_at: now
      });
      writeDb(db);
      return updated;
    },

    async reviewOrder({ orderCode, decision, adminId, adminName }) {
      const db = readDb();
      const now = new Date().toISOString();
      const existing = db.orders[orderCode];
      if (!existing) return null;

      const isApprove = decision === "approve";
      const updated = {
        ...existing,
        payment_status: isApprove ? "paid" : "rejected",
        delivery_status: isApprove ? "ready_to_send" : "awaiting_payment",
        paid_at: isApprove ? now : existing.paid_at || null,
        admin_reviewed_by: adminId,
        admin_reviewed_by_name: adminName || null,
        admin_reviewed_at: now,
        updated_at: now
      };

      db.orders[orderCode] = updated;
      db.events.push({
        order_code: orderCode,
        event_type: isApprove ? "payment_approved" : "payment_rejected",
        actor_tg_id: adminId,
        payload: { adminName: adminName || null },
        created_at: now
      });
      writeDb(db);
      return updated;
    }
  };
}

function createSupabaseStore(url, serviceRoleKey) {
  const supabase = createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  async function logEvent(orderCode, eventType, actorTgId, payload = {}) {
    const { error } = await supabase.from("certificate_order_events").insert({
      order_code: orderCode,
      event_type: eventType,
      actor_tg_id: actorTgId || null,
      payload
    });
    if (error) {
      console.error("[supabase] failed to insert event:", error.message);
    }
  }

  return {
    mode: "supabase",

    async upsertOrder(payload, eventType = "order_upserted", actorTgId = null) {
      const orderCode = payload.order_code;
      const { data: existing, error: findErr } = await supabase
        .from("certificate_orders")
        .select("*")
        .eq("order_code", orderCode)
        .maybeSingle();

      if (findErr) throw findErr;

      const incoming = pickDefined({
        order_code: orderCode,
        serial: payload.serial,
        package_id: payload.package_id,
        package_title: payload.package_title,
        price_label: payload.price_label,
        amount_uah: payload.amount_uah,
        bonus: payload.bonus,
        recipient_name: payload.recipient_name,
        sender_name: payload.sender_name,
        wish: payload.wish,
        certificate_type: payload.certificate_type,
        delivery_channel: payload.delivery_channel,
        delivery_contact: payload.delivery_contact,
        client_phone: payload.client_phone,
        client_telegram: payload.client_telegram,
        payment_method: payload.payment_method,
        payment_status: payload.payment_status,
        delivery_status: payload.delivery_status
      });

      if (existing && existing.payment_status === "paid" && incoming.payment_status !== "paid") {
        delete incoming.payment_status;
      }

      let order;
      if (existing) {
        const { data, error } = await supabase
          .from("certificate_orders")
          .update(incoming)
          .eq("order_code", orderCode)
          .select("*")
          .single();
        if (error) throw error;
        order = data;
      } else {
        const { data, error } = await supabase
          .from("certificate_orders")
          .insert({
            payment_method: "online",
            payment_status: "pending",
            delivery_status: "awaiting_payment",
            ...incoming
          })
          .select("*")
          .single();
        if (error) throw error;
        order = data;
      }

      await logEvent(orderCode, eventType, actorTgId, {
        payment_method: order.payment_method,
        payment_status: order.payment_status
      });
      return order;
    },

    async bindClientToOrder({ orderCode, chatId, username, firstName, meta = {}, isCash = false }) {
      const { data: existing, error: findErr } = await supabase
        .from("certificate_orders")
        .select("*")
        .eq("order_code", orderCode)
        .maybeSingle();

      if (findErr) throw findErr;
      const cleanedMeta = pickDefined(meta);

      let order;
      if (existing) {
        const patch = {
          client_tg_chat_id: chatId,
          client_tg_username: username || existing.client_tg_username,
          client_tg_first_name: firstName || existing.client_tg_first_name,
          package_id: existing.package_id || cleanedMeta.package_id || null,
          package_title: existing.package_title || cleanedMeta.package_title || null,
          price_label: existing.price_label || cleanedMeta.price_label || null,
          amount_uah: existing.amount_uah || cleanedMeta.amount_uah || null,
          bonus: existing.bonus || cleanedMeta.bonus || null,
          recipient_name: existing.recipient_name || cleanedMeta.recipient_name || null,
          delivery_channel: existing.delivery_channel || cleanedMeta.delivery_channel || "telegram",
          certificate_type: existing.certificate_type || cleanedMeta.certificate_type || "electronic"
        };
        if (existing.payment_status !== "paid" && isCash) {
          patch.payment_method = "cash";
          patch.payment_status = "cash_reserved";
        }
        const { data, error } = await supabase
          .from("certificate_orders")
          .update(patch)
          .eq("order_code", orderCode)
          .select("*")
          .single();
        if (error) throw error;
        order = data;
      } else {
        const { data, error } = await supabase
          .from("certificate_orders")
          .insert({
            order_code: orderCode,
            package_id: cleanedMeta.package_id || null,
            package_title: cleanedMeta.package_title || null,
            price_label: cleanedMeta.price_label || null,
            amount_uah: cleanedMeta.amount_uah || null,
            bonus: cleanedMeta.bonus || null,
            recipient_name: cleanedMeta.recipient_name || null,
            delivery_channel: cleanedMeta.delivery_channel || "telegram",
            certificate_type: cleanedMeta.certificate_type || "electronic",
            client_tg_chat_id: chatId,
            client_tg_username: username || null,
            client_tg_first_name: firstName || null,
            payment_method: isCash ? "cash" : "online",
            payment_status: isCash ? "cash_reserved" : "pending",
            delivery_status: "awaiting_payment"
          })
          .select("*")
          .single();
        if (error) throw error;
        order = data;
      }

      await logEvent(orderCode, isCash ? "cash_reserved_via_bot" : "start_opened", chatId, {
        username: username || null,
        isCash
      });
      return order;
    },

    async markCashAdminNotified(orderCode, adminMessageId) {
      if (!adminMessageId) return this.getOrderByCode(orderCode);
      const { data, error } = await supabase
        .from("certificate_orders")
        .update({ admin_message_id: adminMessageId })
        .eq("order_code", orderCode)
        .select("*")
        .maybeSingle();
      if (error) throw error;
      return data;
    },

    async getOrderByCode(orderCode) {
      const { data, error } = await supabase
        .from("certificate_orders")
        .select("*")
        .eq("order_code", orderCode)
        .maybeSingle();
      if (error) throw error;
      return data;
    },

    async getActiveOrderByChatId(chatId) {
      const { data, error } = await supabase
        .from("certificate_orders")
        .select("*")
        .eq("client_tg_chat_id", chatId)
        .order("updated_at", { ascending: false })
        .limit(10);

      if (error) throw error;
      if (!data || data.length === 0) return null;
      return (
        data.find((o) => o.payment_status === "pending" || o.payment_status === "rejected") ||
        data[0]
      );
    },

    async saveReceipt({ orderCode, fileId, fileType, mimeType, caption, adminMessageId, actorId }) {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from("certificate_orders")
        .update({
          payment_method: "online",
          payment_status: "receipt_submitted",
          receipt_file_id: fileId,
          receipt_file_type: fileType,
          receipt_mime_type: mimeType || null,
          receipt_caption: caption || null,
          receipt_submitted_at: now,
          admin_message_id: adminMessageId || null
        })
        .eq("order_code", orderCode)
        .select("*")
        .maybeSingle();

      if (error) throw error;
      if (data) {
        await logEvent(orderCode, "receipt_uploaded", actorId, {
          fileType,
          mimeType: mimeType || null,
          adminMessageId
        });
      }
      return data;
    },

    async reviewOrder({ orderCode, decision, adminId, adminName }) {
      const now = new Date().toISOString();
      const isApprove = decision === "approve";
      const patch = {
        payment_status: isApprove ? "paid" : "rejected",
        delivery_status: isApprove ? "ready_to_send" : "awaiting_payment",
        admin_reviewed_by: adminId,
        admin_reviewed_by_name: adminName || null,
        admin_reviewed_at: now
      };
      if (isApprove) {
        patch.paid_at = now;
      }

      const { data, error } = await supabase
        .from("certificate_orders")
        .update(patch)
        .eq("order_code", orderCode)
        .select("*")
        .maybeSingle();

      if (error) throw error;
      if (data) {
        await logEvent(orderCode, isApprove ? "payment_approved" : "payment_rejected", adminId, {
          adminName: adminName || null
        });
      }
      return data;
    }
  };
}

export function createOrderStore() {
  const url = (process.env.SUPABASE_URL || "").trim();
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  if (url && key) {
    return createSupabaseStore(url, key);
  }
  return createLocalStore();
}
