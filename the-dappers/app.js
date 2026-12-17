const CONFIG = {
  brandName: "THE DAPPERS",
  established: "EST. 2025",
  logoSrc: "assets/logo_the_dappers.jpg",
  seasonalCaption: "К Новому году или на январь",
  city: "Днепр",
  addressShort: "ул. Короленка, 2К · ЖК «MOZART», 2-й этаж",
  addressFull: "Днепр, ул. Короленка, 2К, ЖК «MOZART», 2-й этаж",
  schedule: "Пн–Нд 10:00–21:00",
  bookingUrl: "https://dappers.altegio.me",
  contactType: "tg",
  contactValue: "the_dappers",
  ctaLabel: "Отправить заявку в Telegram",
  notes: [
    "Стоимость зависит от категории мастера",
    "Действуют скидки на комплексы",
    "Паркинг — через звонок администратору"
  ],
  scenarios: [
    {
      id: "gift",
      label: "В подарок",
      badge: "Подарочный сертификат",
      messageScenario: "В подарок (подарочный сертификат)",
      nameFieldLabel: "Имя получателя (необязательно)",
      namePlaceholder: "Например, Алексей",
      cardRecipientLabel: "Для кого",
      cardFallbackName: "Имя получателя",
      messageNameLabel: "Имя получателя"
    },
    {
      id: "january",
      label: "Бронь на январь",
      badge: "Бронь на январь",
      messageScenario: "Бронь на январь",
      nameFieldLabel: "Ваше имя (необязательно)",
      namePlaceholder: "Например, Дмитрий",
      cardRecipientLabel: "Гость",
      cardFallbackName: "Бронь на январь",
      messageNameLabel: "Имя"
    }
  ],
  packages: [
    {
      id: "haircut-complex",
      monogram: "TD",
      title: "Стрижка комплексна",
      price: "800–1 100 грн",
      desc: "Ножницы, машинка и финальное укладання."
    },
    {
      id: "haircut-beard",
      monogram: "TD",
      title: "Стрижка + борода / гоління",
      price: "от 1 100 грн",
      desc: "Комплекс стрижки с оформлением бороды или бритьём с горячими полотенцами."
    },
    {
      id: "care-camouflage",
      monogram: "TD",
      title: "Уход / камуфляж / образ",
      price: "от 600 грн",
      desc: "Камуфляж бороды или волос, уход или подбор образа."
    }
  ]
};

