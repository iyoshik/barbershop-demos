const CONFIG = {
  testMode: true,
  brandName: "THE DAPPERS",
  established: "EST. 2025",
  seasonLabel: "НОВОРІЧНИЙ СЕЗОН 2027 • ПОДАРУНКИ ТА ЗАПИС",
  bottomCaption: "Подарунок до Нового року або візит у січні 2027",
  logoSrc: "assets/decor/emblem_the_dappers_2027.png",
  logoFallbackSrc: "assets/logo_the_dappers_transparent.png",
  logoSecondaryFallbackSrc: "assets/logo_the_dappers.jpg",
  qrBookingSrc: "assets/decor/qr_booking.png",
  qrTgTestSrc: "assets/decor/qr_tg_test.png",
  qrTgBrandSrc: "assets/decor/qr_tg_brand.png",
  qrInstagramSrc: "assets/decor/qr_instagram.png",
  qrYoutubeSrc: "assets/decor/qr_youtube.png",
  addressShort: "вул. Короленка, 2К, ЖК «MOZART», 2-й поверх",
  addressFull: "Дніпро, вул. Короленка, 2К, ЖК «MOZART», 2-й поверх",
  schedule: "Пн–Нд 10:00–21:00",
  bookingUrl: "https://dappers.altegio.me",
  instagramUrl: "https://instagram.com/the_dappers",
  youtubeUrl: "https://youtube.com/@the_dappers",
  brandTelegram: "the_dappers",
  contactType: "tg",
  contactValue: "Vl_Yosh",
  phone: "",
  ctaLabel: "Оформити та упакувати сертифікат",
  // Registry persistence & external integration hooks (optional backend API / payment acquiring)
  registryStorageKey: "the_dappers_certificates_2027_v1",
  registryApiUrl: "",
  paymentGatewayUrl: "",
  notes: [
    "Вартість послуги залежить від категорії майстра",
    "Діють знижки на комплекси",
    "Паркінг — за дзвінком адміністратору"
  ],
  // TODO: обсудить с руководством акцию -10% на бронь января
  docTitle: "ПОДАРУНКОВИЙ СЕРТИФІКАТ",
  docSubtitle: "НА ПОСЛУГИ БАРБЕРШОПУ",
  packages: [
    {
      id: "haircut-complex",
      title: "Стрижка комплексна",
      price: "1 100 грн",
      desc: "Ножиці, машинка та фінальне укладання."
    },
    {
      id: "haircut-beard",
      title: "Стрижка + борода",
      price: "1 500 грн",
      desc: "Комплекс стрижки з оформленням бороди та гарячими рушниками."
    },
    {
      id: "father-son",
      title: "Батько і син (комплекс)",
      price: "1 600 грн",
      desc: "Стрижка для тата та сина від одного майстра з фірмовим укладанням."
    }
  ],
  bonuses: [
    "Гоління",
    "Ваксинг",
    "Маска-скраб для шкіри голови"
  ],
  wishPresets: [
    "Щоб у 2027-му рівними були не лише канти, а й справи!",
    "Новий рік — нова стрижка, старий добрий ти. Зі святом!",
    "Нехай гострішими за наші ножиці будуть лише твої жарти!",
    "Борода в порядку, голова свіжа — можна й у 2027-й заходити!"
  ],
  deliveryMethods: [
    {
      id: "email",
      label: "Email",
      contactLabel: "Email отримувача або покупця",
      placeholder: "name@example.com",
      inputType: "email",
      inputMode: "email",
      autocomplete: "email"
    },
    {
      id: "telegram",
      label: "Telegram",
      contactLabel: "Telegram для доставки",
      placeholder: "@username або номер телефону для Telegram",
      inputType: "text",
      inputMode: "text",
      autocomplete: "off"
    },
    {
      id: "instagram",
      label: "Instagram Direct",
      contactLabel: "Instagram Direct",
      placeholder: "@username в Instagram (для відправки в Direct)",
      inputType: "text",
      inputMode: "text",
      autocomplete: "off"
    },
    {
      id: "viber",
      label: "Viber",
      contactLabel: "Viber для доставки",
      placeholder: "Номер телефону для Viber",
      inputType: "tel",
      inputMode: "tel",
      autocomplete: "tel"
    },
    {
      id: "envelope",
      label: "У фірмовому конверті (під ялинку)",
      contactLabel: "Телефон для зв'язку та узгодження отримання",
      placeholder: "+38 (0__) ___-__-__",
      inputType: "tel",
      inputMode: "tel",
      autocomplete: "tel"
    }
  ]
};

