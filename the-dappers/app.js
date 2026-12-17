const CONFIG = {
  testMode: true,
  brandName: "THE DAPPERS",
  established: "EST. 2025",
  seasonLabel: "НОВОРІЧНИЙ СЕЗОН 2027 • ПОДАРУНКИ ТА ЗАПИС",
  bottomCaption: "Подарунок до Нового року або візит у січні 2027",
  logoSrc: "assets/logo_the_dappers.jpg",
  addressFull: "Днепр, ул. Короленка, 2К, ЖК «MOZART», 2-й этаж",
  schedule: "Пн–Нд 10:00–21:00",
  bookingUrl: "https://dappers.altegio.me",
  brandTelegram: "the_dappers",
  contactType: "tg",
  contactValue: "Vl_Yosh",
  phone: "",
  ctaLabel: "Оформити та упакувати сертифікат",
  notes: [
    "Стоимость зависит от категории мастера",
    "Действуют скидки на комплексы",
    "Паркинг — через звонок администратору"
  ],
  scenarios: [
    {
      id: "gift",
      label: "В подарунок до Нового року",
      shortLabel: "В подарунок",
      badge: "В подарунок до Нового року",
      docTitle: "ПОДАРУНКОВИЙ СЕРТИФІКАТ",
      docSubtitle: "НА ПОСЛУГИ БАРБЕРШОПУ"
    },
    {
      id: "january",
      label: "Бронь на січень 2027",
      shortLabel: "Бронь · січень 2027",
      badge: "Бронь на січень 2027",
      docTitle: "СЕРТИФІКАТ НА ВІЗИТ",
      docSubtitle: "СІЧНЕВА БРОНЬ 2027 · БАРБЕРШОП"
    }
  ],
  packages: [
    {
      id: "haircut-complex",
      title: "Стрижка комплексна",
      price: "800–1 100 грн",
      desc: "Ножницы, машинка и финальное укладання."
    },
    {
      id: "haircut-beard",
      title: "Стрижка + борода / гоління",
      price: "от 1 100 грн",
      desc: "Комплекс стрижки с оформлением бороды или бритьём с горячими полотенцами."
    },
    {
      id: "care-camouflage",
      title: "Уход / камуфляж / образ",
      price: "от 600 грн",
      desc: "Камуфляж бороды или волос, уход или подбор образа."
    }
  ],
  wishPresets: [
    "З Новим роком 2027!",
    "Для бездоганного стилю у новому році",
    "З найкращими побажаннями"
  ],
  deliveryMethods: [
    {
      id: "telegram",
      label: "Telegram"
    },
    {
      id: "email",
      label: "Email"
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
    const code = String((now.getDate() * 17 + now.getHours() * 7 + now.getMinutes()) % 900 + 100);
    return `№ 2027-${code}`;
  }

  const state = {
    scenarioId: CONFIG.scenarios[0].id,
    packageId: CONFIG.packages[0].id,
    recipientName: "",
    phone: "",
    wish: CONFIG.wishPresets[0],
    deliveryId: CONFIG.deliveryMethods[0].id,
    email: "",
    issueDate: formatToday(),
    serial: makeSerialNumber()
  };

  const els = {
    heroGarlandPng: document.getElementById("hero-garland-png"),
    logoImg: document.getElementById("cert-logo-img"),
    logoFallback: document.getElementById("cert-logo-fallback"),
    docTitle: document.getElementById("cert-doc-title"),
    docSubtitle: document.getElementById("cert-doc-subtitle"),
    scenarioPill: document.getElementById("cert-scenario-pill"),
    packageName: document.getElementById("cert-package-name"),
    packagePrice: document.getElementById("cert-package-price"),
    recipientValue: document.getElementById("cert-recipient-value"),
    deliveryValue: document.getElementById("cert-delivery-value"),
    issueDate: document.getElementById("cert-issue-date"),
    serial: document.getElementById("cert-serial"),
    wishPreview: document.getElementById("cert-wish-preview"),
    certVcardAddress: document.getElementById("cert-vcard-address"),
    certVcardMeta: document.getElementById("cert-vcard-meta"),
    certVcardBooking: document.getElementById("cert-vcard-booking"),
    certVcardTg: document.getElementById("cert-vcard-tg"),
    certBottomCaption: document.getElementById("cert-bottom-caption"),
    quickPrintBtn: document.getElementById("quick-print-btn"),
    quickPngBtn: document.getElementById("quick-png-btn"),

    testRecipientPill: document.getElementById("test-recipient-pill"),
    scenarioSwitcher: document.getElementById("scenario-switcher"),
    packageList: document.getElementById("package-list"),
    recipientInput: document.getElementById("recipient-input"),
    recipientClear: document.getElementById("recipient-clear"),
    phoneInput: document.getElementById("phone-input"),
    wishPresets: document.getElementById("wish-presets"),
    wishInput: document.getElementById("wish-input"),
    deliverySwitcher: document.getElementById("delivery-switcher"),
    emailFieldBlock: document.getElementById("email-field-block"),
    emailInput: document.getElementById("email-input"),
    packCta: document.getElementById("pack-cta"),
    packCtaText: document.getElementById("pack-cta-text"),
    ctaHelper: document.getElementById("cta-helper"),

    vcardHoursPill: document.getElementById("vcard-hours-pill"),
    vcardAddress: document.getElementById("vcard-address"),
    vcardSchedule: document.getElementById("vcard-schedule"),
    vcardTgInline: document.getElementById("vcard-tg-inline"),
    vcardPhoneRow: document.getElementById("vcard-phone-row"),
    vcardPhoneLink: document.getElementById("vcard-phone-link"),
    vcardNotes: document.getElementById("vcard-notes"),
    vcardBookingLink: document.getElementById("vcard-booking-link"),
    vcardTgLink: document.getElementById("vcard-tg-link"),
    vcardTgBtnLabel: document.getElementById("vcard-tg-btn-label"),

    overlay: document.getElementById("envelope-overlay"),
    overlayBackdrop: document.getElementById("overlay-backdrop"),
    overlayClose: document.getElementById("overlay-close"),
    envelopeStage: document.getElementById("envelope-stage"),
    envCardPackage: document.getElementById("env-card-package"),
    envCardPrice: document.getElementById("env-card-price"),
    envCardRecipient: document.getElementById("env-card-recipient"),
    envSummaryScenario: document.getElementById("env-summary-scenario"),
    envSumTo: document.getElementById("env-sum-to"),
    envSumPhone: document.getElementById("env-sum-phone"),
    envSumDelivery: document.getElementById("env-sum-delivery"),
    envSumPackage: document.getElementById("env-sum-package"),
    envSumWish: document.getElementById("env-sum-wish"),
    envSumSerial: document.getElementById("env-sum-serial"),

    overlayPrintBtn: document.getElementById("overlay-print-btn"),
    overlayPngBtn: document.getElementById("overlay-png-btn"),
    overlayVcardAddress: document.getElementById("overlay-vcard-address"),
    overlayVcardSchedule: document.getElementById("overlay-vcard-schedule"),
    overlayVcardPhone: document.getElementById("overlay-vcard-phone"),
    overlayBookingLink: document.getElementById("overlay-booking-link"),
    overlayBrandTgLink: document.getElementById("overlay-brand-tg-link"),
    overlayModeBadge: document.getElementById("overlay-mode-badge"),
    overlayMessagePreview: document.getElementById("overlay-message-preview"),
    overlayTestNote: document.getElementById("overlay-test-note"),
    overlaySendLink: document.getElementById("overlay-send-link"),
    overlaySendText: document.getElementById("overlay-send-text"),
    overlayCopyBtn: document.getElementById("overlay-copy-btn"),
    overlayCopyText: document.getElementById("overlay-copy-text"),
    overlayReplayBtn: document.getElementById("overlay-replay-btn"),
    overlayEditBtn: document.getElementById("overlay-edit-btn")
  };

  let copyResetTimer = null;
  let closeOverlayTimer = null;

  function setupLogoFallback() {
    if (!els.logoImg || !els.logoFallback) return;

    const showFallback = () => {
      els.logoImg.hidden = true;
      els.logoFallback.hidden = false;
    };

    const showImage = () => {
      els.logoImg.hidden = false;
      els.logoFallback.hidden = true;
    };

    els.logoImg.addEventListener("error", showFallback);
    els.logoImg.addEventListener("load", () => {
      if (els.logoImg.naturalWidth > 0) {
        showImage();
      } else {
        showFallback();
      }
    });

    if (els.logoImg.getAttribute("src") !== CONFIG.logoSrc) {
      els.logoImg.src = CONFIG.logoSrc;
    }

    if (els.logoImg.complete) {
      if (els.logoImg.naturalWidth === 0) {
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

  function getActiveScenario() {
    return CONFIG.scenarios.find((s) => s.id === state.scenarioId) || CONFIG.scenarios[0];
  }

  function getActivePackage() {
    return CONFIG.packages.find((p) => p.id === state.packageId) || CONFIG.packages[0];
  }

  function getActiveDelivery() {
    return CONFIG.deliveryMethods.find((d) => d.id === state.deliveryId) || CONFIG.deliveryMethods[0];
  }

  function getBrandTelegramHandle() {
    return CONFIG.brandTelegram || "the_dappers";
  }

  function getBrandTelegramUrl() {
    return `https://t.me/${getBrandTelegramHandle()}`;
  }

  function formatDeliverySummary() {
    const delivery = getActiveDelivery();
    const cleanEmail = state.email.trim();
    if (delivery.id === "email") {
      return cleanEmail ? `Email (${cleanEmail})` : "Email (адресу уточню)";
    }
    return "Telegram";
  }

  function buildMessage() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();
    const cleanPhone = state.phone.trim();
    const cleanWish = state.wish.trim();
    const adminPhone = (CONFIG.phone || "").trim();
    const brandTg = getBrandTelegramHandle();

    const lines = [
      `${CONFIG.brandName} — ${scenario.docTitle} (${state.serial})`,
      `Дата видачі: ${state.issueDate}`,
      `Формат: ${scenario.label}`,
      `Пакет: ${pkg.title}`,
      `Номінал / сума: ${pkg.price}`,
      `Кому: ${cleanName || "—"}`,
      `Телефон: ${cleanPhone || "не вказано"}`,
      `Доставка: ${formatDeliverySummary()}`
    ];

    if (cleanWish) {
      lines.push(`Побажання: «${cleanWish}»`);
    }

    lines.push(
      "",
      `— Міні-візитка ${CONFIG.brandName} —`,
      `Адрес: ${CONFIG.addressFull}`,
      `Графік: ${CONFIG.schedule}`,
      `Telegram: @${brandTg} (${getBrandTelegramUrl()})`
    );

    if (adminPhone) {
      lines.push(`Телефон: ${adminPhone}`);
    }

    lines.push(`Онлайн-запис: ${CONFIG.bookingUrl}`);
    return lines.join("\n");
  }

  function buildSendUrl(message) {
    const delivery = getActiveDelivery();
    if (delivery.id === "email") {
      const to = state.email.trim();
      const subject = encodeURIComponent(`${CONFIG.brandName} — Подарунковий сертифікат 2027 (${state.serial})`);
      const body = encodeURIComponent(message);
      return `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
    }
    if (CONFIG.contactType === "tg") {
      return `https://t.me/${CONFIG.contactValue}?text=${encodeURIComponent(message)}`;
    }
    return `https://t.me/${CONFIG.contactValue}?text=${encodeURIComponent(message)}`;
  }

  function renderStaticFromConfig() {
    const brandTg = getBrandTelegramHandle();
    const brandTgUrl = getBrandTelegramUrl();
    const adminPhone = (CONFIG.phone || "").trim();

    if (els.certVcardAddress) els.certVcardAddress.textContent = CONFIG.addressFull;
    if (els.certVcardMeta) {
      const metaParts = [CONFIG.schedule, `Telegram: @${brandTg}`];
      if (adminPhone) metaParts.push(adminPhone);
      els.certVcardMeta.textContent = metaParts.join(" · ");
    }
    if (els.certVcardBooking) els.certVcardBooking.href = CONFIG.bookingUrl;
    if (els.certVcardTg) {
      els.certVcardTg.href = brandTgUrl;
      els.certVcardTg.textContent = `@${brandTg}`;
    }
    if (els.certBottomCaption) els.certBottomCaption.textContent = CONFIG.bottomCaption;

    if (els.testRecipientPill) {
      els.testRecipientPill.textContent = CONFIG.testMode
        ? `Тест: @${CONFIG.contactValue}`
        : "Сезон 2027";
    }

    if (els.packCtaText) els.packCtaText.textContent = CONFIG.ctaLabel;
    if (els.ctaHelper) {
      els.ctaHelper.textContent = CONFIG.testMode
        ? `Тестовий режим (@${CONFIG.contactValue}): заявка не надсилається автоматично — спочатку упаковка у конверт та макет для видачі/друку`
        : "Після упаковки ви зможете видати сертифікат або надіслати заявку в один клік";
    }

    if (els.vcardHoursPill) els.vcardHoursPill.textContent = CONFIG.schedule;
    if (els.vcardAddress) els.vcardAddress.textContent = CONFIG.addressFull;
    if (els.vcardSchedule) els.vcardSchedule.textContent = CONFIG.schedule;
    if (els.vcardTgInline) {
      els.vcardTgInline.href = brandTgUrl;
      els.vcardTgInline.textContent = `@${brandTg}`;
    }

    if (els.vcardPhoneRow && els.vcardPhoneLink) {
      if (adminPhone) {
        els.vcardPhoneRow.hidden = false;
        els.vcardPhoneLink.textContent = adminPhone;
        els.vcardPhoneLink.href = `tel:${adminPhone.replace(/[^\d+]/g, "")}`;
      } else {
        els.vcardPhoneRow.hidden = true;
      }
    }

    if (els.vcardNotes) {
      els.vcardNotes.innerHTML = "";
      CONFIG.notes.forEach((note) => {
        const li = document.createElement("li");
        li.textContent = note;
        els.vcardNotes.appendChild(li);
      });
    }

    if (els.vcardBookingLink) els.vcardBookingLink.href = CONFIG.bookingUrl;
    if (els.vcardTgLink) els.vcardTgLink.href = brandTgUrl;
    if (els.vcardTgBtnLabel) els.vcardTgBtnLabel.textContent = `Telegram · @${brandTg}`;

    if (els.overlayVcardAddress) els.overlayVcardAddress.textContent = CONFIG.addressFull;
    if (els.overlayVcardSchedule) {
      els.overlayVcardSchedule.textContent = `${CONFIG.schedule} · Telegram: @${brandTg}`;
    }
    if (els.overlayVcardPhone) {
      if (adminPhone) {
        els.overlayVcardPhone.hidden = false;
        els.overlayVcardPhone.textContent = `Телефон: ${adminPhone}`;
      } else {
        els.overlayVcardPhone.hidden = true;
      }
    }
    if (els.overlayBookingLink) els.overlayBookingLink.href = CONFIG.bookingUrl;
    if (els.overlayBrandTgLink) {
      els.overlayBrandTgLink.href = brandTgUrl;
      els.overlayBrandTgLink.textContent = `@${brandTg} ↗`;
    }
  }

  function renderScenarios() {
    els.scenarioSwitcher.innerHTML = "";
    CONFIG.scenarios.forEach((scenario) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "segmented-btn";
      btn.textContent = scenario.label;
      btn.dataset.scenarioId = scenario.id;
      btn.setAttribute("aria-pressed", String(scenario.id === state.scenarioId));
      btn.addEventListener("click", () => {
        if (state.scenarioId === scenario.id) return;
        state.scenarioId = scenario.id;
        updateUI();
      });
      els.scenarioSwitcher.appendChild(btn);
    });
  }

  function renderPackages() {
    els.packageList.innerHTML = "";
    const pkgSwayWeights = [0.65, 0.78, 0.7];
    CONFIG.packages.forEach((pkg, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "package-card";
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(pkg.id === state.packageId));
      card.dataset.packageId = pkg.id;

      const ornamentWrap = document.createElement("span");
      ornamentWrap.className = "pkg-ornament-wrap sway-item";
      ornamentWrap.dataset.weight = String(pkgSwayWeights[idx % pkgSwayWeights.length]);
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
    els.deliverySwitcher.innerHTML = "";
    CONFIG.deliveryMethods.forEach((method) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "segmented-btn";
      btn.textContent = method.label;
      btn.dataset.deliveryId = method.id;
      btn.setAttribute("aria-pressed", String(method.id === state.deliveryId));
      btn.addEventListener("click", () => {
        if (state.deliveryId === method.id) return;
        state.deliveryId = method.id;
        updateUI();
      });
      els.deliverySwitcher.appendChild(btn);
    });
  }

  function updateOverlayContent() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const delivery = getActiveDelivery();
    const cleanName = state.recipientName.trim();
    const cleanPhone = state.phone.trim();
    const cleanWish = state.wish.trim();
    const message = buildMessage();

    els.envCardPackage.textContent = pkg.title;
    els.envCardPrice.textContent = pkg.price;
    els.envCardRecipient.textContent = `Для кого: ${cleanName || "—"}`;

    els.envSummaryScenario.textContent = scenario.shortLabel;
    els.envSumTo.textContent = cleanName || "—";
    els.envSumPhone.textContent = cleanPhone || "не вказано";
    els.envSumDelivery.textContent = formatDeliverySummary();
    els.envSumPackage.textContent = `${pkg.title} (${pkg.price})`;
    els.envSumWish.textContent = cleanWish || "—";
    if (els.envSumSerial) els.envSumSerial.textContent = `${state.issueDate} · ${state.serial}`;

    els.overlayMessagePreview.textContent = message;
    els.overlaySendLink.href = buildSendUrl(message);

    if (CONFIG.testMode) {
      els.overlayModeBadge.hidden = false;
      els.overlayModeBadge.textContent = `ТЕСТ · @${CONFIG.contactValue}`;
      els.overlayTestNote.hidden = false;
      els.overlayTestNote.textContent = `Безпечний тестовий режим: заявка не надсилається автоматично. Натисніть кнопку нижче лише для явного тестового переходу на @${CONFIG.contactValue}.`;
      els.overlaySendText.textContent =
        delivery.id === "email"
          ? "Відкрити тестову чернетку в Email"
          : `Відкрити тест у Telegram (@${CONFIG.contactValue})`;
    } else {
      els.overlayModeBadge.hidden = true;
      els.overlayTestNote.hidden = true;
      els.overlaySendText.textContent =
        delivery.id === "email"
          ? "Відкрити лист в Email"
          : `Надіслати в Telegram (@${CONFIG.contactValue})`;
    }
  }

  function updateUI() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();
    const cleanWish = state.wish.trim();

    els.scenarioSwitcher.querySelectorAll(".segmented-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.scenarioId === state.scenarioId));
    });

    els.packageList.querySelectorAll(".package-card").forEach((card) => {
      card.setAttribute("aria-checked", String(card.dataset.packageId === state.packageId));
    });

    els.wishPresets.querySelectorAll(".wish-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.preset === cleanWish));
    });

    els.deliverySwitcher.querySelectorAll(".segmented-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.deliveryId === state.deliveryId));
    });

    els.emailFieldBlock.hidden = state.deliveryId !== "email";

    if (els.docTitle) els.docTitle.textContent = scenario.docTitle;
    if (els.docSubtitle) els.docSubtitle.textContent = scenario.docSubtitle;
    els.scenarioPill.textContent = scenario.badge;
    els.packageName.textContent = pkg.title;
    els.packagePrice.textContent = pkg.price;
    if (els.deliveryValue) els.deliveryValue.textContent = formatDeliverySummary();
    if (els.issueDate) els.issueDate.textContent = state.issueDate;
    if (els.serial) els.serial.textContent = state.serial;

    if (cleanName) {
      els.recipientValue.textContent = cleanName;
      els.recipientValue.classList.remove("is-empty");
    } else {
      els.recipientValue.textContent = "—";
      els.recipientValue.classList.add("is-empty");
    }

    if (cleanWish) {
      els.wishPreview.hidden = false;
      els.wishPreview.textContent = `«${cleanWish}»`;
    } else {
      els.wishPreview.hidden = true;
      els.wishPreview.textContent = "";
    }

    els.recipientClear.hidden = state.recipientName.length === 0;
    updateOverlayContent();
  }

  function printCertificateLayout() {
    const wasOpen = !els.overlay.hidden;
    if (wasOpen) {
      els.overlay.classList.remove("is-open");
      els.overlay.hidden = true;
      document.body.classList.remove("is-modal-open");
    }
    if (typeof window.print === "function") {
      window.print();
    }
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

  function exportCertificatePng() {
    const canvas = document.createElement("canvas");
    const W = 1080;
    const H = 1528; // Exact ISO A5 portrait print ratio (1:1.414)
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim() || "—";
    const cleanWish = state.wish.trim();
    const adminPhone = (CONFIG.phone || "").trim();
    const brandTg = getBrandTelegramHandle();

    // Background obsidian + deep pine radial glow
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, "#15171D");
    bgGrad.addColorStop(0.55, "#0E0F12");
    bgGrad.addColorStop(1, "#0D1B13");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Clean double perimeter gold-bronze frame (ref_05)
    ctx.strokeStyle = "#C89D54";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = "rgba(139, 109, 54, 0.72)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(58, 58, W - 116, H - 116);

    // Crown exported PNG certificate with strictly proportional contain scaling (perfectly round baubles)
    let editionY = 148;
    if (els.heroGarlandPng && els.heroGarlandPng.complete && els.heroGarlandPng.naturalWidth > 0 && els.heroGarlandPng.naturalHeight > 0) {
      try {
        const aspectRatio = els.heroGarlandPng.naturalWidth / els.heroGarlandPng.naturalHeight;
        const maxW = W - 160;
        const maxH = 404;
        let drawW = maxW;
        let drawH = drawW / aspectRatio;
        if (drawH > maxH) {
          drawH = maxH;
          drawW = drawH * aspectRatio;
        }
        const drawX = Math.round((W - drawW) / 2);
        const drawY = 24;
        ctx.drawImage(els.heroGarlandPng, drawX, drawY, Math.round(drawW), Math.round(drawH));
        editionY = drawY + Math.round(drawH) + 42;
      } catch (_) {}
    }

    // Edition badge
    ctx.textAlign = "center";
    ctx.fillStyle = "#E8CA90";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText("NEW YEAR 2027 • SPECIAL EDITION", W / 2, editionY);

    // Real Logo or Clean Wordmark
    let cursorY = editionY + 132;
    if (els.logoImg && els.logoImg.complete && els.logoImg.naturalWidth > 0) {
      const targetH = 98;
      const ratio = els.logoImg.naturalWidth / els.logoImg.naturalHeight;
      const targetW = Math.min(248, targetH * ratio);
      const drawH = targetW / ratio;
      const bx = (W - targetW - 36) / 2;
      const by = editionY + 24;
      ctx.fillStyle = "#000000";
      ctx.fillRect(bx, by, targetW + 36, drawH + 20);
      ctx.strokeStyle = "rgba(200, 157, 84, 0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, targetW + 36, drawH + 20);
      try {
        ctx.drawImage(els.logoImg, bx + 18, by + 10, targetW, drawH);
      } catch (_) {
        ctx.fillStyle = "#F4F5F7";
        ctx.font = "700 36px Georgia, serif";
        ctx.fillText(`${CONFIG.brandName} • ${CONFIG.established}`, W / 2, by + 60);
      }
      cursorY = by + drawH + 74;
    } else {
      ctx.fillStyle = "#F4F5F7";
      ctx.font = "700 42px Georgia, serif";
      ctx.fillText(CONFIG.brandName, W / 2, editionY + 76);
      ctx.fillStyle = "#C89D54";
      ctx.font = "600 22px -apple-system, sans-serif";
      ctx.fillText(CONFIG.established, W / 2, editionY + 110);
      cursorY = editionY + 168;
    }

    // Main title & subtitle
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 46px Georgia, serif";
    ctx.fillText(scenario.docTitle, W / 2, cursorY);

    ctx.fillStyle = "#D2D6DF";
    ctx.font = "600 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    ctx.fillText(scenario.docSubtitle, W / 2, cursorY + 40);

    // Structured fields
    const rows = [
      ["ДЛЯ КОГО:", cleanName],
      ["ПАКЕТ:", pkg.title],
      ["СУМА / НОМІНАЛ:", pkg.price],
      ["ФОРМАТ:", scenario.label],
      ["ДОСТАВКА:", formatDeliverySummary()],
      ["ДАТА / НОМЕР:", `${state.issueDate}  ·  ${state.serial}`]
    ];

    let rowY = cursorY + 102;
    const leftX = 128;
    const rightX = W - 128;
    rows.forEach(([label, val]) => {
      ctx.textAlign = "left";
      ctx.fillStyle = "#9AA0A6";
      ctx.font = "600 21px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText(label, leftX, rowY);

      ctx.textAlign = "right";
      ctx.fillStyle = label.includes("СУМА") ? "#C89D54" : "#F4F5F7";
      ctx.font = "700 26px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.fillText(val, rightX, rowY);

      ctx.strokeStyle = "rgba(139, 109, 54, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(leftX, rowY + 15);
      ctx.lineTo(rightX, rowY + 15);
      ctx.stroke();
      rowY += 60;
    });

    // Holiday Wish Ribbon Plaque
    const plaqueY = rowY + 16;
    ctx.fillStyle = "rgba(13, 27, 19, 0.72)";
    ctx.fillRect(128, plaqueY, W - 256, 108);
    ctx.strokeStyle = "rgba(200, 157, 84, 0.65)";
    ctx.lineWidth = 2;
    ctx.strokeRect(128, plaqueY, W - 256, 108);

    ctx.textAlign = "center";
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 18px -apple-system, sans-serif";
    ctx.fillText("З НОВИМ РОКОМ 2027 • HAPPY NEW YEAR 2027", W / 2, plaqueY + 36);

    ctx.fillStyle = "#EAD09B";
    ctx.font = "italic 25px Georgia, serif";
    const wishLines = wrapCanvasText(ctx, cleanWish ? `«${cleanWish}»` : "«З найкращими побажаннями»", W - 320);
    wishLines.slice(0, 2).forEach((line, i) => {
      ctx.fillText(line, W / 2, plaqueY + 74 + i * 28);
    });

    // Footer Mini Business Card
    const footerY = H - 202;
    ctx.fillStyle = "#C89D54";
    ctx.font = "700 23px -apple-system, sans-serif";
    ctx.fillText("THE DAPPERS BARBERSHOP • ДНІПРО", W / 2, footerY);

    ctx.fillStyle = "#F4F5F7";
    ctx.font = "500 21px -apple-system, sans-serif";
    ctx.fillText(CONFIG.addressFull, W / 2, footerY + 34);

    const contactLineParts = [CONFIG.schedule, `Telegram: @${brandTg}`];
    if (adminPhone) contactLineParts.push(`Тел.: ${adminPhone}`);
    ctx.fillStyle = "#9AA0A6";
    ctx.font = "500 20px -apple-system, sans-serif";
    ctx.fillText(contactLineParts.join("  ·  "), W / 2, footerY + 66);

    ctx.fillStyle = "#E8CA90";
    ctx.font = "600 21px -apple-system, sans-serif";
    ctx.fillText(`Онлайн-запис: ${CONFIG.bookingUrl.replace(/^https?:\/\//, "")}`, W / 2, footerY + 100);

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

  function copyMessageText() {
    const text = buildMessage();
    const markCopied = () => {
      els.overlayCopyText.textContent = "Текст заявки скопійовано ✓";
      if (copyResetTimer) clearTimeout(copyResetTimer);
      copyResetTimer = setTimeout(() => {
        els.overlayCopyText.textContent = "Скопіювати текст заявки";
      }, 2200);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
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
      els.overlayCopyText.textContent = "Виділіть текст вище вручну";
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

    els.phoneInput.addEventListener("input", (event) => {
      state.phone = event.target.value;
      updateUI();
    });

    els.wishInput.addEventListener("input", (event) => {
      state.wish = event.target.value;
      updateUI();
    });

    els.emailInput.addEventListener("input", (event) => {
      state.email = event.target.value;
      updateUI();
    });

    if (els.quickPrintBtn) els.quickPrintBtn.addEventListener("click", printCertificateLayout);
    if (els.quickPngBtn) els.quickPngBtn.addEventListener("click", exportCertificatePng);
    if (els.overlayPrintBtn) els.overlayPrintBtn.addEventListener("click", printCertificateLayout);
    if (els.overlayPngBtn) els.overlayPngBtn.addEventListener("click", exportCertificatePng);

    els.packCta.addEventListener("click", openEnvelopeOverlay);
    els.overlayClose.addEventListener("click", closeEnvelopeOverlay);
    els.overlayBackdrop.addEventListener("click", closeEnvelopeOverlay);
    els.overlayEditBtn.addEventListener("click", closeEnvelopeOverlay);
    els.overlayReplayBtn.addEventListener("click", triggerEnvelopeAnimation);
    els.overlayCopyBtn.addEventListener("click", copyMessageText);

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.overlay.hidden) {
        closeEnvelopeOverlay();
      }
    });
  }

  function initScrollSwayController() {
    const root = document.documentElement;
    if (!root || !root.style || typeof requestAnimationFrame !== "function") return;

    // Apply per-element data-weight multipliers to CSS custom property once
    if (typeof document.querySelectorAll === "function") {
      document.querySelectorAll("[data-weight]").forEach((el) => {
        const val = parseFloat(el.dataset && el.dataset.weight ? el.dataset.weight : "");
        if (!Number.isNaN(val) && el.style && typeof el.style.setProperty === "function") {
          el.style.setProperty("--sway-weight", String(val));
        }
      });
    }

    const motionQuery =
      typeof window !== "undefined" && typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;

    let reducedMotion = Boolean(motionQuery && motionQuery.matches);
    let angle = 0;
    let velocity = 0;
    let rafId = null;
    let lastTime = 0;
    let lastWinY = (typeof window !== "undefined" ? window.scrollY || window.pageYOffset : 0) || 0;
    let lastOverlayY = els.overlay ? els.overlay.scrollTop || 0 : 0;

    const MAX_ANGLE = 10; // deg base -> icicle ~11.4deg, lantern ~9.5deg, bauble ~7.2deg, pine ~2.2deg
    const STIFFNESS = 28; // spring restoring stiffness
    const DAMPING = 4.6;  // smooth underdamped pendulum decay

    function setSway(deg) {
      root.style.setProperty("--sway-deg", `${deg.toFixed(2)}deg`);
    }

    function stopSway() {
      if (rafId !== null && typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafId);
      }
      rafId = null;
      angle = 0;
      velocity = 0;
      setSway(0);
    }

    function tick(now) {
      if (reducedMotion) {
        stopSway();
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
        const clampedDelta = Math.max(-42, Math.min(42, deltaY));
        velocity += clampedDelta * 0.68;
        velocity = Math.max(-78, Math.min(78, velocity));
      }

      // Damped harmonic pendulum integration
      const accel = -STIFFNESS * angle - DAMPING * velocity;
      velocity += accel * dt;
      angle += velocity * dt;

      if (angle > MAX_ANGLE) {
        angle = MAX_ANGLE;
        if (velocity > 0) velocity *= 0.35;
      } else if (angle < -MAX_ANGLE) {
        angle = -MAX_ANGLE;
        if (velocity < 0) velocity *= 0.35;
      }

      setSway(angle);

      if (Math.abs(deltaY) < 0.05 && Math.abs(angle) < 0.03 && Math.abs(velocity) < 0.06) {
        angle = 0;
        velocity = 0;
        setSway(0);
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
        if (reducedMotion) stopSway();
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

  setupLogoFallback();
  renderStaticFromConfig();
  renderScenarios();
  renderPackages();
  renderWishPresets();
  renderDeliveryMethods();
  els.wishInput.value = state.wish;
  bindEvents();
  updateUI();
  initScrollSwayController();
})();
