const STUDIO_CONFIG = {
  // Identidad del estudio
  studioTitleMain: "AKEN",
  studioTitleSub: "TATTOO - STUDIO",
  statusBadge: "AGENDA ABIERTA",
  locationTag: "", // Déjalo vacío para ocultarlo o escribe tu ciudad si luego quieres mostrarla
  footerText: "© AKEN TATTOO STUDIO",

  // Arte superior (logo + brochazo grafiti)
  heroImagePath: "./assets/hero-aken.jpg",

  // Pase principal: App Ink Point (descarga directa desde GitHub Releases)
  appDownload: {
    badge: "APP OFICIAL · ANDROID",
    version: "v1.0.5",
    label: "DESCARGAR APP INK POINT",
    sublabel: "Puntos · Rangos · Recompensas",
    hint: "¿En Instagram? Abre en Chrome para instalar el APK",
    iconPath: "./assets/ink-point-icon.png",
    url: "https://github.com/zaturotattoo-bit/aken-tattoo-bio/releases/download/1.0.5/ink_point_1.0.5.1.apk"
  },

  // Sección de tatuadores
  artistsSectionLabel: "COTIZA TU TATUAJE",
  whatsappButtonLabel: "Cotizar por WhatsApp",
  instagramButtonLabel: "Portafolio IG",

  // Opciones del Cotizador Rápido interactivo
  quoteBuilder: {
    triggerLabel: "Armar cotización rápida",
    triggerSublabel: "Elige zona y tamaño en 10 seg",
    zones: ["Brazo", "Antebrazo", "Espalda", "Pecho", "Pierna", "Otra zona"],
    sizes: ["Pequeño (5–10 cm)", "Mediano (10–20 cm)", "Grande (+20 cm)"]
  },

  // Tarjetas de los tatuadores (WhatsApp + Instagram)
  // Formato internacional sin '+' ni espacios (Venezuela: 58 + número sin el 0 inicial)
  artists: [
    {
      name: "Jesús",
      roleTag: "TATUADOR",
      phone: "584141201691",
      message:
        "Hola Jesús, vengo del link de AKEN Tattoo. Me gustaría cotizar un tatuaje:\n• Idea / referencia:\n• Zona del cuerpo:\n• Tamaño aprox. (cm):",
      instagramHandle: "@jesusmre99",
      instagramUrl: "https://www.instagram.com/jesusmre99/"
    },
    {
      name: "Arturo",
      roleTag: "TATUADOR",
      phone: "584123762611",
      message:
        "Hola Arturo, vengo del link de AKEN Tattoo. Me gustaría cotizar un tatuaje:\n• Idea / referencia:\n• Zona del cuerpo:\n• Tamaño aprox. (cm):",
      instagramHandle: "@aken_tattoo",
      instagramUrl: "https://www.instagram.com/aken_tattoo/"
    }
  ]
};