(function initTheDappersDemo() {
  const state = {
    scenarioId: CONFIG.scenarios[0].id,
    packageId: CONFIG.packages[0].id,
    recipientName: ""
  };

  const els = {
    logoImg: document.getElementById("cert-logo-img"),
    logoFallback: document.getElementById("cert-logo-fallback"),
    seasonal: document.getElementById("cert-seasonal"),
    scenarioPill: document.getElementById("cert-scenario-pill"),
    packageName: document.getElementById("cert-package-name"),
    packagePrice: document.getElementById("cert-package-price"),
    recipientLabel: document.getElementById("cert-recipient-label"),
    recipientValue: document.getElementById("cert-recipient-value"),
    certLocation: document.getElementById("cert-location"),
    certHours: document.getElementById("cert-hours"),
    scenarioSwitcher: document.getElementById("scenario-switcher"),
    packageList: document.getElementById("package-list"),
    recipientInputLabel: document.getElementById("recipient-input-label"),
    recipientInput: document.getElementById("recipient-input"),
    recipientClear: document.getElementById("recipient-clear"),
    primaryCta: document.getElementById("primary-cta"),
    primaryCtaText: document.getElementById("primary-cta-text"),
    ctaHelper: document.getElementById("cta-helper"),
    vcardHoursPill: document.getElementById("vcard-hours-pill"),
    vcardAddress: document.getElementById("vcard-address"),
    vcardSchedule: document.getElementById("vcard-schedule"),
    vcardNotes: document.getElementById("vcard-notes"),
    vcardBookingLink: document.getElementById("vcard-booking-link"),
    vcardTgLink: document.getElementById("vcard-tg-link")
  };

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

  function getActiveScenario() {
    return CONFIG.scenarios.find((s) => s.id === state.scenarioId) || CONFIG.scenarios[0];
  }

  function getActivePackage() {
    return CONFIG.packages.find((p) => p.id === state.packageId) || CONFIG.packages[0];
  }

  function buildMessage() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();

    const lines = [
      `Здравствуйте! Заявка в ${CONFIG.brandName}:`,
      `Сценарий: ${scenario.messageScenario}`,
      `Пакет: ${pkg.title}`,
      `Цена: ${pkg.price}`,
      `${scenario.messageNameLabel}: ${cleanName || "уточню в чате"}`
    ];

    return lines.join("\n");
  }

  function buildContactUrl(message) {
    const encoded = encodeURIComponent(message);
    if (CONFIG.contactType === "tg") {
      return `https://t.me/${CONFIG.contactValue}?text=${encoded}`;
    }
    return `https://t.me/${CONFIG.contactValue}?text=${encoded}`;
  }

  function renderStaticFromConfig() {
    if (els.seasonal) els.seasonal.textContent = CONFIG.seasonalCaption;
    if (els.certLocation) els.certLocation.textContent = CONFIG.addressShort;
    if (els.certHours) els.certHours.textContent = CONFIG.schedule;

    if (els.vcardHoursPill) els.vcardHoursPill.textContent = CONFIG.schedule;
    if (els.vcardAddress) els.vcardAddress.textContent = CONFIG.addressFull;
    if (els.vcardSchedule) els.vcardSchedule.textContent = CONFIG.schedule;

    if (els.vcardNotes) {
      els.vcardNotes.innerHTML = "";
      CONFIG.notes.forEach((note) => {
        const li = document.createElement("li");
        li.textContent = note;
        els.vcardNotes.appendChild(li);
      });
    }

    if (els.vcardBookingLink) {
      els.vcardBookingLink.href = CONFIG.bookingUrl;
    }
    if (els.vcardTgLink) {
      els.vcardTgLink.href = `https://t.me/${CONFIG.contactValue}`;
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
    CONFIG.packages.forEach((pkg) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "package-card";
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(pkg.id === state.packageId));
      card.dataset.packageId = pkg.id;

      const mark = document.createElement("span");
      mark.className = "td-mark";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = pkg.monogram;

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

      card.appendChild(mark);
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

  function updateUI() {
    const scenario = getActiveScenario();
    const pkg = getActivePackage();
    const cleanName = state.recipientName.trim();

    els.scenarioSwitcher.querySelectorAll(".segmented-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.scenarioId === state.scenarioId));
    });

    els.packageList.querySelectorAll(".package-card").forEach((card) => {
      card.setAttribute("aria-checked", String(card.dataset.packageId === state.packageId));
    });

    els.scenarioPill.textContent = scenario.badge;
    els.packageName.textContent = pkg.title;
    els.packagePrice.textContent = pkg.price;
    els.recipientLabel.textContent = scenario.cardRecipientLabel;

    if (cleanName) {
      els.recipientValue.textContent = cleanName;
      els.recipientValue.classList.remove("is-placeholder");
    } else {
      els.recipientValue.textContent = scenario.cardFallbackName;
      els.recipientValue.classList.add("is-placeholder");
    }

    els.recipientInputLabel.textContent = scenario.nameFieldLabel;
    els.recipientInput.placeholder = scenario.namePlaceholder;
    els.recipientClear.hidden = state.recipientName.length === 0;

    const message = buildMessage();
    els.primaryCta.href = buildContactUrl(message);
    els.primaryCtaText.textContent = CONFIG.ctaLabel;
    els.ctaHelper.textContent = `Откроется чат @${CONFIG.contactValue} с готовым текстом заявки`;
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
  }

  setupLogoFallback();
  renderStaticFromConfig();
  renderScenarios();
  renderPackages();
  bindEvents();
  updateUI();
})();
