// Harsh Graphics & Video — Interactive Portfolio Logic

(function () {
  const CATEGORY_ORDER = ["All", "Teaser", "Highlight", "Reels", "Prewedding", "Full Film"];

  let currentLang = "mr"; // Default Marathi (Marathi & Hindi primary audience)
  let activeCategory = "All";
  let filteredItems = [...PORTFOLIO_ITEMS];
  let currentModalIndex = -1;

  // Service icon SVG map (clean minimalist stroke icons)
  const SERVICE_ICONS = {
    Reels: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><polygon points="10.5 9.5 15 12 10.5 14.5 10.5 9.5" fill="currentColor" stroke="none"/></svg>`,
    Teaser: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    Highlight: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="currentColor" stroke="none"/></svg>`,
    "Full Film": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M2 9.5h5M2 14.5h5M17 9.5h5M17 14.5h5"/></svg>`,
    Commercial: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
    Prewedding: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
  };

  function getWaUrl(message) {
    return `https://wa.me/${STUDIO_CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // Apply text copy for active language
  function applyLanguage(lang) {
    currentLang = lang;
    const t = UI_COPY[lang];
    document.documentElement.lang = lang;

    // Update lang buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    // Helper for data-i18n text lookup
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const keys = el.dataset.i18n.split(".");
      let val = t;
      for (const k of keys) val = val?.[k];
      if (typeof val === "string") el.textContent = val;
    });

    // Update WhatsApp links with localized greeting
    const waHref = getWaUrl(t.waDefaultMsg);
    document.querySelectorAll("[data-wa-default]").forEach((el) => {
      el.setAttribute("href", waHref);
    });

    // Re-render dynamic sections
    renderStats();
    renderFilters();
    renderGallery();
    renderServices();
    renderValues();
    renderProcess();

    // Update modal labels if open
    if (currentModalIndex >= 0) {
      updateModalLabels();
    }
  }

  function renderStats() {
    const container = document.getElementById("stats-strip");
    if (!container) return;
    const stats = UI_COPY[currentLang].stats;
    container.innerHTML = stats
      .map(
        (s) => `
      <div class="stat-item">
        <div class="stat-num">${s.num}<span class="plus">${s.plus}</span></div>
        <div class="stat-label">${s.label}</div>
        <div class="stat-note">${s.note}</div>
      </div>`
      )
      .join("");
  }

  function renderFilters() {
    const bar = document.getElementById("filter-bar");
    if (!bar) return;
    const catLabels = UI_COPY[currentLang].categories;

    bar.innerHTML = CATEGORY_ORDER.map((cat) => {
      const count = cat === "All" ? PORTFOLIO_ITEMS.length : PORTFOLIO_ITEMS.filter((i) => i.category === cat).length;
      const active = activeCategory === cat ? "active" : "";
      return `
        <button type="button" class="filter-pill ${active}" data-cat="${cat}" aria-pressed="${active === "active"}">
          <span>${catLabels[cat] || cat}</span>
          <span class="filter-count">${count}</span>
        </button>`;
    }).join("");

    bar.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderGallery();
      });
    });
  }

  function renderGallery() {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    const catLabels = UI_COPY[currentLang].categories;
    filteredItems =
      activeCategory === "All"
        ? [...PORTFOLIO_ITEMS]
        : PORTFOLIO_ITEMS.filter((i) => i.category === activeCategory);

    grid.innerHTML = filteredItems
      .map((item, idx) => {
        const isFeatured = activeCategory === "All" && item.featured;
        const squareCls = item.isSquare ? "square-frame" : "";
        const featuredCls = isFeatured ? "featured" : "";
        const badge4k = item.resolution === "4K" ? `<span class="pill-badge badge-4k">4K</span>` : "";
        return `
          <button type="button" class="video-card ${featuredCls} ${squareCls}" data-index="${idx}" aria-label="Play ${item.title}">
            <div class="card-media">
              <img class="card-thumb" src="${item.thumb}" alt="${item.title} — ${catLabels[item.category] || item.category}" loading="${idx < 4 ? "eager" : "lazy"}" />
              <div class="card-scrim"></div>
              <div class="card-badges">
                <div class="badge-group">
                  <span class="pill-badge">${catLabels[item.category] || item.category}</span>
                  ${badge4k}
                </div>
                <span class="pill-badge badge-duration">${item.duration}</span>
              </div>
              <span class="card-play" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              </span>
            </div>
            <div class="card-body">
              <div class="card-meta-row">
                <span>${catLabels[item.category] || item.category}</span>
                <span class="card-ratio">${item.ratio} · ${item.resolution}</span>
              </div>
              <h3 class="card-title">${item.title}</h3>
              <p class="card-subtitle">${item.subtitle[currentLang]}</p>
            </div>
          </button>`;
      })
      .join("");

    grid.querySelectorAll(".video-card").forEach((card) => {
      card.addEventListener("click", () => {
        openModal(Number(card.dataset.index));
      });
    });
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;
    const t = UI_COPY[currentLang].services;

    grid.innerHTML = t.items
      .map((s) => {
        const isCommercial = s.cat === "Commercial";
        const actionHtml = isCommercial
          ? `<a class="service-link" href="${getWaUrl(
              currentLang === "mr"
                ? "नमस्कार! मला Commercial / Promo व्हिडिओ एडिटिंगबद्दल माहिती व सॅम्पल्स हवे आहेत."
                : currentLang === "hi"
                ? "नमस्ते! मुझे Commercial / Promo वीडियो एडिटिंग के सैंपल और जानकारी चाहिए।"
                : "Hello! I'd like to see Commercial / Promo video editing samples."
            )}" target="_blank" rel="noopener">${t.enquire} →</a>`
          : `<button type="button" class="service-link" data-jump-cat="${s.cat}">${t.viewWork} →</button>`;

        return `
          <article class="service-card">
            <div class="service-icon" aria-hidden="true">${SERVICE_ICONS[s.cat] || SERVICE_ICONS.Highlight}</div>
            <h3 class="service-title">${s.title}</h3>
            <p class="service-desc">${s.desc}</p>
            ${actionHtml}
          </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-jump-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.jumpCat;
        renderFilters();
        renderGallery();
        document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderValues() {
    const row = document.getElementById("values-row");
    if (!row) return;
    row.innerHTML = UI_COPY[currentLang].about.values
      .map((v) => `<div class="value-chip"><span class="value-dot" aria-hidden="true"></span><span>${v}</span></div>`)
      .join("");
  }

  function renderProcess() {
    const grid = document.getElementById("process-grid");
    if (!grid) return;
    grid.innerHTML = UI_COPY[currentLang].process.steps
      .map(
        (st) => `
      <div class="process-step">
        <span class="step-num">${st.num}</span>
        <h3 class="step-title">${st.title}</h3>
        <p class="step-desc">${st.desc}</p>
      </div>`
      )
      .join("");
  }

  // ==================== LIGHTBOX MODAL ====================
  const modal = document.getElementById("video-modal");
  const modalVideo = document.getElementById("modal-video");
  const modalIframe = document.getElementById("modal-iframe");
  const modalTitle = document.getElementById("modal-title");
  const modalKicker = document.getElementById("modal-kicker");
  const modalSpecs = document.getElementById("modal-specs");
  const modalWa = document.getElementById("modal-wa-btn");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");

  // Supports local MP4 files AND YouTube / Vimeo links automatically for easy online publishing
  function getEmbedUrl(url) {
    if (!url) return null;
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (ytMatch) {
      return `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0&modestbranding=1`;
    }
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&dnt=1`;
    }
    return null;
  }

  function updateModalLabels() {
    const t = UI_COPY[currentLang];
    const item = filteredItems[currentModalIndex];
    if (!item) return;

    modalKicker.textContent = t.categories[item.category] || item.category;
    modalTitle.textContent = item.title;
    modalSpecs.innerHTML = `
      <span class="modal-spec-pill">${item.resolution}</span>
      <span class="modal-spec-pill">${item.ratio}</span>
      <span class="modal-spec-pill">${item.duration}</span>
    `;
    modalPrev.textContent = t.modal.prev;
    modalNext.textContent = t.modal.next;
    modalWa.textContent = t.modal.bookSimilar;

    const msg =
      currentLang === "mr"
        ? `नमस्कार Harsh Graphics & Video! मला "${item.title}" (${item.category}) सारखे व्हिडिओ एडिटिंग हवे आहे.`
        : currentLang === "hi"
        ? `नमस्ते Harsh Graphics & Video! मुझे "${item.title}" (${item.category}) जैसा वीडियो एडिटिंग चाहिए।`
        : `Hello Harsh Graphics & Video! I'd like a similar edit to "${item.title}" (${item.category}).`;
    modalWa.href = getWaUrl(msg);
  }

  // Resolves relative ./assets/videos/... paths against Cloudflare R2 VIDEO_BASE_URL when set
  function resolveVideoUrl(rawSrc) {
    if (!rawSrc) return "";
    if (/^https?:\/\//i.test(rawSrc)) return rawSrc;
    if (typeof VIDEO_BASE_URL === "string" && VIDEO_BASE_URL.trim() !== "") {
      const base = VIDEO_BASE_URL.trim().replace(/\/+$/, "");
      const fileName = rawSrc.replace(/^\.\/assets\/videos\//, "").replace(/^\.\//, "");
      return `${base}/${fileName}`;
    }
    return rawSrc;
  }

  function openModal(index) {
    if (!filteredItems[index]) return;
    currentModalIndex = index;
    const item = filteredItems[index];
    const resolvedSrc = resolveVideoUrl(item.src);
    const embedUrl = getEmbedUrl(resolvedSrc);

    // Reset both players cleanly
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalIframe.src = "";

    if (embedUrl) {
      modalVideo.hidden = true;
      modalIframe.hidden = false;
      modalIframe.src = embedUrl;
    } else {
      modalIframe.hidden = true;
      modalVideo.hidden = false;
      modalVideo.poster = item.thumb;
      modalVideo.src = resolvedSrc;
      modalVideo.load();
      const playPromise = modalVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }

    updateModalLabels();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalIframe.src = "";
    modalIframe.hidden = true;
    modalVideo.hidden = false;
    currentModalIndex = -1;
  }

  // Discourage casual right-click saving of portfolio videos & thumbnails
  document.addEventListener("contextmenu", (e) => {
    if (e.target.closest(".video-card") || e.target.closest(".modal-player-wrap")) {
      e.preventDefault();
    }
  });

  function stepModal(delta) {
    if (currentModalIndex < 0 || !filteredItems.length) return;
    const nextIdx = (currentModalIndex + delta + filteredItems.length) % filteredItems.length;
    openModal(nextIdx);
  }

  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.getElementById("modal-backdrop")?.addEventListener("click", closeModal);
  modalPrev?.addEventListener("click", () => stepModal(-1));
  modalNext?.addEventListener("click", () => stepModal(1));

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") stepModal(-1);
    if (e.key === "ArrowRight") stepModal(1);
  });

  // Language switcher events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Copy contact button
  document.getElementById("copy-contact-btn")?.addEventListener("click", async () => {
    const text = `Harsh Graphics & Video (Kolhapur)\nTagline: We can make it happen !\nWhatsApp: ${STUDIO_CONTACT.whatsappDisplay}\nCall: ${STUDIO_CONTACT.phoneDisplay}\nEmail: ${STUDIO_CONTACT.email}\nAddress: ${STUDIO_CONTACT.address}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(UI_COPY[currentLang].contact.toastCopied);
  });

  // Commercial sample request button
  document.getElementById("req-commercial-btn")?.addEventListener("click", (e) => {
    e.preventDefault();
    const msg =
      currentLang === "mr"
        ? "नमस्कार Harsh Graphics & Video! मला Commercial व्हिडिओ एडिटिंगचे सॅम्पल्स पाहायचे आहेत."
        : currentLang === "hi"
        ? "नमस्ते Harsh Graphics & Video! मुझे Commercial वीडियो एडिटिंग के सैंपल देखने हैं।"
        : "Hello Harsh Graphics & Video! Please share your Commercial video editing samples.";
    window.open(getWaUrl(msg), "_blank", "noopener");
  });

  // Header scroll elevation + Back-to-top button visibility
  const header = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header?.classList.toggle("scrolled", y > 12);
      backToTopBtn?.classList.toggle("visible", y > 420);
    },
    { passive: true }
  );

  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Subtle scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  // Initial render
  applyLanguage(currentLang);
})();
