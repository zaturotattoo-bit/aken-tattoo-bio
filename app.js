document.addEventListener("DOMContentLoaded", () => {
  const {
    studioTitleMain,
    studioTitleSub,
    statusBadge,
    locationTag,
    footerText,
    heroImagePath,
    appDownload,
    artistsSectionLabel,
    whatsappButtonLabel,
    instagramButtonLabel,
    quoteBuilder,
    artists
  } = STUDIO_CONFIG;

  // Textos base del estudio
  document.title = `${studioTitleMain} ${studioTitleSub} | Link in Bio`;
  document.getElementById("pageMainHeading").textContent = `${studioTitleMain} ${studioTitleSub}`;
  document.getElementById("fallbackMain").textContent = studioTitleMain;
  document.getElementById("fallbackSub").textContent = studioTitleSub;
  document.getElementById("statusBadge").textContent = statusBadge;

  const locationEl = document.getElementById("locationTag");
  if (locationTag && locationTag.trim()) {
    locationEl.textContent = locationTag;
    locationEl.hidden = false;
  } else {
    locationEl.hidden = true;
  }

  const footerBrand = document.getElementById("footerBrand");
  if (footerText) {
    footerBrand.textContent = footerText;
  }

  const sectionLabelEl = document.getElementById("artistsSectionLabel");
  if (sectionLabelEl && artistsSectionLabel) {
    sectionLabelEl.textContent = artistsSectionLabel;
  }

  // Respaldo seguro del arte superior sin retrasar LCP
  const heroVisual = document.getElementById("heroVisual");
  const heroArtImg = document.getElementById("heroArtImg");

  if (heroImagePath) {
    const onHeroError = () => heroVisual.classList.add("no-hero-art");
    const onHeroLoad = () => {
      if (heroArtImg.naturalWidth > 0) {
        heroVisual.classList.remove("no-hero-art");
      }
    };

    heroArtImg.addEventListener("error", onHeroError);
    heroArtImg.addEventListener("load", onHeroLoad);

    if (heroArtImg.getAttribute("src") !== heroImagePath) {
      heroArtImg.src = heroImagePath;
    } else if (heroArtImg.complete && heroArtImg.naturalWidth === 0) {
      onHeroError();
    }
  } else {
    heroVisual.classList.add("no-hero-art");
  }

  // Pase oficial App Ink Point
  const appBtn = document.getElementById("appDownloadBtn");
  appBtn.href = appDownload.url;
  document.getElementById("appBtnLabel").textContent = appDownload.label;
  document.getElementById("appBtnSublabel").textContent = appDownload.sublabel;

  const appBadgeEl = document.getElementById("appBadge");
  if (appBadgeEl && appDownload.badge) {
    appBadgeEl.textContent = appDownload.badge;
  }

  const appVersionEl = document.getElementById("appVersion");
  if (appVersionEl) {
    if (appDownload.version) {
      appVersionEl.textContent = appDownload.version;
      appVersionEl.hidden = false;
    } else {
      appVersionEl.hidden = true;
    }
  }

  const appIconWrap = document.getElementById("appIconWrap");
  const appIconImg = document.getElementById("appIconImg");
  const appIconFallback = document.getElementById("appIconFallback");

  if (appDownload.iconPath) {
    const showFallbackIcon = () => {
      appIconImg.hidden = true;
      appIconFallback.style.display = "block";
      appIconWrap.classList.remove("has-app-icon");
    };

    appIconImg.addEventListener("error", showFallbackIcon);

    if (appIconImg.getAttribute("src") !== appDownload.iconPath) {
      appIconImg.src = appDownload.iconPath;
    } else if (appIconImg.complete && appIconImg.naturalWidth === 0) {
      showFallbackIcon();
    }
  } else {
    appIconImg.hidden = true;
    appIconFallback.style.display = "block";
    appIconWrap.classList.remove("has-app-icon");
  }

  const appHintEl = document.getElementById("appHint");
  if (appDownload.hint && appDownload.hint.trim()) {
    appHintEl.textContent = appDownload.hint;
    appHintEl.hidden = false;
  }

  // Ícono oficial de WhatsApp
  const whatsappIconSVG = `
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.765.462 3.488 1.339 5.008L2 22l5.098-1.337a9.973 9.973 0 0 0 4.933 1.302h.004c5.524 0 10.019-4.494 10.019-10.019A9.96 9.96 0 0 0 19.12 4.93 9.95 9.95 0 0 0 12.031 2zm0 18.273h-.003a8.268 8.268 0 0 1-4.219-1.157l-.302-.179-3.025.793.807-2.949-.197-.313a8.245 8.245 0 0 1-1.266-4.449c0-4.566 3.715-8.28 8.283-8.28 2.212 0 4.291.862 5.854 2.428a8.234 8.234 0 0 1 2.422 5.858c-.002 4.566-3.717 8.248-8.353 8.248zm4.544-6.205c-.249-.125-1.474-.727-1.702-.81-.229-.083-.395-.125-.561.125-.166.249-.644.81-.79.977-.145.166-.291.187-.54.062-.249-.125-1.052-.388-2.004-1.237-.741-.661-1.241-1.477-1.387-1.726-.145-.249-.015-.384.109-.508.112-.112.249-.291.374-.436.125-.145.166-.249.249-.415.083-.166.042-.312-.021-.436-.062-.125-.561-1.351-.769-1.85-.202-.486-.408-.42-.561-.428-.145-.007-.312-.009-.478-.009-.166 0-.436.062-.665.312-.229.249-.873.852-.873 2.078 0 1.226.893 2.411 1.018 2.577.125.166 1.758 2.685 4.259 3.765.595.257 1.06.41 1.422.525.598.19 1.142.163 1.572.099.48-.072 1.474-.603 1.682-1.185.208-.582.208-1.081.145-1.185-.062-.104-.229-.166-.478-.291z"/>
    </svg>
  `;

  // Ícono oficial de Instagram (monocromático consistente)
  const instagramIconSVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  `;

  const buildWaUrl = (phone, message) => {
    const cleanPhone = String(phone || "").replace(/\D/g, "");
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  // Renderizado de fichas de artistas
  const artistsContainer = document.getElementById("artistsContainer");

  artists.forEach((artist, index) => {
    const card = document.createElement("article");
    card.className = "artist-card";
    card.style.animationDelay = `${0.22 + index * 0.06}s`;

    const head = document.createElement("div");
    head.className = "artist-card-head";

    const identity = document.createElement("div");
    identity.className = "artist-identity";

    const idxSpan = document.createElement("span");
    idxSpan.className = "artist-index";
    idxSpan.setAttribute("aria-hidden", "true");
    idxSpan.textContent = String(index + 1).padStart(2, "0");

    const meta = document.createElement("div");
    meta.className = "artist-meta";

    const roleSpan = document.createElement("span");
    roleSpan.className = "artist-role-tag";
    roleSpan.textContent = artist.roleTag || "TATUADOR";

    const nameEl = document.createElement("h2");
    nameEl.className = "artist-name";
    nameEl.textContent = artist.name;

    meta.append(roleSpan, nameEl);
    identity.append(idxSpan, meta);
    head.appendChild(identity);

    if (artist.instagramHandle && artist.instagramUrl) {
      const handleLink = document.createElement("a");
      handleLink.className = "artist-handle";
      handleLink.href = artist.instagramUrl;
      handleLink.target = "_blank";
      handleLink.rel = "noopener noreferrer";
      handleLink.setAttribute("aria-label", `Abrir Instagram de ${artist.name} (${artist.instagramHandle})`);

      const handlePill = document.createElement("span");
      handlePill.className = "artist-handle-pill";
      handlePill.textContent = artist.instagramHandle;

      handleLink.appendChild(handlePill);
      head.appendChild(handleLink);
    }

    const actions = document.createElement("div");
    actions.className = "artist-actions";

    const waBtn = document.createElement("a");
    waBtn.href = buildWaUrl(artist.phone, artist.message);
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.className = "action-btn action-btn-wa";

    const waIcon = document.createElement("span");
    waIcon.className = "action-btn-icon";
    waIcon.setAttribute("aria-hidden", "true");
    waIcon.innerHTML = whatsappIconSVG;

    const waLabel = document.createElement("span");
    waLabel.textContent = whatsappButtonLabel || "Cotizar por WhatsApp";

    waBtn.append(waIcon, waLabel);
    actions.appendChild(waBtn);

    if (artist.instagramUrl) {
      const igBtn = document.createElement("a");
      igBtn.href = artist.instagramUrl;
      igBtn.target = "_blank";
      igBtn.rel = "noopener noreferrer";
      igBtn.className = "action-btn action-btn-ig";

      const igIcon = document.createElement("span");
      igIcon.className = "action-btn-icon";
      igIcon.setAttribute("aria-hidden", "true");
      igIcon.innerHTML = instagramIconSVG;

      const igLabel = document.createElement("span");
      igLabel.textContent = instagramButtonLabel || "Portafolio IG";

      igBtn.append(igIcon, igLabel);
      actions.appendChild(igBtn);
    }

    card.append(head, actions);
    artistsContainer.appendChild(card);
  });

  // =========================================================
  // COTIZADOR RÁPIDO INTERACTIVO (BOTTOM SHEET ACCESIBLE)
  // =========================================================
  const openQuoteBtn = document.getElementById("openQuoteBtn");
  const backdrop = document.getElementById("quoteModalBackdrop");
  const dialog = document.getElementById("quoteDialog");
  const closeQuoteBtn = document.getElementById("closeQuoteBtn");
  const quoteForm = document.getElementById("quoteForm");
  const quoteArtistChips = document.getElementById("quoteArtistChips");
  const quoteZoneChips = document.getElementById("quoteZoneChips");
  const quoteSizeChips = document.getElementById("quoteSizeChips");
  const quoteIdeaInput = document.getElementById("quoteIdeaInput");
  const quoteSubmitLabel = document.getElementById("quoteSubmitLabel");

  if (quoteBuilder && artists.length > 0) {
    if (quoteBuilder.triggerLabel) {
      document.getElementById("quoteTriggerLabel").textContent = quoteBuilder.triggerLabel;
    }
    if (quoteBuilder.triggerSublabel) {
      document.getElementById("quoteTriggerSublabel").textContent = quoteBuilder.triggerSublabel;
    }

    const state = {
      artistIndex: 0,
      zone: quoteBuilder.zones[0],
      size: quoteBuilder.sizes[1] || quoteBuilder.sizes[0]
    };

    const updateSubmitText = () => {
      const selectedArtist = artists[state.artistIndex];
      quoteSubmitLabel.textContent = `Enviar por WhatsApp a ${selectedArtist.name}`;
    };

    const renderChipGroup = (container, items, getSelectedIndex, onSelect) => {
      container.innerHTML = "";
      items.forEach((label, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip-btn";
        btn.textContent = label;
        btn.setAttribute("aria-pressed", String(idx === getSelectedIndex()));
        btn.addEventListener("click", () => {
          onSelect(idx);
          Array.from(container.children).forEach((child, childIdx) => {
            child.setAttribute("aria-pressed", String(childIdx === idx));
          });
        });
        container.appendChild(btn);
      });
    };

    renderChipGroup(
      quoteArtistChips,
      artists.map((a) => a.name),
      () => state.artistIndex,
      (idx) => {
        state.artistIndex = idx;
        updateSubmitText();
      }
    );

    renderChipGroup(
      quoteZoneChips,
      quoteBuilder.zones,
      () => quoteBuilder.zones.indexOf(state.zone),
      (idx) => {
        state.zone = quoteBuilder.zones[idx];
      }
    );

    renderChipGroup(
      quoteSizeChips,
      quoteBuilder.sizes,
      () => quoteBuilder.sizes.indexOf(state.size),
      (idx) => {
        state.size = quoteBuilder.sizes[idx];
      }
    );

    updateSubmitText();

    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.disabled && el.offsetParent !== null);

    let lastFocused = null;

    const openSheet = () => {
      lastFocused = document.activeElement;
      backdrop.hidden = false;
      document.body.classList.add("modal-open");
      const firstChip = quoteArtistChips.querySelector("button");
      if (firstChip) firstChip.focus();
    };

    const closeSheet = () => {
      backdrop.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    openQuoteBtn.addEventListener("click", openSheet);
    closeQuoteBtn.addEventListener("click", closeSheet);

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeSheet();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (backdrop.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet();
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const artist = artists[state.artistIndex];
      const idea = quoteIdeaInput.value.trim();

      const lines = [
        `Hola ${artist.name}, vengo del link de AKEN Tattoo. Me gustaría cotizar un tatuaje:`,
        `• Zona: ${state.zone}`,
        `• Tamaño aprox.: ${state.size}`
      ];
      if (idea) {
        lines.push(`• Idea / estilo: ${idea}`);
      } else {
        lines.push("• Idea / referencia: (te la envío aquí)");
      }

      const url = buildWaUrl(artist.phone, lines.join("\n"));
      window.open(url, "_blank", "noopener,noreferrer");
      closeSheet();
    });
  } else {
    openQuoteBtn.hidden = true;
  }

  // =========================================================
  // TOAST ACCESIBLE + BOTÓN COMPARTIR
  // =========================================================
  const liveToast = document.getElementById("liveToast");
  let toastTimer = null;

  const showToast = (message) => {
    clearTimeout(toastTimer);
    liveToast.textContent = message;
    liveToast.classList.add("visible");
    toastTimer = setTimeout(() => {
      liveToast.classList.remove("visible");
    }, 2400);
  };

  const shareBtn = document.getElementById("shareBtn");
  const shareBtnLabel = document.getElementById("shareBtnLabel");

  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: `${studioTitleMain} ${studioTitleSub}`,
      text: "Descarga Ink Point y cotiza tu próximo tatuaje en AKEN Tattoo Studio.",
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      shareBtn.classList.add("copied");
      shareBtnLabel.textContent = "¡Enlace copiado!";
      showToast("Enlace copiado al portapapeles");
      setTimeout(() => {
        shareBtn.classList.remove("copied");
        shareBtnLabel.textContent = "Compartir enlace";
      }, 2200);
    } catch {
      window.prompt("Copia este enlace:", window.location.href);
    }
  });
});