(function initTheDappersHoliday2027() {
  function formatToday() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  function makeSerialNumber() {
    const now = new Date();
    const rand = Math.floor(100 + Math.random() * 900);
    const tail = String((now.getMinutes() * 13 + now.getSeconds() * 7 + rand) % 900 + 100);
    return `№ 2027-${tail}`;
  }

  const state = {
    packageId: CONFIG.packages[0].id,
    bonus: CONFIG.bonuses[0],
    recipientName: "",
    senderName: "",
    clientPhone: "",
    clientTelegram: "",
    clientViber: "",
    wish: CONFIG.wishPresets[0],
    deliveryId: CONFIG.deliveryMethods[0].id,
    deliveryContacts: {
      email: "",
      telegram: "",
      instagram: "",
      viber: "",
      envelope: ""
    },
    issueDate: formatToday(),
    serial: makeSerialNumber(),
    activeOrder: null,
    adminMode: false
  };

  const els = {
    certMount: document.getElementById("printable-certificate"),
    adminCertBar: document.getElementById("admin-cert-bar"),
    adminExitBtn: document.getElementById("admin-exit-btn"),
    adminTrigger: document.getElementById("admin-trigger"),
    quickPrintBtn: document.getElementById("quick-print-btn"),
    quickPngBtn: document.getElementById("quick-png-btn"),
    adminRegistryCount: document.getElementById("admin-registry-count"),
    adminRegistryList: document.getElementById("admin-registry-list"),
    registryExportCsvBtn: document.getElementById("registry-export-csv-btn"),
    registryExportJsonBtn: document.getElementById("registry-export-json-btn"),
    registryClearBtn: document.getElementById("registry-clear-btn"),

    packageList: document.getElementById("package-list"),
    recipientInput: document.getElementById("recipient-input"),
    recipientClear: document.getElementById("recipient-clear"),
    senderInput: document.getElementById("sender-input"),
    bonusSelect: document.getElementById("bonus-select"),
    wishPresets: document.getElementById("wish-presets"),
    wishInput: document.getElementById("wish-input"),
    clientPhoneInput: document.getElementById("client-phone-input"),
    clientTgInput: document.getElementById("client-tg-input"),
    clientViberInput: document.getElementById("client-viber-input"),
    deliverySelect: document.getElementById("delivery-select"),
    deliveryContactBlock: document.getElementById("delivery-contact-block"),
    deliveryContactLabel: document.getElementById("delivery-contact-label"),
    deliveryContactInput: document.getElementById("delivery-contact-input"),
    formStart: document.getElementById("form-start"),
    reviewSection: document.getElementById("certificate-review-section"),
    reviewCta: document.getElementById("review-cta"),
    reviewCtaText: document.getElementById("review-cta-text"),
    confirmPackBtn: document.getElementById("confirm-pack-btn"),
    reviewEditBtn: document.getElementById("review-edit-btn"),
    ctaHelper: document.getElementById("cta-helper"),

    overlay: document.getElementById("envelope-overlay"),
    overlayBackdrop: document.getElementById("overlay-backdrop"),
    overlayClose: document.getElementById("overlay-close"),
    envelopeStage: document.getElementById("envelope-stage"),
    envCardPackage: document.getElementById("env-card-package"),
    envCardBonus: document.getElementById("env-card-bonus"),
    envCardRecipient: document.getElementById("env-card-recipient"),
    envSummaryScenario: document.getElementById("env-summary-scenario"),
    envSumTo: document.getElementById("env-sum-to"),
    envSumFromRow: document.getElementById("env-sum-from-row"),
    envSumFrom: document.getElementById("env-sum-from"),
    envSumDelivery: document.getElementById("env-sum-delivery"),
    envSumPackage: document.getElementById("env-sum-package"),
    envSumBonus: document.getElementById("env-sum-bonus"),
    envSumWish: document.getElementById("env-sum-wish"),
    envSumSerial: document.getElementById("env-sum-serial"),

    paymentChoiceBox: document.getElementById("payment-choice-box"),
    paymentStatusPill: document.getElementById("payment-status-pill"),
    paymentGateNote: document.getElementById("payment-gate-note"),
    paymentChoiceButtons: document.getElementById("payment-choice-buttons"),
    payOnlineBtn: document.getElementById("pay-online-btn"),
    payOnlineText: document.getElementById("pay-online-text"),
    payCashBtn: document.getElementById("pay-cash-btn"),
    payCashText: document.getElementById("pay-cash-text"),
    orderFinishBtn: document.getElementById("order-finish-btn"),
    orderFinishText: document.getElementById("order-finish-text"),
    eDeliveryStatus: document.getElementById("e-delivery-status"),

    adminOverlayBox: document.getElementById("admin-overlay-box"),
    adminOrderIdTag: document.getElementById("admin-order-id-tag"),
    adminApproveBtn: document.getElementById("admin-approve-btn"),
    adminApproveText: document.getElementById("admin-approve-text"),
    adminDispatchImageBtn: document.getElementById("admin-dispatch-image-btn"),
    adminDispatchImageText: document.getElementById("admin-dispatch-image-text"),
    overlayPrintBtn: document.getElementById("overlay-print-btn"),
    overlayPngBtn: document.getElementById("overlay-png-btn"),
    overlayCopyCleanBtn: document.getElementById("overlay-copy-clean-btn"),
    overlayCopyCleanText: document.getElementById("overlay-copy-clean-text"),
    overlayAdminSendLink: document.getElementById("overlay-admin-send-link"),
    overlayAdminSendText: document.getElementById("overlay-admin-send-text"),
    overlayVcardAddress: document.getElementById("overlay-vcard-address"),
    overlayVcardSchedule: document.getElementById("overlay-vcard-schedule"),
    overlayVcardPhone: document.getElementById("overlay-vcard-phone"),
    overlayMessagePreview: document.getElementById("overlay-message-preview"),
    overlayReplayBtn: document.getElementById("overlay-replay-btn"),
    overlayEditBtn: document.getElementById("overlay-edit-btn")
  };

  let copyResetTimer = null;
  let closeOverlayTimer = null;

  function getActiveTelegramHandle() {
    return CONFIG.testMode ? CONFIG.contactValue : (CONFIG.brandTelegram || CONFIG.contactValue);
  }

  function getActiveTelegramUrl() {
    return `https://t.me/${getActiveTelegramHandle()}`;
  }

  function getActiveQrTgSrc() {
    return CONFIG.testMode ? CONFIG.qrTgTestSrc : CONFIG.qrTgBrandSrc;
  }

  function setupLogoFallback(logoImg, logoFallback) {
    if (!logoImg || !logoFallback) return;

    const showFallback = () => {
      logoImg.hidden = true;
      logoFallback.hidden = false;
    };

    const showImage = () => {
      logoImg.hidden = false;
      logoFallback.hidden = true;
    };

    logoImg.addEventListener("error", () => {
      if (!logoImg.dataset.fb && CONFIG.logoFallbackSrc) {
        logoImg.dataset.fb = "1";
        logoImg.src = CONFIG.logoFallbackSrc;
      } else if (logoImg.dataset.fb === "1" && CONFIG.logoSecondaryFallbackSrc) {
        logoImg.dataset.fb = "2";
        logoImg.classList.add("is-screen-blend");
        logoImg.src = CONFIG.logoSecondaryFallbackSrc;
      } else {
        showFallback();
      }
    });

    logoImg.addEventListener("load", () => {
      if (logoImg.naturalWidth > 0) {
        showImage();
      } else {
        showFallback();
      }
    });

    if (logoImg.complete) {
      if (logoImg.naturalWidth === 0) {
        showFallback();
      } else {
        showImage();
      }
    }
  }

  function createPackageBaubleImg() {
    const img = document.createElement("img");
    img.className = "pkg-bauble-img";
    img.src = "assets/decor/bauble.png";
    img.alt = "";
    img.width = 160;
    img.height = 190;
    img.decoding = "async";
    img.setAttribute("aria-hidden", "true");
    return img;
  }

  function getActivePackage() {
    return CONFIG.packages.find((p) => p.id === state.packageId) || CONFIG.packages[0];
  }

  function getActiveDelivery() {
    return CONFIG.deliveryMethods.find((d) => d.id === state.deliveryId) || CONFIG.deliveryMethods[0];
  }

  function getActiveDeliveryContact() {
    if (state.deliveryId === "email" || state.deliveryId === "instagram") {
      return (state.deliveryContacts[state.deliveryId] || "").trim();
    }
    if (state.deliveryId === "telegram") {
      return (state.clientTelegram || state.clientPhone || "").trim();
    }
    if (state.deliveryId === "viber") {
      return (state.clientViber || state.clientPhone || "").trim();
    }
    return (state.clientPhone || state.clientTelegram || state.clientViber || "").trim();
  }

  function isElectronicChannel(deliveryId) {
    return deliveryId !== "envelope";
  }

  function makeUniqueOrderId() {
    const ts = Date.now().toString(36).toUpperCase().slice(-5);
    const rnd = Math.floor(1000 + Math.random() * 9000);
    return `TD-2027-${ts}${rnd}`;
  }

  function makeOrderFingerprint() {
    return [
      state.packageId,
      state.bonus.trim().toLowerCase(),
      state.recipientName.trim().toLowerCase(),
      state.senderName.trim().toLowerCase(),
      state.wish.trim().toLowerCase(),
      state.clientPhone.trim().toLowerCase(),
      state.clientTelegram.trim().toLowerCase(),
      state.clientViber.trim().toLowerCase(),
      state.deliveryId,
      getActiveDeliveryContact().toLowerCase()
    ].join("|");
  }

  // ============================================================
  // Idempotent Certificate Registry (localStorage + webhook/bot API)
  // ============================================================
  const dispatchedWebhookEvents = new Set();

  const CertificateRegistry = {
    getAll() {
      if (typeof localStorage === "undefined") return [];
      try {
        const raw = localStorage.getItem(CONFIG.registryStorageKey);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (_) {
        return [];
      }
    },

    saveAll(records) {
      if (typeof localStorage === "undefined") return;
      try {
        localStorage.setItem(CONFIG.registryStorageKey, JSON.stringify(records));
      } catch (_) {}
    },

    findByIdempotencyKey(key) {
      if (!key) return null;
      return this.getAll().find((item) => item.idempotencyKey === key) || null;
    },

    findByOrderId(orderId) {
      if (!orderId) return null;
      return this.getAll().find((item) => item.orderId === orderId) || null;
    },

    canSendElectronicImage(record) {
      return Boolean(
        record &&
        record.certificateType === "electronic" &&
        record.paymentStatus === "paid" &&
        record.adminApproved === true
      );
    },

    upsert(record, eventName = "order.created") {
      const list = this.getAll();
      const idx = list.findIndex((item) => item.orderId === record.orderId || item.serial === record.serial);
      let isNew = false;
      if (idx >= 0) {
        list[idx] = Object.assign({}, list[idx], record);
      } else {
        isNew = true;
        list.unshift(record);
      }
      this.saveAll(list.slice(0, 500));
      if (isNew || eventName !== "order.created") {
        this.syncToApi(list[idx >= 0 ? idx : 0], eventName);
      }
      return list[idx >= 0 ? idx : 0];
    },

    update(orderId, patch, eventName = "order.updated") {
      const list = this.getAll();
      const idx = list.findIndex((item) => item.orderId === orderId || item.serial === orderId);
      if (idx < 0) return null;
      list[idx] = Object.assign({}, list[idx], patch);
      this.saveAll(list);
      this.syncToApi(list[idx], eventName);
      return list[idx];
    },

    // Idempotent backend / webhook / Telegram bot sync hook (deduplicated per orderId + eventName)
    syncToApi(record, eventName = "order.sync") {
      if (!record || !record.orderId) return;
      const dedupeKey = `${record.orderId}:${eventName}`;
      if (dispatchedWebhookEvents.has(dedupeKey)) return;
      dispatchedWebhookEvents.add(dedupeKey);

      const url = (CONFIG.registryApiUrl || "").trim();
      if (!url || typeof fetch !== "function") return;
      try {
        fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Idempotency-Key": dedupeKey
          },
          body: JSON.stringify({ event: eventName, orderId: record.orderId, record })
        }).catch(() => {});
      } catch (_) {}
    },

    clear() {
      dispatchedWebhookEvents.clear();
      this.saveAll([]);
    },

    toCsv() {
      const cols = [
        "orderId", "serial", "issueDate", "createdAt", "packageTitle", "price", "bonus",
        "recipient", "sender", "wish", "certificateType",
        "clientPhone", "clientTelegram", "clientViber",
        "deliveryChannel", "deliveryLabel", "deliveryContact",
        "paymentMethod", "paymentStatus", "paidAt", "adminApproved", "approvedAt",
        "deliveryStatus", "sentAt", "adminRoute"
      ];
      const escapeCell = (val) => `"${String(val == null ? "" : val).replace(/"/g, '""')}"`;
      const rows = [cols.join(",")];
      this.getAll().forEach((rec) => {
        rows.push(cols.map((k) => escapeCell(rec[k])).join(","));
      });
      return "\uFEFF" + rows.join("\n");
    },

    toJson() {
      return JSON.stringify(this.getAll(), null, 2);
    }
  };

  if (typeof window !== "undefined") {
    window.THE_DAPPERS_REGISTRY = CertificateRegistry;
  }

  function downloadTextFile(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (_) {}
  }

  function formatPaymentLabel(status) {
    if (status === "paid") return "Онлайн · Оплачено ✓";
    if (status === "cash_pending") return "Готівкою · Очікує зв'язку";
    return "Очікує вибору оплати";
  }

  function formatDeliveryStatusLabel(status) {
    if (status === "sent") return "Картинку відправлено ✓";
    if (status === "approved_ready_to_send") return "Дозволено до відправки ✓";
    if (status === "awaiting_admin_approval") return "Очікує підтвердження адміна";
    if (status === "cash_callback_requested") return "Заявка на зв'язок (готівка)";
    if (status === "preparing") return "У підготовці (конверт)";
    return "Очікує оплати";
  }

  function renderAdminRegistry() {
    if (!els.adminRegistryList || !els.adminRegistryCount) return;
    const list = CertificateRegistry.getAll();
    els.adminRegistryCount.textContent = `${list.length} запис(ів)`;
    els.adminRegistryList.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("p");
      empty.className = "registry-empty";
      empty.textContent = "Журнал порожній. Оформлені сертифікати з'являться тут автоматично.";
      els.adminRegistryList.appendChild(empty);
      return;
    }

    list.slice(0, 25).forEach((rec) => {
      const row = document.createElement("div");
      row.className = "registry-row";

      const top = document.createElement("div");
      top.className = "registry-row-top";

      const serialEl = document.createElement("span");
      serialEl.className = "registry-serial";
      serialEl.textContent = rec.serial;

      const dateEl = document.createElement("span");
      dateEl.className = "registry-date";
      dateEl.textContent = rec.issueDate;

      top.appendChild(serialEl);
      top.appendChild(dateEl);

      const main = document.createElement("div");
      main.className = "registry-main";
      main.textContent = `${rec.recipient || "—"} · ${rec.packageTitle} (${rec.price})`;

      const meta = document.createElement("div");
      meta.className = "registry-meta";

      const typeBadge = document.createElement("span");
      typeBadge.className = "registry-badge";
      typeBadge.textContent = rec.certificateType === "envelope" ? "Конверт" : `Електронний · ${rec.deliveryLabel}`;

      const payBadge = document.createElement("span");
      payBadge.className = `registry-badge ${rec.paymentStatus === "paid" ? "registry-badge--paid" : "registry-badge--pending"}`;
      payBadge.textContent = formatPaymentLabel(rec.paymentStatus);

      const delivBadge = document.createElement("span");
      delivBadge.className = `registry-badge ${rec.deliveryStatus === "sent" ? "registry-badge--sent" : ""}`;
      delivBadge.textContent = formatDeliveryStatusLabel(rec.deliveryStatus);

      meta.appendChild(typeBadge);
      meta.appendChild(payBadge);
      meta.appendChild(delivBadge);

      if (rec.deliveryContact) {
        const contactBadge = document.createElement("span");
        contactBadge.className = "registry-badge";
        contactBadge.textContent = rec.deliveryContact;
        meta.appendChild(contactBadge);
      }

      row.appendChild(top);
      row.appendChild(main);
      row.appendChild(meta);
      els.adminRegistryList.appendChild(row);
    });
  }

  // 100% CLEAN Certificate Text (certificate_poster_4qr_2027.jpg: ONLY КОМУ, ПОСЛУГА, БОНУС, ВІД КОГО — zero date/serial/price/contacts!)
  function buildCleanCertificateText() {
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();
    const cleanSender = state.senderName.trim();
    const cleanWish = state.wish.trim();
    const cleanBonus = (state.bonus || CONFIG.bonuses[0]).trim();
    const adminPhone = (CONFIG.phone || "").trim();
    const tgHandle = getActiveTelegramHandle();
    const tgUrl = getActiveTelegramUrl();

    const lines = [
      `NEW YEAR 2027 · SPECIAL EDITION`,
      `${CONFIG.brandName} (${CONFIG.established})`,
      `${CONFIG.docTitle} — ${CONFIG.docSubtitle}`,
      "────────────────────────",
      `КОМУ: ${cleanName || "—"}`,
      `ПОСЛУГА: ${pkg.title}`,
      `БОНУС: ${cleanBonus}`,
      `ВІД КОГО: ${cleanSender || "—"}`,
      "────────────────────────",
      `З НОВИМ РОКОМ 2027 · HAPPY NEW YEAR 2027`
    ];

    if (cleanWish) {
      lines.push(`ПОБАЖАННЯ: «${cleanWish}»`);
    }

    lines.push(
      "",
      `THE DAPPERS BARBERSHOP · ДНІПРО`,
      `Адреса: ${CONFIG.addressFull}`,
      `Графік: ${CONFIG.schedule}`,
      `Сайт: ${CONFIG.bookingUrl}`,
      `Telegram: @${tgHandle} (${tgUrl})`,
      `Instagram: ${CONFIG.instagramUrl}`,
      `YouTube: ${CONFIG.youtubeUrl}`
    );

    if (adminPhone) {
      lines.push(`Телефон: ${adminPhone}`);
    }

    return lines.join("\n");
  }

  // Internal Admin Order Payload (keeps ID, serial, date, price, client Phone/TG/Viber & channel for admin ONLY!)
  function buildAdminRequestMessage() {
    const pkg = getActivePackage();
    const delivery = getActiveDelivery();
    const contactVal = getActiveDeliveryContact();
    const cleanCert = buildCleanCertificateText();
    const order = state.activeOrder;
    const payStatus = order
      ? formatPaymentLabel(order.paymentStatus)
      : "Очікує вибору оплати";
    const certTypeLabel = isElectronicChannel(delivery.id) ? "Електронний" : "У фірмовому конверті";
    const approvalStatus = order && order.adminApproved ? "Підтверджено ✓" : "Потребує підтвердження";

    const payMethodLabel = order && order.paymentMethod === "cash"
      ? "Оплата готівкою (зв'язатися з клієнтом)"
      : (order && order.paymentMethod === "online" ? "Оплата онлайн" : "Ще не обрано");

    const adminLines = [
      "",
      "────────────────────────",
      `ID заявки: ${order ? order.orderId : "—"} (${state.serial} · ${state.issueDate})`,
      `Вартість пакета: ${pkg.price}`,
      `Бонус: ${state.bonus}`,
      `Тип: ${certTypeLabel}`,
      `Канал отримання: ${delivery.label}`,
      `Телефон клієнта: ${state.clientPhone.trim() || "не вказано"}`,
      `Telegram клієнта: ${state.clientTelegram.trim() || "не вказано"}`,
      `Viber клієнта: ${state.clientViber.trim() || "не вказано"}`,
      `Контакт доставки: ${contactVal || "не вказано"}`,
      `Спосіб оплати: ${payMethodLabel}`,
      `Статус оплати: ${payStatus}`
    ];

    if (isElectronicChannel(delivery.id)) {
      adminLines.push(`Підтвердження відправки картинки: ${approvalStatus}`);
    }

    return `${cleanCert}${adminLines.join("\n")}`;
  }

  function buildAdminTelegramUrl(message) {
    return `https://t.me/${CONFIG.contactValue}?text=${encodeURIComponent(message)}`;
  }

  function setAdminMode(enabled, persist = true) {
    state.adminMode = Boolean(enabled);
    if (els.adminCertBar) els.adminCertBar.hidden = !state.adminMode;
    if (els.adminOverlayBox) els.adminOverlayBox.hidden = !state.adminMode;
    if (state.adminMode) renderAdminRegistry();
    if (persist && typeof sessionStorage !== "undefined") {
      try {
        if (state.adminMode) {
          sessionStorage.setItem("td_admin_2027", "1");
        } else {
          sessionStorage.removeItem("td_admin_2027");
        }
      } catch (_) {}
    }
  }

  function initAdminMode() {
    let shouldEnable = false;
    try {
      if (typeof window !== "undefined" && window.location && typeof URLSearchParams !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.get("admin") === "1") shouldEnable = true;
      }
      if (!shouldEnable && typeof sessionStorage !== "undefined") {
        if (sessionStorage.getItem("td_admin_2027") === "1") shouldEnable = true;
      }
    } catch (_) {}

    setAdminMode(shouldEnable, false);

    // Subtle 5-tap gesture on footer signature unlocks/toggles Admin Mode discreetly
    if (els.adminTrigger) {
      let taps = 0;
      let tapTimer = null;
      els.adminTrigger.addEventListener("click", () => {
        taps += 1;
        if (tapTimer) clearTimeout(tapTimer);
        if (taps >= 5) {
          taps = 0;
          setAdminMode(!state.adminMode, true);
          return;
        }
        tapTimer = setTimeout(() => {
          taps = 0;
        }, 2400);
      });
    }

    if (els.adminExitBtn) {
      els.adminExitBtn.addEventListener("click", () => setAdminMode(false, true));
    }
  }

  function renderStaticFromConfig() {
    const tgHandle = getActiveTelegramHandle();
    const adminPhone = (CONFIG.phone || "").trim();

    if (els.reviewCtaText) els.reviewCtaText.textContent = "Перевірити сертифікат";
    if (els.ctaHelper) {
      els.ctaHelper.textContent = "Спочатку покажемо готовий сертифікат для перевірки, потім упакуємо у конверт";
    }

    if (els.overlayVcardAddress) els.overlayVcardAddress.textContent = CONFIG.addressShort;
    if (els.overlayVcardSchedule) {
      els.overlayVcardSchedule.textContent = `${CONFIG.schedule} · Telegram: @${tgHandle}`;
    }
    if (els.overlayVcardPhone) {
      if (adminPhone) {
        els.overlayVcardPhone.hidden = false;
        els.overlayVcardPhone.textContent = `Телефон: ${adminPhone}`;
      } else {
        els.overlayVcardPhone.hidden = true;
      }
    }
  }

  function renderPackages() {
    els.packageList.innerHTML = "";
    const pkgMeta = [
      { weight: "0.66", freq: "19", phase: "0.4" },
      { weight: "0.78", freq: "23", phase: "1.9" },
      { weight: "0.71", freq: "21", phase: "2.8" }
    ];
    CONFIG.packages.forEach((pkg, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "package-card";
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(pkg.id === state.packageId));
      card.dataset.packageId = pkg.id;

      const meta = pkgMeta[idx % pkgMeta.length];
      const ornamentWrap = document.createElement("span");
      ornamentWrap.className = "pkg-ornament-wrap sway-item";
      ornamentWrap.dataset.type = "bauble";
      ornamentWrap.dataset.weight = meta.weight;
      ornamentWrap.dataset.freq = meta.freq;
      ornamentWrap.dataset.phase = meta.phase;
      ornamentWrap.setAttribute("aria-hidden", "true");
      ornamentWrap.appendChild(createPackageBaubleImg());

      const info = document.createElement("span");
      info.className = "package-info";

      const title = document.createElement("span");
      title.className = "package-title";
      title.textContent = pkg.title;

      const desc = document.createElement("span");
      desc.className = "package-desc";
      desc.textContent = pkg.desc;

      info.appendChild(title);
      info.appendChild(desc);

      const side = document.createElement("span");
      side.className = "package-side";

      const price = document.createElement("span");
      price.className = "package-price";
      price.textContent = pkg.price;

      const radio = document.createElement("span");
      radio.className = "package-radio";
      radio.setAttribute("aria-hidden", "true");

      side.appendChild(price);
      side.appendChild(radio);

      card.appendChild(ornamentWrap);
      card.appendChild(info);
      card.appendChild(side);

      card.addEventListener("click", () => {
        if (state.packageId === pkg.id) return;
        state.packageId = pkg.id;
        updateUI();
      });

      els.packageList.appendChild(card);
    });
  }

  function renderBonuses() {
    if (!els.bonusSelect) return;
    els.bonusSelect.innerHTML = "";
    CONFIG.bonuses.forEach((bonusName) => {
      const opt = document.createElement("option");
      opt.value = bonusName;
      opt.textContent = bonusName;
      if (bonusName === state.bonus) {
        opt.selected = true;
      }
      els.bonusSelect.appendChild(opt);
    });
    els.bonusSelect.value = state.bonus;
  }

  function renderWishPresets() {
    els.wishPresets.innerHTML = "";
    CONFIG.wishPresets.forEach((presetText) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "wish-chip";
      chip.textContent = presetText;
      chip.dataset.preset = presetText;
      chip.setAttribute("aria-pressed", String(state.wish.trim() === presetText));
      chip.addEventListener("click", () => {
        state.wish = presetText;
        els.wishInput.value = presetText;
        updateUI();
      });
      els.wishPresets.appendChild(chip);
    });
  }

  function renderDeliveryMethods() {
    if (!els.deliverySelect) return;
    els.deliverySelect.innerHTML = "";
    CONFIG.deliveryMethods.forEach((method) => {
      const opt = document.createElement("option");
      opt.value = method.id;
      opt.textContent = method.label;
      if (method.id === state.deliveryId) {
        opt.selected = true;
      }
      els.deliverySelect.appendChild(opt);
    });
    els.deliverySelect.value = state.deliveryId;
  }

  function syncDeliveryContactField() {
    const method = getActiveDelivery();
    const needsExtraField = method.id === "email" || method.id === "instagram";
    if (els.deliveryContactBlock) {
      els.deliveryContactBlock.hidden = !needsExtraField;
    }
    if (els.deliveryContactLabel) {
      els.deliveryContactLabel.textContent = method.contactLabel;
    }
    if (els.deliveryContactInput) {
      els.deliveryContactInput.type = method.inputType || "text";
      els.deliveryContactInput.placeholder = method.placeholder || "";
      els.deliveryContactInput.setAttribute("inputmode", method.inputMode || "text");
      els.deliveryContactInput.setAttribute("autocomplete", method.autocomplete || "off");
      els.deliveryContactInput.value = state.deliveryContacts[method.id] || "";
    }
  }

  // Idempotent Order Creation (same form payload reuses exact orderId & serial — ZERO duplicates on repeated clicks!)
  function createOrUpdateActiveOrder() {
    const pkg = getActivePackage();
    const delivery = getActiveDelivery();
    const electronic = isElectronicChannel(delivery.id);
    const idempotencyKey = makeOrderFingerprint();

    const matched = CertificateRegistry.findByIdempotencyKey(idempotencyKey);
    if (matched) {
      state.serial = matched.serial;
      state.activeOrder = matched;
      if (els.serial) els.serial.textContent = state.serial;
      renderAdminRegistry();
      return state.activeOrder;
    }

    // If previous order already exists in registry under current serial, mint a brand-new unique serial & orderId
    const serialTaken = CertificateRegistry.getAll().some((r) => r.serial === state.serial);
    if (serialTaken) {
      state.serial = makeSerialNumber();
      if (els.serial) els.serial.textContent = state.serial;
    }

    const record = {
      orderId: makeUniqueOrderId(),
      idempotencyKey,
      serial: state.serial,
      createdAt: new Date().toISOString(),
      issueDate: state.issueDate,
      packageId: pkg.id,
      packageTitle: pkg.title,
      price: pkg.price,
      bonus: state.bonus,
      recipient: state.recipientName.trim() || "—",
      sender: state.senderName.trim(),
      wish: state.wish.trim(),
      certificateType: electronic ? "electronic" : "envelope",
      clientPhone: state.clientPhone.trim(),
      clientTelegram: state.clientTelegram.trim(),
      clientViber: state.clientViber.trim(),
      deliveryChannel: delivery.id,
      deliveryLabel: delivery.label,
      deliveryContact: getActiveDeliveryContact(),
      paymentMethod: null,
      paymentStatus: "unselected",
      paidAt: null,
      adminApproved: false,
      approvedAt: null,
      deliveryStatus: electronic ? "awaiting_payment" : "preparing",
      sentAt: null,
      adminRoute: `@${CONFIG.contactValue}`
    };

    state.activeOrder = CertificateRegistry.upsert(record, "order.created");
    renderAdminRegistry();
    return state.activeOrder;
  }

  function updatePaymentAndDeliveryUI() {
    const pkg = getActivePackage();
    const delivery = getActiveDelivery();
    const electronic = isElectronicChannel(delivery.id);
    const order = state.activeOrder;
    const isPaid = Boolean(order && order.paymentStatus === "paid");
    const isCash = Boolean(order && order.paymentMethod === "cash");
    const isApproved = Boolean(order && order.adminApproved === true);
    const isSent = Boolean(order && order.deliveryStatus === "sent");
    const hasChosenPayment = isPaid || isCash;
    const canDispatchImage = CertificateRegistry.canSendElectronicImage(order);
    const adminMessage = buildAdminRequestMessage();
    const adminTgUrl = buildAdminTelegramUrl(adminMessage);

    if (els.paymentStatusPill) {
      if (isSent) {
        els.paymentStatusPill.textContent = "Надіслано ✓";
      } else if (isPaid) {
        els.paymentStatusPill.textContent = "Оплату підтверджено ✓";
      } else if (isCash) {
        els.paymentStatusPill.textContent = "Оформлено ✓";
      } else {
        els.paymentStatusPill.textContent = "Очікує вибору";
      }
      els.paymentStatusPill.classList.toggle("is-paid", isPaid || isCash || isSent);
      els.paymentStatusPill.classList.toggle("is-pending", !hasChosenPayment && !isSent);
    }

    if (els.paymentGateNote) {
      if (isSent) {
        els.paymentGateNote.textContent = `Сертифікат підтверджено та підготовлено до отримання у ${delivery.label}.`;
      } else if (isPaid) {
        els.paymentGateNote.textContent = electronic
          ? `Дякуємо за онлайн-оплату! Після фінальної перевірки сертифікат буде надіслано у ${delivery.label}.`
          : `Дякуємо за онлайн-оплату! Ми підготуємо ваш сертифікат у фірмовому конверті THE DAPPERS і зв'яжемося для зручного отримання.`;
      } else if (isCash) {
        els.paymentGateNote.textContent = `Дякуємо! Ми зв'яжемося з вами найближчим часом, щоб узгодити оплату готівкою та зручне отримання сертифіката.`;
      } else {
        els.paymentGateNote.textContent = `Оберіть зручний спосіб оплати — онлайн (${pkg.price}) або готівкою при отриманні.`;
      }
    }

    if (els.paymentChoiceButtons) {
      els.paymentChoiceButtons.hidden = hasChosenPayment;
    }

    if (els.payOnlineText) {
      els.payOnlineText.textContent = `Оплатити онлайн · ${pkg.price}`;
    }

    if (els.payCashText) {
      els.payCashText.textContent = "Оплата готівкою";
    }

    if (els.orderFinishBtn && els.orderFinishText) {
      els.orderFinishBtn.hidden = !hasChosenPayment;
      els.orderFinishBtn.href = adminTgUrl;
      els.orderFinishText.textContent = "Завершити оформлення";
    }

    if (els.eDeliveryStatus) {
      els.eDeliveryStatus.hidden = !isSent;
      if (isSent) {
        els.eDeliveryStatus.textContent = `Картинку сертифіката дозволено та передано (${delivery.label}) ✓`;
      }
    }

    // Admin-only approval & gated image dispatch controls
    if (els.adminOrderIdTag) {
      els.adminOrderIdTag.textContent = order ? order.orderId : "PDF / PNG / TG";
    }
    if (els.adminApproveBtn && els.adminApproveText) {
      els.adminApproveBtn.hidden = !electronic || !order;
      els.adminApproveBtn.disabled = !isPaid || isApproved;
      els.adminApproveText.textContent = !isPaid
        ? "Спочатку очікується онлайн-оплата клієнта"
        : (isApproved ? "Оплату та видачу підтверджено адміном ✓" : "Підтвердити оплату та дозволити відправку картинки");
    }
    if (els.adminDispatchImageBtn && els.adminDispatchImageText) {
      els.adminDispatchImageBtn.hidden = !electronic || !order;
      els.adminDispatchImageBtn.disabled = !canDispatchImage;
      els.adminDispatchImageText.textContent = isSent
        ? `Картинку відправлено (${delivery.label}) ✓`
        : (canDispatchImage
          ? `Відправити картинку сертифіката (${delivery.label}) ✓`
          : "Відправка картинки заблокована (потрібна оплата + підтвердження адміна)");
    }

    if (els.overlayAdminSendLink) {
      els.overlayAdminSendLink.href = adminTgUrl;
    }
    if (els.overlayAdminSendText) {
      els.overlayAdminSendText.textContent = `Відкрити заявку в Telegram (@${CONFIG.contactValue}) ↗`;
    }
    if (els.overlayMessagePreview) {
      els.overlayMessagePreview.textContent = adminMessage;
    }
  }

  function handleOnlinePaymentConfirm() {
    if (!state.activeOrder) {
      createOrUpdateActiveOrder();
    }
    // Idempotent guard: never duplicate online payment confirmation
    if (state.activeOrder.paymentStatus === "paid") return;

    const gateway = (CONFIG.paymentGatewayUrl || "").trim();
    if (gateway && typeof window !== "undefined" && typeof window.open === "function") {
      const sep = gateway.includes("?") ? "&" : "?";
      window.open(
        `${gateway}${sep}orderId=${encodeURIComponent(state.activeOrder.orderId)}&serial=${encodeURIComponent(state.serial)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }

    const electronic = isElectronicChannel(state.activeOrder.deliveryChannel);
    state.activeOrder = CertificateRegistry.update(
      state.activeOrder.orderId,
      {
        paymentMethod: "online",
        paymentStatus: "paid",
        paidAt: new Date().toISOString(),
        adminApproved: false,
        deliveryStatus: electronic ? "awaiting_admin_approval" : "preparing"
      },
      "order.paid"
    ) || state.activeOrder;

    renderAdminRegistry();
    updatePaymentAndDeliveryUI();
  }

  function handleCashPaymentConfirm() {
    if (!state.activeOrder) {
      createOrUpdateActiveOrder();
    }
    // Idempotent guard: never overwrite an already paid online order or duplicate cash selection
    if (state.activeOrder.paymentStatus === "paid" || state.activeOrder.paymentMethod === "cash") return;

    state.activeOrder = CertificateRegistry.update(
      state.activeOrder.orderId,
      {
        paymentMethod: "cash",
        paymentStatus: "cash_pending",
        adminApproved: false,
        deliveryStatus: "cash_callback_requested"
      },
      "order.cash_selected"
    ) || state.activeOrder;

    renderAdminRegistry();
    updatePaymentAndDeliveryUI();
  }

  function handleAdminApproveElectronic() {
    if (!state.activeOrder || state.activeOrder.certificateType !== "electronic") return;
    // Hard gate: administrator can only approve after online payment succeeded
    if (state.activeOrder.paymentStatus !== "paid") return;
    if (state.activeOrder.adminApproved === true) return;

    state.activeOrder = CertificateRegistry.update(
      state.activeOrder.orderId,
      {
        adminApproved: true,
        approvedAt: new Date().toISOString(),
        deliveryStatus: "approved_ready_to_send"
      },
      "order.admin_approved"
    ) || state.activeOrder;

    renderAdminRegistry();
    updatePaymentAndDeliveryUI();
  }

  function handleAdminDispatchElectronicImage() {
    // Hard dual-gate: NEVER dispatch electronic certificate image without BOTH online payment AND admin approval!
    if (!CertificateRegistry.canSendElectronicImage(state.activeOrder)) return;

    exportCertificatePng();

    state.activeOrder = CertificateRegistry.update(
      state.activeOrder.orderId,
      {
        deliveryStatus: "sent",
        sentAt: new Date().toISOString()
      },
      "order.dispatched"
    ) || state.activeOrder;

    renderAdminRegistry();
    updatePaymentAndDeliveryUI();
  }

  function updateOverlayContent() {
    const pkg = getActivePackage();
    const delivery = getActiveDelivery();
    const cleanName = state.recipientName.trim();
    const cleanSender = state.senderName.trim();
    const cleanWish = state.wish.trim();

    els.envCardPackage.textContent = pkg.title;
    if (els.envCardBonus) els.envCardBonus.textContent = `Бонус: ${state.bonus}`;
    els.envCardRecipient.textContent = `Для кого: ${cleanName || "—"}`;

    if (els.envSummaryScenario) {
      els.envSummaryScenario.textContent = isElectronicChannel(delivery.id)
        ? "Електронний сертифікат"
        : "У фірмовому конверті";
    }
    els.envSumTo.textContent = cleanName || "—";
    if (els.envSumFromRow && els.envSumFrom) {
      els.envSumFromRow.hidden = !cleanSender;
      els.envSumFrom.textContent = cleanSender || "—";
    }
    if (els.envSumDelivery) els.envSumDelivery.textContent = delivery.label;
    els.envSumPackage.textContent = pkg.title;
    if (els.envSumBonus) els.envSumBonus.textContent = state.bonus;
    els.envSumWish.textContent = cleanWish || "—";
    if (els.envSumSerial) els.envSumSerial.textContent = `${state.issueDate} · ${state.serial}`;

    updatePaymentAndDeliveryUI();
  }

  // ====================================================================
  // Single Unified Code-Driven Certificate Template (Preview / Print / Export)
  // Zero raster poster overlay, zero brackets/lines/date/serial/price/contacts.
  // ====================================================================
  function getCertificateModel() {
    const pkg = getActivePackage();
    const cleanRecipient = state.recipientName.trim();
    const cleanSender = state.senderName.trim();
    const cleanWish = state.wish.trim();
    const adminPhone = (CONFIG.phone || "").trim();
    const metaParts = [CONFIG.schedule, CONFIG.bookingUrl.replace(/^https?:\/\//, "")];
    if (adminPhone) metaParts.push(adminPhone);

    return {
      emblemSrc: CONFIG.logoSrc,
      brandName: CONFIG.brandName,
      established: CONFIG.established,
      docTitle: CONFIG.docTitle,
      docSubtitle: CONFIG.docSubtitle,
      fields: [
        { key: "recipient", id: "cert-recipient-value", label: "КОМУ", value: cleanRecipient || "—", isEmpty: !cleanRecipient },
        { key: "service", id: "cert-package-name", label: "ПОСЛУГА", value: pkg.title, isEmpty: false },
        { key: "bonus", id: "cert-bonus-value", label: "БОНУС", value: state.bonus || CONFIG.bonuses[0], isEmpty: false },
        { key: "sender", id: "cert-sender-value", label: "ВІД КОГО", value: cleanSender || "—", isEmpty: !cleanSender }
      ],
      holidayTag: "З НОВИМ РОКОМ 2027 · HAPPY NEW YEAR 2027",
      wish: cleanWish ? `«${cleanWish}»` : "",
      qrs: [
        { key: "site", id: "qr-booking-img", linkId: "cert-qr-booking-link", label: "Сайт", href: CONFIG.bookingUrl, src: CONFIG.qrBookingSrc },
        { key: "telegram", id: "qr-tg-img", linkId: "cert-qr-tg-link", label: "Telegram", href: getActiveTelegramUrl(), src: getActiveQrTgSrc() },
        { key: "instagram", id: "qr-ig-img", linkId: "cert-qr-ig-link", label: "Instagram", href: CONFIG.instagramUrl, src: CONFIG.qrInstagramSrc },
        { key: "youtube", id: "qr-yt-img", linkId: "cert-qr-yt-link", label: "YouTube", href: CONFIG.youtubeUrl, src: CONFIG.qrYoutubeSrc }
      ],
      barbershopHead: "THE DAPPERS BARBERSHOP • ДНІПРО",
      address: CONFIG.addressShort,
      meta: metaParts.join(" • ")
    };
  }

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function buildWishOrnamentSvg() {
    const svg = createSvgEl("svg", {
      class: "cert-wish-ornament",
      viewBox: "0 0 120 26",
      width: "120",
      height: "26",
      fill: "none",
      "aria-hidden": "true"
    });
    svg.appendChild(createSvgEl("path", {
      d: "M8 7H48M72 7H112",
      stroke: "#C89D54",
      "stroke-opacity": "0.58",
      "stroke-width": "0.9",
      "stroke-linecap": "round"
    }));
    svg.appendChild(createSvgEl("path", { d: "M48 7L53 4.5L56 7L53 9.5Z", fill: "#C89D54", "fill-opacity": "0.72" }));
    svg.appendChild(createSvgEl("path", { d: "M72 7L67 4.5L64 7L67 9.5Z", fill: "#C89D54", "fill-opacity": "0.72" }));
    svg.appendChild(createSvgEl("line", { x1: "60", y1: "7", x2: "60", y2: "12", stroke: "#C89D54", "stroke-width": "1" }));
    svg.appendChild(createSvgEl("rect", { x: "58", y: "11", width: "4", height: "2.4", rx: "0.6", fill: "#C89D54" }));
    svg.appendChild(createSvgEl("circle", { cx: "60", cy: "18.5", r: "5", fill: "#14161B", stroke: "#C89D54", "stroke-width": "1.15" }));
    svg.appendChild(createSvgEl("circle", { cx: "58.4", cy: "16.8", r: "1.2", fill: "#E6C78A", "fill-opacity": "0.7" }));
    return svg;
  }

  let certDomRefs = null;

  function ensureCertificateCardDom(mountEl, model) {
    if (!mountEl) return null;
    if (certDomRefs && certDomRefs.mount === mountEl && mountEl.dataset.certRendered === "1") {
      return certDomRefs;
    }

    mountEl.innerHTML = "";
    mountEl.dataset.certRendered = "1";

    // 4 subtle mid-edge gold diamond ornaments
    ["top", "bottom", "left", "right"].forEach((pos) => {
      const diamond = document.createElement("span");
      diamond.className = `cert-edge-diamond cert-edge-diamond--${pos}`;
      diamond.setAttribute("aria-hidden", "true");
      mountEl.appendChild(diamond);
    });

    // 4 pine corners inside the double gold border
    const pineCorners = [
      { cls: "cert-corner-pine cert-corner-pine--tl", src: "assets/decor/pine_sprig_l.png", w: 199, h: 84 },
      { cls: "cert-corner-pine cert-corner-pine--tr", src: "assets/decor/pine_sprig_r.png", w: 200, h: 95 },
      { cls: "cert-corner-pine cert-corner-pine--bl", src: "assets/decor/pine_sprig_l.png", w: 199, h: 84 },
      { cls: "cert-corner-pine cert-corner-pine--br", src: "assets/decor/pine_sprig_r.png", w: 200, h: 95 }
    ];
    const pineImgs = {};
    pineCorners.forEach((p) => {
      const img = document.createElement("img");
      img.className = p.cls;
      img.src = p.src;
      img.alt = "";
      img.width = p.w;
      img.height = p.h;
      img.setAttribute("aria-hidden", "true");
      img.decoding = "async";
      mountEl.appendChild(img);
      if (p.cls.includes("--bl")) pineImgs.left = img;
      if (p.cls.includes("--br")) pineImgs.right = img;
    });

    const inner = document.createElement("div");
    inner.className = "cert-inner";

    // Top emblem + Title / Subtitle
    const header = document.createElement("div");
    header.className = "cert-header-centered";

    const brand = document.createElement("div");
    brand.className = "cert-brand";

    const logoImg = document.createElement("img");
    logoImg.id = "cert-logo-img";
    logoImg.className = "cert-logo-img";
    logoImg.src = model.emblemSrc;
    logoImg.width = 640;
    logoImg.height = 483;
    logoImg.alt = "THE DAPPERS — New Year 2027 Special Edition Barbershop";
    logoImg.decoding = "async";

    const logoFallback = document.createElement("div");
    logoFallback.id = "cert-logo-fallback";
    logoFallback.className = "cert-logo-fallback";
    logoFallback.hidden = true;

    const fbName = document.createElement("span");
    fbName.className = "cert-logo-name";
    fbName.textContent = model.brandName;
    const fbSep = document.createElement("span");
    fbSep.className = "cert-logo-sep";
    fbSep.setAttribute("aria-hidden", "true");
    fbSep.textContent = "•";
    const fbEst = document.createElement("span");
    fbEst.className = "cert-logo-est";
    fbEst.textContent = model.established;
    logoFallback.append(fbName, fbSep, fbEst);

    brand.append(logoImg, logoFallback);
    setupLogoFallback(logoImg, logoFallback);

    const docTitle = document.createElement("h2");
    docTitle.id = "cert-doc-title";
    docTitle.className = "cert-doc-title";

    const docSubtitle = document.createElement("p");
    docSubtitle.id = "cert-doc-subtitle";
    docSubtitle.className = "cert-doc-subtitle";

    header.append(brand, docTitle, docSubtitle);

    // 4 clean centered blocks: КОМУ, ПОСЛУГА, БОНУС, ВІД КОГО
    const fieldsList = document.createElement("dl");
    fieldsList.className = "cert-fields-centered";
    const fieldValueEls = {};

    model.fields.forEach((f) => {
      const stack = document.createElement("div");
      stack.className = "cert-field-stack";
      if (f.key === "sender") stack.id = "cert-sender-row";

      const dt = document.createElement("dt");
      dt.className = "cert-field-cap";
      dt.textContent = f.label;

      const dd = document.createElement("dd");
      dd.id = f.id;
      dd.className = "cert-field-script";
      dd.textContent = f.value;

      stack.append(dt, dd);
      fieldsList.appendChild(stack);
      fieldValueEls[f.key] = dd;
    });

    // Holiday plaque + quote + subtle bauble flourish
    const holidayBlock = document.createElement("div");
    holidayBlock.className = "cert-holiday-block";

    const plaque = document.createElement("div");
    plaque.className = "cert-ornamental-plaque";
    const fL = document.createElement("span");
    fL.className = "cert-plaque-flourish";
    fL.setAttribute("aria-hidden", "true");
    fL.textContent = "✦";
    const plaqueTag = document.createElement("span");
    plaqueTag.className = "cert-wish-plaque-tag";
    plaqueTag.textContent = model.holidayTag;
    const fR = document.createElement("span");
    fR.className = "cert-plaque-flourish";
    fR.setAttribute("aria-hidden", "true");
    fR.textContent = "✦";
    plaque.append(fL, plaqueTag, fR);

    const wishPreview = document.createElement("p");
    wishPreview.id = "cert-wish-preview";
    wishPreview.className = "cert-wish-preview";

    holidayBlock.append(plaque, wishPreview, buildWishOrnamentSvg());

    // 4 golden QR codes + Barbershop contacts
    const miniVcard = document.createElement("div");
    miniVcard.className = "cert-mini-vcard";

    const qrRow = document.createElement("div");
    qrRow.className = "cert-qr-row-4";
    const qrRefs = {};

    model.qrs.forEach((q) => {
      const link = document.createElement("a");
      link.id = q.linkId;
      link.className = "qr-card qr-card--compact";
      link.href = q.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.id = q.id;
      img.className = "qr-img";
      img.src = q.src;
      img.alt = `QR ${q.label}`;
      img.width = 240;
      img.height = 240;
      img.decoding = "async";

      const cap = document.createElement("span");
      cap.className = "qr-caption";
      cap.textContent = q.label;

      link.append(img, cap);
      qrRow.appendChild(link);
      qrRefs[q.key] = { link, img };
    });

    const vcardHead = document.createElement("div");
    vcardHead.className = "cert-mini-vcard-head";

    const vcardLines = document.createElement("div");
    vcardLines.className = "cert-mini-vcard-lines";
    const vcardAddress = document.createElement("span");
    vcardAddress.id = "cert-vcard-address";
    const vcardMeta = document.createElement("span");
    vcardMeta.id = "cert-vcard-meta";
    vcardLines.append(vcardAddress, vcardMeta);

    miniVcard.append(qrRow, vcardHead, vcardLines);

    inner.append(header, fieldsList, holidayBlock, miniVcard);
    mountEl.appendChild(inner);

    certDomRefs = {
      mount: mountEl,
      logoImg,
      logoFallback,
      pineImgs,
      docTitle,
      docSubtitle,
      fieldValueEls,
      plaqueTag,
      wishPreview,
      qrRefs,
      vcardHead,
      vcardAddress,
      vcardMeta
    };
    return certDomRefs;
  }

  function renderCertificateCanvas(model) {
    const refs = ensureCertificateCardDom(els.certMount, model);
    const canvas = document.createElement("canvas");
    const W = 1080;
    const H = 1528;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Matte obsidian background #0E0F12
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#15171D");
    bgGrad.addColorStop(0.55, "#0E0F12");
    bgGrad.addColorStop(1, "#0D1B13");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Double gold perimeter border #C89D54 + mid-edge diamonds
    ctx.strokeStyle = "#C89D54";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = "rgba(139, 109, 54, 0.78)";
    ctx.lineWidth = 1.6;
    ctx.strokeRect(58, 58, W - 116, H - 116);

    function drawEdgeDiamond(cx, cy, rx, ry) {
      ctx.save();
      ctx.fillStyle = "#0E0F12";
      ctx.strokeStyle = "#C89D54";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    drawEdgeDiamond(W / 2, 50, 20, 11);
    drawEdgeDiamond(W / 2, H - 50, 20, 11);
    drawEdgeDiamond(50, H / 2, 11, 20);
    drawEdgeDiamond(W - 50, H / 2, 11, 20);

    // 4 pine corners (strictly proportional)
    const pineL = refs && refs.pineImgs ? refs.pineImgs.left : null;
    const pineR = refs && refs.pineImgs ? refs.pineImgs.right : null;
    if (pineL && pineL.complete && pineL.naturalWidth > 0) {
      drawContained(ctx, pineL, 48, 48, 250, 120);
      ctx.save();
      ctx.translate(0, H);
      ctx.scale(1, -1);
      drawContained(ctx, pineL, 48, 48, 230, 110);
      ctx.restore();
    }
    if (pineR && pineR.complete && pineR.naturalWidth > 0) {
      drawContained(ctx, pineR, W - 298, 48, 250, 120);
      ctx.save();
      ctx.translate(0, H);
      ctx.scale(1, -1);
      drawContained(ctx, pineR, W - 278, 48, 230, 110);
      ctx.restore();
    }

    // Emblem THE DAPPERS
    ctx.textAlign = "center";
    let cursorY = 398;
    const logoImg = refs ? refs.logoImg : null;
    const drewLogo = drawContained(ctx, logoImg, (W - 360) / 2, 92, 360, 258);
    if (!drewLogo) {
      ctx.fillStyle = "#E8CA90";
      ctx.font = "600 22px 'Manrope', -apple-system, sans-serif";
      ctx.fillText("NEW YEAR 2027 · SPECIAL EDITION", W / 2, 146);
      ctx.fillStyle = "#C89D54";
      ctx.font = "700 54px 'Cormorant Garamond', Georgia, serif";
      ctx.fillText(model.brandName, W / 2, 224);
      ctx.fillStyle = "#C89D54";
      ctx.font = "600 22px 'Manrope', -apple-system, sans-serif";
      ctx.fillText(`${model.established} · BARBERSHOP`, W / 2, 266);
      cursorY = 348;
    } else {
      cursorY = drewLogo.y + drewLogo.h + 64;
    }

    // Title & Subtitle
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 54px 'Cormorant Garamond', Georgia, serif";
    ctx.fillText(model.docTitle, W / 2, cursorY);

    ctx.fillStyle = "#D4CBB9";
    ctx.font = "600 24px 'Manrope', -apple-system, sans-serif";
    ctx.fillText(model.docSubtitle, W / 2, cursorY + 44);

    // 4 centered blocks: КОМУ, ПОСЛУГА, БОНУС, ВІД КОГО (no brackets, no lines, no date/serial/price)
    let stackY = cursorY + 100;
    ctx.textAlign = "center";
    model.fields.forEach((f) => {
      ctx.fillStyle = "#C89D54";
      ctx.font = "700 18px 'Manrope', -apple-system, sans-serif";
      ctx.fillText(f.label, W / 2, stackY);

      const valSize = String(f.value).length > 24 ? 35 : 42;
      ctx.fillStyle = f.isEmpty ? "rgba(230, 199, 138, 0.56)" : "#E6C78A";
      ctx.font = `italic 600 ${valSize}px 'Cormorant Garamond', Georgia, serif`;
      ctx.fillText(f.value, W / 2, stackY + 42);

      stackY += 84;
    });

    // Holiday plaque
    const plaqueY = stackY - 4;
    const plaqueW = W - 260;
    const plaqueX = (W - plaqueW) / 2;
    const plaqueH = 54;
    ctx.fillStyle = "rgba(13, 27, 19, 0.74)";
    ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);
    ctx.strokeStyle = "rgba(200, 157, 84, 0.72)";
    ctx.lineWidth = 2;
    ctx.strokeRect(plaqueX, plaqueY, plaqueW, plaqueH);
    ctx.strokeStyle = "rgba(139, 109, 54, 0.42)";
    ctx.lineWidth = 1;
    ctx.strokeRect(plaqueX + 6, plaqueY + 6, plaqueW - 12, plaqueH - 12);

    ctx.textAlign = "center";
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 20px 'Manrope', -apple-system, sans-serif";
    ctx.fillText(`✦   ${model.holidayTag}   ✦`, W / 2, plaqueY + 34);

    // Italic quote directly under plaque
    ctx.fillStyle = "#E6C78A";
    ctx.font = "italic 27px 'Cormorant Garamond', Georgia, serif";
    const wishText = model.wish || `«${CONFIG.wishPresets[0]}»`;
    const wishLines = wrapCanvasText(ctx, wishText, W - 280);
    wishLines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, W / 2, plaqueY + plaqueH + 38 + i * 30);
    });

    // Subtle gold hanging bauble flourish
    const ornY = plaqueY + plaqueH + (wishLines.length > 1 ? 84 : 62);
    ctx.save();
    ctx.strokeStyle = "rgba(200, 157, 84, 0.65)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 110, ornY);
    ctx.lineTo(W / 2 - 22, ornY);
    ctx.moveTo(W / 2 + 22, ornY);
    ctx.lineTo(W / 2 + 110, ornY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W / 2, ornY);
    ctx.lineTo(W / 2, ornY + 10);
    ctx.stroke();
    ctx.fillStyle = "#14161B";
    ctx.strokeStyle = "#C89D54";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(W / 2, ornY + 19, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // 4 proportional golden QR codes inside certificate
    const qrY = ornY + 42;
    const qrSize = 136;
    const qrGap = 44;
    const totalQrW = qrSize * 4 + qrGap * 3;
    const startQrX = Math.round((W - totalQrW) / 2);
    model.qrs.forEach((q, idx) => {
      const qx = startQrX + idx * (qrSize + qrGap);
      const qImg = refs && refs.qrRefs && refs.qrRefs[q.key] ? refs.qrRefs[q.key].img : null;
      if (qImg && qImg.complete && qImg.naturalWidth > 0) {
        drawContained(ctx, qImg, qx, qrY, qrSize, qrSize);
        ctx.strokeStyle = "rgba(200, 157, 84, 0.72)";
        ctx.lineWidth = 2.4;
        ctx.strokeRect(qx, qrY, qrSize, qrSize);
      }
      ctx.textAlign = "center";
      ctx.fillStyle = "#E2C17A";
      ctx.font = "600 18px 'Manrope', -apple-system, sans-serif";
      ctx.fillText(q.label, qx + qrSize / 2, qrY + qrSize + 26);
    });

    // Barbershop contacts
    const contactY = qrY + qrSize + 70;
    ctx.textAlign = "center";
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 22px 'Manrope', -apple-system, sans-serif";
    ctx.fillText(model.barbershopHead, W / 2, contactY);

    ctx.fillStyle = "#E8E2D5";
    ctx.font = "500 19px 'Manrope', -apple-system, sans-serif";
    ctx.fillText(model.address, W / 2, contactY + 32);

    ctx.fillStyle = "#B5AEA0";
    ctx.font = "500 18px 'Manrope', -apple-system, sans-serif";
    ctx.fillText(model.meta, W / 2, contactY + 62);

    return canvas;
  }

  function renderCertificateCard(options = {}) {
    const mode = options.mode || "dom";
    const mountEl = options.mountEl || els.certMount;
    const model = options.data || getCertificateModel();

    if (mode === "canvas") {
      return renderCertificateCanvas(model);
    }

    const refs = ensureCertificateCardDom(mountEl, model);
    if (refs) {
      refs.docTitle.textContent = model.docTitle;
      refs.docSubtitle.textContent = model.docSubtitle;
      refs.plaqueTag.textContent = model.holidayTag;

      model.fields.forEach((f) => {
        const el = refs.fieldValueEls[f.key];
        if (!el) return;
        el.textContent = f.value;
        el.classList.toggle("is-empty", Boolean(f.isEmpty));
      });

      if (model.wish) {
        refs.wishPreview.hidden = false;
        refs.wishPreview.textContent = model.wish;
      } else {
        refs.wishPreview.hidden = true;
        refs.wishPreview.textContent = "";
      }

      model.qrs.forEach((q) => {
        const qrRef = refs.qrRefs[q.key];
        if (!qrRef) return;
        qrRef.link.href = q.href;
        if (qrRef.img.getAttribute("src") !== q.src) {
          qrRef.img.src = q.src;
        }
      });

      refs.vcardHead.textContent = model.barbershopHead;
      refs.vcardAddress.textContent = model.address;
      refs.vcardMeta.textContent = model.meta;
    }

    if (mode === "print") {
      if (els.overlay && !els.overlay.hidden) {
        els.overlay.classList.remove("is-open");
        els.overlay.hidden = true;
        document.body.classList.remove("is-modal-open");
      }
      if (typeof window !== "undefined" && typeof window.print === "function") {
        window.print();
      }
    }

    return mountEl;
  }

  if (typeof window !== "undefined") {
    window.renderCertificateCard = renderCertificateCard;
  }

  function updateUI() {
    const cleanWish = state.wish.trim();

    els.packageList.querySelectorAll(".package-card").forEach((card) => {
      card.setAttribute("aria-checked", String(card.dataset.packageId === state.packageId));
    });

    els.wishPresets.querySelectorAll(".wish-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.preset === cleanWish));
    });

    if (els.bonusSelect && els.bonusSelect.value !== state.bonus) {
      els.bonusSelect.value = state.bonus;
    }

    if (els.deliverySelect && els.deliverySelect.value !== state.deliveryId) {
      els.deliverySelect.value = state.deliveryId;
    }

    renderCertificateCard({ mode: "dom" });

    els.recipientClear.hidden = state.recipientName.length === 0;
    updateOverlayContent();
  }

  function printCertificateLayout() {
    renderCertificateCard({ mode: "print" });
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawContained(ctx, img, boxX, boxY, maxW, maxH) {
    if (!img || !img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) return null;
    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW = maxW;
    let drawH = drawW / aspect;
    if (drawH > maxH) {
      drawH = maxH;
      drawW = drawH * aspect;
    }
    const dx = Math.round(boxX + (maxW - drawW) / 2);
    const dy = Math.round(boxY + (maxH - drawH) / 2);
    const rw = Math.round(drawW);
    const rh = Math.round(drawH);
    try {
      ctx.drawImage(img, dx, dy, rw, rh);
      return { x: dx, y: dy, w: rw, h: rh };
    } catch (_) {
      return null;
    }
  }

  // Export high-res printable certificate PNG from the single renderCertificateCard template
  function exportCertificatePng() {
    const canvas = renderCertificateCard({ mode: "canvas" });
    if (!canvas) {
      printCertificateLayout();
      return;
    }

    try {
      const link = document.createElement("a");
      link.download = `the-dappers-certificate-2027.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (_) {
      printCertificateLayout();
    }
  }

  function scrollToElement(el) {
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function openCertificateReview() {
    updateUI();
    if (els.reviewSection) {
      els.reviewSection.hidden = false;
      scrollToElement(els.reviewSection);
    }
  }

  function returnToFormEdit() {
    if (els.overlay && !els.overlay.hidden) {
      closeEnvelopeOverlay();
    }
    scrollToElement(els.formStart || els.recipientInput);
    if (els.recipientInput && typeof els.recipientInput.focus === "function") {
      setTimeout(() => els.recipientInput.focus(), 260);
    }
  }

  function triggerEnvelopeAnimation() {
    els.envelopeStage.classList.remove("is-packing");
    void els.envelopeStage.offsetWidth;
    els.envelopeStage.classList.add("is-packing");
  }

  function openEnvelopeOverlay() {
    if (closeOverlayTimer) {
      clearTimeout(closeOverlayTimer);
      closeOverlayTimer = null;
    }

    // Register or update certificate order in localStorage/API registry on checkout
    createOrUpdateActiveOrder();
    updateOverlayContent();
    els.overlay.hidden = false;
    document.body.classList.add("is-modal-open");

    requestAnimationFrame(() => {
      els.overlay.classList.add("is-open");
      triggerEnvelopeAnimation();
    });
  }

  function closeEnvelopeOverlay() {
    els.overlay.classList.remove("is-open");
    document.body.classList.remove("is-modal-open");

    closeOverlayTimer = setTimeout(() => {
      els.overlay.hidden = true;
      els.envelopeStage.classList.remove("is-packing");
    }, 280);
  }

  function copyTextToClipboard(text, labelEl, defaultText) {
    const markCopied = () => {
      if (labelEl) labelEl.textContent = "Текст скопійовано ✓";
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        if (labelEl) labelEl.textContent = defaultText;
      }, 2200);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied, labelEl));
    } else {
      fallbackCopy(text, markCopied, labelEl);
    }
  }

  function copyCleanCertificateText() {
    copyTextToClipboard(
      buildCleanCertificateText(),
      els.overlayCopyCleanText,
      "Скопіювати чистий сертифікат для клієнта"
    );
  }

  function fallbackCopy(text, onSuccess, labelEl) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      onSuccess();
    } catch (_) {
      if (labelEl) labelEl.textContent = "Виділіть текст вище вручну";
    }
    document.body.removeChild(area);
  }

  function bindEvents() {
    els.recipientInput.addEventListener("input", (event) => {
      state.recipientName = event.target.value;
      updateUI();
    });

    els.recipientClear.addEventListener("click", () => {
      state.recipientName = "";
      els.recipientInput.value = "";
      els.recipientInput.focus();
      updateUI();
    });

    if (els.senderInput) {
      els.senderInput.addEventListener("input", (event) => {
        state.senderName = event.target.value;
        updateUI();
      });
    }

    if (els.bonusSelect) {
      els.bonusSelect.addEventListener("change", (event) => {
        state.bonus = event.target.value;
        updateUI();
      });
    }

    els.wishInput.addEventListener("input", (event) => {
      state.wish = event.target.value;
      updateUI();
    });

    if (els.clientPhoneInput) {
      els.clientPhoneInput.addEventListener("input", (event) => {
        state.clientPhone = event.target.value;
        updateOverlayContent();
      });
    }

    if (els.clientTgInput) {
      els.clientTgInput.addEventListener("input", (event) => {
        state.clientTelegram = event.target.value;
        updateOverlayContent();
      });
    }

    if (els.clientViberInput) {
      els.clientViberInput.addEventListener("input", (event) => {
        state.clientViber = event.target.value;
        updateOverlayContent();
      });
    }

    if (els.deliverySelect) {
      els.deliverySelect.addEventListener("change", (event) => {
        state.deliveryId = event.target.value;
        syncDeliveryContactField();
        updateUI();
      });
    }

    if (els.deliveryContactInput) {
      els.deliveryContactInput.addEventListener("input", (event) => {
        state.deliveryContacts[state.deliveryId] = event.target.value;
        updateOverlayContent();
      });
    }

    if (els.quickPrintBtn) els.quickPrintBtn.addEventListener("click", printCertificateLayout);
    if (els.quickPngBtn) els.quickPngBtn.addEventListener("click", exportCertificatePng);
    if (els.overlayPrintBtn) els.overlayPrintBtn.addEventListener("click", printCertificateLayout);
    if (els.overlayPngBtn) els.overlayPngBtn.addEventListener("click", exportCertificatePng);
    if (els.overlayCopyCleanBtn) els.overlayCopyCleanBtn.addEventListener("click", copyCleanCertificateText);

    if (els.payOnlineBtn) els.payOnlineBtn.addEventListener("click", handleOnlinePaymentConfirm);
    if (els.payCashBtn) els.payCashBtn.addEventListener("click", handleCashPaymentConfirm);
    if (els.adminApproveBtn) els.adminApproveBtn.addEventListener("click", handleAdminApproveElectronic);
    if (els.adminDispatchImageBtn) els.adminDispatchImageBtn.addEventListener("click", handleAdminDispatchElectronicImage);

    if (els.registryExportCsvBtn) {
      els.registryExportCsvBtn.addEventListener("click", () => {
        downloadTextFile("the-dappers-certificates-2027.csv", CertificateRegistry.toCsv(), "text/csv;charset=utf-8");
      });
    }
    if (els.registryExportJsonBtn) {
      els.registryExportJsonBtn.addEventListener("click", () => {
        downloadTextFile("the-dappers-certificates-2027.json", CertificateRegistry.toJson(), "application/json;charset=utf-8");
      });
    }
    if (els.registryClearBtn) {
      els.registryClearBtn.addEventListener("click", () => {
        CertificateRegistry.clear();
        state.activeOrder = null;
        renderAdminRegistry();
      });
    }

    if (els.reviewCta) els.reviewCta.addEventListener("click", openCertificateReview);
    if (els.confirmPackBtn) els.confirmPackBtn.addEventListener("click", openEnvelopeOverlay);
    if (els.reviewEditBtn) els.reviewEditBtn.addEventListener("click", returnToFormEdit);
    els.overlayClose.addEventListener("click", closeEnvelopeOverlay);
    els.overlayBackdrop.addEventListener("click", closeEnvelopeOverlay);
    els.overlayEditBtn.addEventListener("click", returnToFormEdit);
    els.overlayReplayBtn.addEventListener("click", triggerEnvelopeAnimation);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.overlay.hidden) {
        closeEnvelopeOverlay();
      }
    });
  }

  // Exact 8-ornament composition from IMG_2898 / ref_06 / garland_transparent.png (912x508 coordinate system)
  const GARLAND_ORNAMENTS = [
    { src: "assets/decor/lantern.png", w: 96,  h: 153, left: 11.4, top: 20.0, width: 8.1,  xFrac: 0.15, type: "lantern", weight: 0.96, freq: 29.0, phase: 0.4 },
    { src: "assets/decor/bauble.png",  w: 160, h: 190, left: 18.2, top: 35.4, width: 14.7, xFrac: 0.25, type: "bauble",  weight: 0.68, freq: 18.0, phase: 1.9 },
    { src: "assets/decor/icicle.png",  w: 53,  h: 218, left: 31.6, top: 52.0, width: 5.7,  xFrac: 0.34, type: "icicle",  weight: 1.24, freq: 43.0, phase: 0.8 },
    { src: "assets/decor/bauble.png",  w: 160, h: 190, left: 36.6, top: 62.2, width: 14.9, xFrac: 0.44, type: "bauble",  weight: 0.74, freq: 21.0, phase: 2.6 },
    { src: "assets/decor/lantern.png", w: 96,  h: 153, left: 53.9, top: 59.8, width: 8.1,  xFrac: 0.58, type: "lantern", weight: 1.02, freq: 32.0, phase: 1.2 },
    { src: "assets/decor/bauble.png",  w: 160, h: 190, left: 61.8, top: 45.7, width: 14.7, xFrac: 0.69, type: "bauble",  weight: 0.71, freq: 19.5, phase: 0.3 },
    { src: "assets/decor/lantern.png", w: 96,  h: 153, left: 76.3, top: 29.9, width: 8.1,  xFrac: 0.80, type: "lantern", weight: 0.94, freq: 27.0, phase: 2.1 },
    { src: "assets/decor/icicle.png",  w: 53,  h: 218, left: 88.4, top: 22.4, width: 5.5,  xFrac: 0.91, type: "icicle",  weight: 1.28, freq: 46.0, phase: 1.5 }
  ];

  // Hydrate every [data-garland] container with brushed-brass corner anchors + 8 independent hanging ornaments
  function hydrateGarlandRigs() {
    if (typeof document.querySelectorAll !== "function") return;
    const rigs = document.querySelectorAll("[data-garland]");
    rigs.forEach((rig, rigIdx) => {
      if (rig.dataset && rig.dataset.hydrated === "1") return;
      if (rig.dataset) rig.dataset.hydrated = "1";

      const leftAnchor = document.createElement("span");
      leftAnchor.className = "garland-anchor garland-anchor--left";
      leftAnchor.setAttribute("aria-hidden", "true");
      rig.appendChild(leftAnchor);

      const rightAnchor = document.createElement("span");
      rightAnchor.className = "garland-anchor garland-anchor--right";
      rightAnchor.setAttribute("aria-hidden", "true");
      rig.appendChild(rightAnchor);

      GARLAND_ORNAMENTS.forEach((spec, ornIdx) => {
        const img = document.createElement("img");
        img.className = "garland-orn sway-item";
        img.src = spec.src;
        img.alt = "";
        img.width = spec.w;
        img.height = spec.h;
        img.decoding = "async";
        img.setAttribute("aria-hidden", "true");
        img.style.left = `${spec.left}%`;
        img.style.top = `${spec.top}%`;
        img.style.width = `${spec.width}%`;
        img.dataset.type = spec.type;
        img.dataset.weight = String(spec.weight);
        img.dataset.freq = String((spec.freq + ((rigIdx * 1.7 + ornIdx * 0.9) % 4.5)).toFixed(2));
        img.dataset.phase = String((spec.phase + rigIdx * 0.73).toFixed(2));
        img.dataset.xfrac = String(spec.xFrac);
        img.dataset.rigIndex = String(rigIdx);
        rig.appendChild(img);
      });
    });
  }

  // Elastic Corner-Anchored Rope + Independent Per-Ornament Pendulum Physics Controller
  function initIndependentScrollPhysics() {
    if (typeof requestAnimationFrame !== "function" || typeof document.querySelectorAll !== "function") return;

    const motionQuery =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let reducedMotion = Boolean(motionQuery && motionQuery.matches);
    let rafId = null;
    let lastTime = 0;
    let scrollTicks = 0;
    let lastWinY = (typeof window !== "undefined" ? window.scrollY || window.pageYOffset : 0) || 0;
    let lastOverlayY = els.overlay ? els.overlay.scrollTop || 0 : 0;

    // 1. Elastic catenary rope springs (endpoints stay pinned inside corner clasps!)
    const ropes = [];
    document.querySelectorAll("[data-garland]").forEach((rig, rigIdx) => {
      const ropeEl = rig.querySelector ? rig.querySelector(".garland-rope-img") : null;
      if (!ropeEl) return;
      ropes.push({
        rigIdx,
        el: ropeEl,
        sag: 0,
        vel: 0,
        stiffness: 38 + (rigIdx % 3) * 3.5,
        damping: 5.1,
        phase: rigIdx * 0.55
      });
    });

    // 2. Individual hanging ornaments (each with unique mass, frequency, phase, damping & rope ride)
    const items = [];
    document.querySelectorAll(".sway-item").forEach((el, index) => {
      const weight = parseFloat(el.dataset && el.dataset.weight ? el.dataset.weight : "0.75") || 0.75;
      const freq = parseFloat(el.dataset && el.dataset.freq ? el.dataset.freq : String(22 + (index % 5) * 4)) || 24;
      const phase = parseFloat(el.dataset && el.dataset.phase ? el.dataset.phase : String((index * 0.7) % 3.14)) || 0;
      const type = (el.dataset && el.dataset.type) || "bauble";
      const xFrac = el.dataset && el.dataset.xfrac ? parseFloat(el.dataset.xfrac) : null;
      const rigIndex = el.dataset && el.dataset.rigIndex != null ? parseInt(el.dataset.rigIndex, 10) : -1;
      const ropeRef = rigIndex >= 0 ? ropes.find((r) => r.rigIdx === rigIndex) || null : null;

      // Distinct damping & max amplitude per ornament class for organic asynchronous motion
      const damping = type === "pine" ? 6.8 : type === "icicle" ? 3.2 : type === "lantern" ? 3.9 : 4.5;
      const maxDeg = type === "pine" ? 2.8 : type === "icicle" ? 12.0 : type === "lantern" ? 9.8 : 8.2;
      // Alternating subtle directional bias so neighboring ornaments naturally diverge
      const dirBias = index % 3 === 1 ? -0.88 : index % 5 === 3 ? -0.74 : 1.0;

      items.push({
        el,
        weight,
        stiffness: freq,
        damping,
        phase,
        maxDeg,
        dirBias,
        xFrac,
        ropeRef,
        angle: 0,
        velocity: 0
      });
    });

    if (items.length === 0 && ropes.length === 0) return;

    function resetAll() {
      if (rafId !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafId);
      }
      rafId = null;
      ropes.forEach((r) => {
        r.sag = 0;
        r.vel = 0;
        if (r.el.style) r.el.style.transform = "scaleY(1)";
      });
      items.forEach((item) => {
        item.angle = 0;
        item.velocity = 0;
        if (item.el.style) {
          item.el.style.transform = item.ropeRef ? "translateY(0px) rotate(0deg)" : "rotate(0deg)";
        }
      });
    }

    function tick(now) {
      if (reducedMotion) {
        resetAll();
        return;
      }

      const dt = lastTime ? Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.05) : 0.016;
      lastTime = now;

      const curWinY = (typeof window !== "undefined" ? window.scrollY || window.pageYOffset : 0) || 0;
      const curOverlayY = els.overlay && !els.overlay.hidden ? els.overlay.scrollTop || 0 : lastOverlayY;
      const deltaY = (curWinY - lastWinY) + (curOverlayY - lastOverlayY);
      lastWinY = curWinY;
      lastOverlayY = curOverlayY;

      if (deltaY !== 0) {
        scrollTicks += 0.36;
      }

      const clampedDelta = Math.max(-42, Math.min(42, deltaY));
      let anyActive = false;

      // Step 1: Elastic rope sag/tension response (scrolling down pulls arch slightly up via inertia, then rebounds down)
      for (let rIdx = 0; rIdx < ropes.length; rIdx += 1) {
        const r = ropes[rIdx];
        if (clampedDelta !== 0) {
          const ropePhase = 0.85 + 0.15 * Math.cos(scrollTicks + r.phase);
          r.vel += -clampedDelta * 0.0046 * ropePhase;
          r.vel = Math.max(-0.55, Math.min(0.55, r.vel));
        }

        const rAccel = -r.stiffness * r.sag - r.damping * r.vel;
        r.vel += rAccel * dt;
        r.sag += r.vel * dt;

        if (r.sag > 0.055) {
          r.sag = 0.055;
          if (r.vel > 0) r.vel *= 0.25;
        } else if (r.sag < -0.045) {
          r.sag = -0.045;
          if (r.vel < 0) r.vel *= 0.25;
        }

        if (Math.abs(deltaY) < 0.05 && Math.abs(r.sag) < 0.0008 && Math.abs(r.vel) < 0.002) {
          r.sag = 0;
          r.vel = 0;
          if (r.el.style) r.el.style.transform = "scaleY(1)";
        } else {
          anyActive = true;
          if (r.el.style) r.el.style.transform = `scaleY(${(1 + r.sag).toFixed(4)})`;
        }
      }

      // Step 2: Independent per-ornament pendulum swing + vertical coupling to local rope arch sag
      for (let i = 0; i < items.length; i += 1) {
        const it = items[i];

        if (clampedDelta !== 0) {
          // Asynchronous impulse modulated by each ornament's phase & mass so neighbors never move in lockstep
          const phaseFactor = 0.72 + 0.38 * Math.sin(scrollTicks + it.phase);
          it.velocity += clampedDelta * 0.64 * it.weight * it.dirBias * phaseFactor;
          it.velocity = Math.max(-86, Math.min(86, it.velocity));
        }

        const accel = -it.stiffness * it.angle - it.damping * it.velocity;
        it.velocity += accel * dt;
        it.angle += it.velocity * dt;

        if (it.angle > it.maxDeg) {
          it.angle = it.maxDeg;
          if (it.velocity > 0) it.velocity *= 0.3;
        } else if (it.angle < -it.maxDeg) {
          it.angle = -it.maxDeg;
          if (it.velocity < 0) it.velocity *= 0.3;
        }

        const localSagPx =
          it.ropeRef && it.xFrac !== null
            ? it.ropeRef.sag * 72 * Math.sin(Math.PI * it.xFrac)
            : 0;

        if (
          Math.abs(deltaY) < 0.05 &&
          Math.abs(it.angle) < 0.03 &&
          Math.abs(it.velocity) < 0.06 &&
          Math.abs(localSagPx) < 0.04
        ) {
          it.angle = 0;
          it.velocity = 0;
          if (it.el.style) {
            it.el.style.transform = it.ropeRef ? "translateY(0px) rotate(0deg)" : "rotate(0deg)";
          }
        } else {
          anyActive = true;
          if (it.el.style) {
            it.el.style.transform = it.ropeRef
              ? `translateY(${localSagPx.toFixed(2)}px) rotate(${it.angle.toFixed(2)}deg)`
              : `rotate(${it.angle.toFixed(2)}deg)`;
          }
        }
      }

      if (!anyActive) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    function wakeLoop() {
      if (reducedMotion) return;
      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    if (motionQuery) {
      const onMotionChange = (event) => {
        reducedMotion = Boolean(event.matches);
        if (reducedMotion) resetAll();
      };
      if (typeof motionQuery.addEventListener === "function") {
        motionQuery.addEventListener("change", onMotionChange);
      } else if (typeof motionQuery.addListener === "function") {
        motionQuery.addListener(onMotionChange);
      }
    }

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("scroll", wakeLoop, { passive: true });
    }
    if (els.overlay && typeof els.overlay.addEventListener === "function") {
      els.overlay.addEventListener("scroll", wakeLoop, { passive: true });
    }
  }

  // Interactive Multi-Layer Footer Diorama: scroll micro-parallax + touch/click barber pole & envelope
  function initFooterDioramaInteractions() {
    const diorama = document.getElementById("footer-diorama");
    if (!diorama) return;

    const barberPole = document.getElementById("diorama-barber-pole");
    const envBtn = document.getElementById("diorama-envelope");

    if (barberPole) {
      let nudgeTimer = null;
      barberPole.addEventListener("click", () => {
        barberPole.classList.remove("is-nudged");
        void barberPole.offsetWidth;
        barberPole.classList.add("is-nudged");
        if (nudgeTimer) clearTimeout(nudgeTimer);
        nudgeTimer = setTimeout(() => {
          barberPole.classList.remove("is-nudged");
        }, 1550);
      });
    }

    if (envBtn) {
      envBtn.addEventListener("click", () => {
        envBtn.classList.toggle("is-lifted");
      });
    }

    const motionQuery =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    if (motionQuery && motionQuery.matches) return;

    const parallaxNodes = diorama.querySelectorAll ? Array.from(diorama.querySelectorAll("[data-parallax]")) : [];
    if (parallaxNodes.length === 0 || typeof window === "undefined" || typeof window.addEventListener !== "function") return;

    let scheduled = false;
    let lastScrollY = (window.scrollY || window.pageYOffset) || 0;
    let bpResetTimer = null;

    function updateParallax() {
      scheduled = false;
      if (motionQuery && motionQuery.matches) return;
      if (typeof diorama.getBoundingClientRect !== "function") return;
      const curY = (window.scrollY || window.pageYOffset) || 0;
      const dy = curY - lastScrollY;
      lastScrollY = curY;

      if (barberPole && barberPole.style && typeof barberPole.style.setProperty === "function" && dy !== 0) {
        const tilt = Math.max(-7.5, Math.min(7.5, dy * 0.14));
        barberPole.style.setProperty("--bp-scroll-deg", `${tilt.toFixed(2)}deg`);
        if (bpResetTimer) clearTimeout(bpResetTimer);
        bpResetTimer = setTimeout(() => {
          if (barberPole.style && typeof barberPole.style.setProperty === "function") {
            barberPole.style.setProperty("--bp-scroll-deg", "0deg");
          }
        }, 220);
      }

      const rect = diorama.getBoundingClientRect();
      const viewH = window.innerHeight || 667;
      // Normalized progress [-1 .. 1] around center of viewport
      const centerDist = ((rect.top + rect.height / 2) - viewH / 2) / viewH;
      const clamped = Math.max(-1, Math.min(1, centerDist));

      parallaxNodes.forEach((node) => {
        const factor = parseFloat(node.dataset && node.dataset.parallax ? node.dataset.parallax : "0") || 0;
        const shiftY = Math.max(-16, Math.min(16, clamped * factor * 48));
        if (node.style) {
          if (node.id === "diorama-envelope") {
            const lifted = node.classList && node.classList.contains("is-lifted");
            node.style.transform = `rotate(${lifted ? 2 : 4}deg) translate3d(0, ${(shiftY + (lifted ? -4 : 0)).toFixed(1)}px, 0)`;
          } else {
            node.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
          }
        }
      });
    }

    function onScrollParallax() {
      if (!scheduled && typeof requestAnimationFrame === "function") {
        scheduled = true;
        requestAnimationFrame(updateParallax);
      }
    }

    window.addEventListener("scroll", onScrollParallax, { passive: true });
    onScrollParallax();
  }

  renderStaticFromConfig();
  renderPackages();
  renderBonuses();
  renderWishPresets();
  renderDeliveryMethods();
  syncDeliveryContactField();
  els.wishInput.value = state.wish;
  bindEvents();
  initAdminMode();
  renderAdminRegistry();
  updateUI();
  hydrateGarlandRigs();
  initIndependentScrollPhysics();
  initFooterDioramaInteractions();
})();
