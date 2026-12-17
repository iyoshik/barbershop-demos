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
  contactType: "tg",
  contactValue: "Vl_Yosh",
  brandTelegram: "the_dappers",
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
      badge: "В подарунок до Нового року"
    },
    {
      id: "january",
      label: "Бронь на січень 2027",
      shortLabel: "Бронь · січень 2027",
      badge: "Бронь на січень 2027"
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
  const state = {
    scenarioId: CONFIG.scenarios[0].id,
    packageId: CONFIG.packages[0].id,
    recipientName: "",
    phone: "",
    wish: CONFIG.wishPresets[0],
    deliveryId: CONFIG.deliveryMethods[0].id,
    email: ""
  };

  const els = {
    logoImg: document.getElementById("cert-logo-img"),
    logoFallback: document.getElementById("cert-logo-fallback"),
    scenarioPill: document.getElementById("cert-scenario-pill"),
    packageName: document.getElementById("cert-package-name"),
    packagePrice: document.getElementById("cert-package-price"),
    recipientValue: document.getElementById("cert-recipient-value"),
    wishPreview: document.getElementById("cert-wish-preview"),
    certVcardAddress: document.getElementById("cert-vcard-address"),
    certVcardMeta: document.getElementById("cert-vcard-meta"),
    certVcardBooking: document.getElementById("cert-vcard-booking"),
    certVcardTg: document.getElementById("cert-vcard-tg"),
    certBottomCaption: document.getElementById("cert-bottom-caption"),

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

    overlayVcardAddress: document.getElementById("overlay-vcard-address"),
    overlayVcardSchedule: document.getElementById("overlay-vcard-schedule"),
    overlayVcardPhone: document.getElementById("overlay-vcard-phone"),
    overlayBookingLink: document.getElementById("overlay-booking-link"),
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

  function createCleanOrnamentSvg(uid) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("class", "pkg-ornament-svg");
    svg.setAttribute("viewBox", "0 0 28 34");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    const defs = document.createElementNS(ns, "defs");
    const grad = document.createElementNS(ns, "radialGradient");
    const gradId = `pkgOrn-${uid}`;
    grad.setAttribute("id", gradId);
    grad.setAttribute("cx", "34%");
    grad.setAttribute("cy", "28%");
    grad.setAttribute("r", "70%");

    const stop1 = document.createElementNS(ns, "stop");
    stop1.setAttribute("offset", "0%");
    stop1.setAttribute("stop-color", "#2C313B");

    const stop2 = document.createElementNS(ns, "stop");
    stop2.setAttribute("offset", "62%");
    stop2.setAttribute("stop-color", "#14161C");

    const stop3 = document.createElementNS(ns, "stop");
    stop3.setAttribute("offset", "100%");
    stop3.setAttribute("stop-color", "#0A0B0E");

    grad.appendChild(stop1);
    grad.appendChild(stop2);
    grad.appendChild(stop3);
    defs.appendChild(grad);
    svg.appendChild(defs);

    const ring = document.createElementNS(ns, "circle");
    ring.setAttribute("cx", "14");
    ring.setAttribute("cy", "3.2");
    ring.setAttribute("r", "2");
    ring.setAttribute("stroke", "#C89D54");
    ring.setAttribute("stroke-width", "1.1");
    svg.appendChild(ring);

    const cap = document.createElementNS(ns, "rect");
    cap.setAttribute("x", "10.8");
    cap.setAttribute("y", "5");
    cap.setAttribute("width", "6.4");
    cap.setAttribute("height", "3.4");
    cap.setAttribute("rx", "1");
    cap.setAttribute("fill", "#C89D54");
    svg.appendChild(cap);

    const sphere = document.createElementNS(ns, "circle");
    sphere.setAttribute("cx", "14");
    sphere.setAttribute("cy", "20");
    sphere.setAttribute("r", "11.5");
    sphere.setAttribute("fill", `url(#${gradId})`);
    sphere.setAttribute("stroke", "#C89D54");
    sphere.setAttribute("stroke-opacity", "0.72");
    sphere.setAttribute("stroke-width", "1");
    svg.appendChild(sphere);

    const highlight = document.createElementNS(ns, "path");
    highlight.setAttribute("d", "M7.2 16 C8.4 12.2 11.2 10.6 15 10.8");
    highlight.setAttribute("stroke", "#E8CA90");
    highlight.setAttribute("stroke-opacity", "0.52");
    highlight.setAttribute("stroke-width", "1.1");
    highlight.setAttribute("stroke-linecap", "round");
    svg.appendChild(highlight);

    const contour = document.createElementNS(ns, "circle");
    contour.setAttribute("cx", "14");
    contour.setAttribute("cy", "20");
    contour.setAttribute("r", "6.6");
    contour.setAttribute("stroke", "#8B6D36");
    contour.setAttribute("stroke-opacity", "0.4");
    contour.setAttribute("stroke-width", "0.75");
    svg.appendChild(contour);

    return svg;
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

  function getTelegramUrl() {
    return `https://t.me/${CONFIG.contactValue}`;
  }

  function formatDeliverySummary() {
    const delivery = getActiveDelivery();
    const cleanEmail = state.email.trim();
    if (delivery.id === "email") {
      return cleanEmail ? `Email (${cleanEmail})` : "Email (адресу уточню)";
    }
    return `Telegram (@${CONFIG.contactValue})`;
  }

  function buildMessage() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();
    const cleanPhone = state.phone.trim();
    const cleanWish = state.wish.trim();
    const adminPhone = (CONFIG.phone || "").trim();

    const lines = [
      `${CONFIG.brandName} — Новорічний сезон 2027`,
      `Формат: ${scenario.label}`,
      `Пакет: ${pkg.title} (${pkg.price})`,
      `Кому: ${cleanName || "—"}`,
      `Телефон: ${cleanPhone || "не вказано"}`,
      `Доставка: ${formatDeliverySummary()}`
    ];

    if (cleanWish) {
      lines.push(`Побажання: «${cleanWish}»`);
    }

    lines.push(
      "",
      `— Візитка ${CONFIG.brandName} —`,
      `Адрес: ${CONFIG.addressFull}`,
      `Графік: ${CONFIG.schedule}`,
      `Telegram: @${CONFIG.contactValue} (${getTelegramUrl()})`
    );

    if (adminPhone) {
      lines.push(`Телефон адміністратора: ${adminPhone}`);
    }

    lines.push(`Онлайн-запис: ${CONFIG.bookingUrl}`);
    return lines.join("\n");
  }

  function buildSendUrl(message) {
    const delivery = getActiveDelivery();
    if (delivery.id === "email") {
      const to = state.email.trim();
      const subject = encodeURIComponent(`${CONFIG.brandName} — Подарунковий сертифікат 2027`);
      const body = encodeURIComponent(message);
      return `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
    }
    if (CONFIG.contactType === "tg") {
      return `https://t.me/${CONFIG.contactValue}?text=${encodeURIComponent(message)}`;
    }
    return `https://t.me/${CONFIG.contactValue}?text=${encodeURIComponent(message)}`;
  }

  function renderStaticFromConfig() {
    const tgUrl = getTelegramUrl();
    const adminPhone = (CONFIG.phone || "").trim();

    if (els.certVcardAddress) els.certVcardAddress.textContent = CONFIG.addressFull;
    if (els.certVcardMeta) {
      const metaParts = [CONFIG.schedule, `@${CONFIG.contactValue}`];
      if (adminPhone) metaParts.push(adminPhone);
      els.certVcardMeta.textContent = metaParts.join(" · ");
    }
    if (els.certVcardBooking) els.certVcardBooking.href = CONFIG.bookingUrl;
    if (els.certVcardTg) {
      els.certVcardTg.href = tgUrl;
      els.certVcardTg.textContent = `@${CONFIG.contactValue}`;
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
        ? `Тестовий режим (@${CONFIG.contactValue}): сертифікат упакується в конверт без автонадсилання заявки`
        : "Після упаковки ви зможете відправити готову заявку в один клік";
    }

    if (els.vcardHoursPill) els.vcardHoursPill.textContent = CONFIG.schedule;
    if (els.vcardAddress) els.vcardAddress.textContent = CONFIG.addressFull;
    if (els.vcardSchedule) els.vcardSchedule.textContent = CONFIG.schedule;
    if (els.vcardTgInline) {
      els.vcardTgInline.href = tgUrl;
      els.vcardTgInline.textContent = `@${CONFIG.contactValue}`;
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
    if (els.vcardTgLink) els.vcardTgLink.href = tgUrl;
    if (els.vcardTgBtnLabel) {
      els.vcardTgBtnLabel.textContent = `Telegram · @${CONFIG.contactValue}`;
    }

    if (els.overlayVcardAddress) els.overlayVcardAddress.textContent = CONFIG.addressFull;
    if (els.overlayVcardSchedule) {
      els.overlayVcardSchedule.textContent = `${CONFIG.schedule} · Telegram: @${CONFIG.contactValue}`;
    }
    if (els.overlayVcardPhone) {
      if (adminPhone) {
        els.overlayVcardPhone.hidden = false;
        els.overlayVcardPhone.textContent = `Телефон адміністратора: ${adminPhone}`;
      } else {
        els.overlayVcardPhone.hidden = true;
      }
    }
    if (els.overlayBookingLink) els.overlayBookingLink.href = CONFIG.bookingUrl;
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
    CONFIG.packages.forEach((pkg, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "package-card";
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(pkg.id === state.packageId));
      card.dataset.packageId = pkg.id;

      const ornamentWrap = document.createElement("span");
      ornamentWrap.className = "pkg-ornament-wrap";
      ornamentWrap.setAttribute("aria-hidden", "true");
      ornamentWrap.appendChild(createCleanOrnamentSvg(idx + 1));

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

    els.overlayMessagePreview.textContent = message;
    els.overlaySendLink.href = buildSendUrl(message);

    if (CONFIG.testMode) {
      els.overlayModeBadge.hidden = false;
      els.overlayModeBadge.textContent = `ТЕСТ · @${CONFIG.contactValue}`;
      els.overlayTestNote.hidden = false;
      els.overlayTestNote.textContent = `Безпечний тестовий режим: заявка не надсилається автоматично. За потреби ви можете скопіювати текст або вручну відкрити тест для @${CONFIG.contactValue}.`;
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

    els.scenarioPill.textContent = scenario.badge;
    els.packageName.textContent = pkg.title;
    els.packagePrice.textContent = pkg.price;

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

  setupLogoFallback();
  renderStaticFromConfig();
  renderScenarios();
  renderPackages();
  renderWishPresets();
  renderDeliveryMethods();
  els.wishInput.value = state.wish;
  bindEvents();
  updateUI();
})();
