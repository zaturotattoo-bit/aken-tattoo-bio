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
    artists
  } = STUDIO_CONFIG;

  // Textos del estudio
  document.title = `${studioTitleMain} ${studioTitleSub} | Link in Bio`;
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

  // Carga segura del arte superior (sin flash de imagen rota)
  const heroVisual = document.getElementById("heroVisual");
  const heroArtImg = document.getElementById("heroArtImg");

  if (heroImagePath) {
    heroArtImg.addEventListener("load", () => {
      if (heroArtImg.naturalWidth > 0) {
        heroVisual.classList.remove("no-hero-art");
      }
    });

    heroArtImg.addEventListener("error", () => {
      heroVisual.classList.add("no-hero-art");
    });

    heroArtImg.src = heroImagePath;

    if (heroArtImg.complete && heroArtImg.naturalWidth > 0) {
      heroVisual.classList.remove("no-hero-art");
    }
  }

  // Botón principal de descarga de App Ink Point + ícono oficial
  const appBtn = document.getElementById("appDownloadBtn");
  appBtn.href = appDownload.url;
  document.getElementById("appBtnLabel").textContent = appDownload.label;
  document.getElementById("appBtnSublabel").textContent = appDownload.sublabel;

  const appIconWrap = document.getElementById("appIconWrap");
  const appIconImg = document.getElementById("appIconImg");
  const appIconFallback = document.getElementById("appIconFallback");

  if (appDownload.iconPath) {
    const showAppIcon = () => {
      appIconImg.hidden = false;
      appIconFallback.style.display = "none";
      appIconWrap.classList.add("has-app-icon");
    };

    appIconImg.addEventListener("load", () => {
      if (appIconImg.naturalWidth > 0) {
        showAppIcon();
      }
    });

    appIconImg.addEventListener("error", () => {
      appIconImg.hidden = true;
      appIconFallback.style.display = "";
      appIconWrap.classList.remove("has-app-icon");
    });

    appIconImg.src = appDownload.iconPath;

    if (appIconImg.complete && appIconImg.naturalWidth > 0) {
      showAppIcon();
    }
  }

  const appHintEl = document.getElementById("appHint");
  if (appDownload.hint && appDownload.hint.trim()) {
    appHintEl.textContent = appDownload.hint;
    appHintEl.hidden = false;
  }

  // Ícono oficial de WhatsApp (burbuja con auricular)
  const whatsappIconSVG = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.506 2 2.012 6.494 2.012 12.019c0 1.765.462 3.488 1.339 5.008L2 22l5.098-1.337a9.973 9.973 0 0 0 4.933 1.302h.004c5.524 0 10.019-4.494 10.019-10.019A9.96 9.96 0 0 0 19.12 4.93 9.95 9.95 0 0 0 12.031 2zm0 18.273h-.003a8.268 8.268 0 0 1-4.219-1.157l-.302-.179-3.025.793.807-2.949-.197-.313a8.245 8.245 0 0 1-1.266-4.449c0-4.566 3.715-8.28 8.283-8.28 2.212 0 4.291.862 5.854 2.428a8.234 8.234 0 0 1 2.422 5.858c-.002 4.566-3.717 8.248-8.353 8.248zm4.544-6.205c-.249-.125-1.474-.727-1.702-.81-.229-.083-.395-.125-.561.125-.166.249-.644.81-.79.977-.145.166-.291.187-.54.062-.249-.125-1.052-.388-2.004-1.237-.741-.661-1.241-1.477-1.387-1.726-.145-.249-.015-.384.109-.508.112-.112.249-.291.374-.436.125-.145.166-.249.249-.415.083-.166.042-.312-.021-.436-.062-.125-.561-1.351-.769-1.85-.202-.486-.408-.42-.561-.428-.145-.007-.312-.009-.478-.009-.166 0-.436.062-.665.312-.229.249-.873.852-.873 2.078 0 1.226.893 2.411 1.018 2.577.125.166 1.758 2.685 4.259 3.765.595.257 1.06.41 1.422.525.598.19 1.142.163 1.572.099.48-.072 1.474-.603 1.682-1.185.208-.582.208-1.081.145-1.185-.062-.104-.229-.166-.478-.291z"/>
    </svg>
  `;

  // Ícono oficial de Instagram (línea monocromática limpia)
  const instagramIconSVG = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  `;

  const artistsContainer = document.getElementById("artistsContainer");

  artists.forEach((artist, index) => {
    const cleanPhone = artist.phone.replace(/\D/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(artist.message)}`;

    const card = document.createElement("article");
    card.className = "artist-card";
    card.style.animationDelay = `${0.26 + index * 0.08}s`;

    // Encabezado de ficha: rol + nombre en tipografía urbana + @usuario
    const head = document.createElement("div");
    head.className = "artist-card-head";

    const meta = document.createElement("div");
    meta.className = "artist-meta";

    const roleSpan = document.createElement("span");
    roleSpan.className = "artist-role-tag";
    roleSpan.textContent = artist.roleTag || "TATUADOR";

    const nameEl = document.createElement("h2");
    nameEl.className = "artist-name";
    nameEl.textContent = artist.name;

    meta.append(roleSpan, nameEl);
    head.appendChild(meta);

    if (artist.instagramHandle && artist.instagramUrl) {
      const handleLink = document.createElement("a");
      handleLink.className = "artist-handle";
      handleLink.href = artist.instagramUrl;
      handleLink.target = "_blank";
      handleLink.rel = "noopener noreferrer";
      handleLink.textContent = artist.instagramHandle;
      handleLink.setAttribute("aria-label", `Instagram de ${artist.name}`);
      head.appendChild(handleLink);
    }

    // Fila dual de acciones: Cotizar por WhatsApp + Portafolio IG
    const actions = document.createElement("div");
    actions.className = "artist-actions";

    const waBtn = document.createElement("a");
    waBtn.href = waUrl;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.className = "action-btn action-btn-wa";

    const waIcon = document.createElement("span");
    waIcon.className = "action-btn-icon";
    waIcon.setAttribute("aria-hidden", "true");
    waIcon.innerHTML = whatsappIconSVG;

    const waLabel = document.createElement("span");
    waLabel.className = "action-btn-label";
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
      igLabel.className = "action-btn-label";
      igLabel.textContent = instagramButtonLabel || "Portafolio IG";

      igBtn.append(igIcon, igLabel);
      actions.appendChild(igBtn);
    }

    card.append(head, actions);
    artistsContainer.appendChild(card);
  });

  // Botón de compartir / copiar enlace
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
      setTimeout(() => {
        shareBtn.classList.remove("copied");
        shareBtnLabel.textContent = "Compartir enlace";
      }, 2200);
    } catch {
      window.prompt("Copia este enlace:", window.location.href);
    }
  });
});
