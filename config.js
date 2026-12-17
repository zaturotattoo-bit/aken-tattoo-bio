const STUDIO_CONFIG = {
  // Identidad del estudio
  studioTitleMain: "AKEN",
  studioTitleSub: "TATTOO - STUDIO",
  statusBadge: "AGENDA ABIERTA",
  locationTag: "", // Déjalo vacío para ocultarlo o escribe tu ciudad si luego quieres mostrarla
  footerText: "© AKEN TATTOO STUDIO",

  // Arte superior (logo + brochazo grafiti)
  heroImagePath: "./assets/hero-aken.jpg",

  // Botón principal: App Ink Point (descarga directa desde GitHub Releases)
  appDownload: {
    label: "DESCARGAR APP INK POINT",
    sublabel: "Acumula puntos, rangos y recompensas",
    hint: "Android • Si no descarga en Instagram, ábrelo en Chrome",
    iconPath: "./assets/ink-point-icon.png",
    url: "https://github.com/zaturotattoo-bit/aken-tattoo-bio/releases/download/v1.0.4/ink_point_1.0.4.apk"
  },

  // Sección de tatuadores
  artistsSectionLabel: "ARTISTAS • COTIZA O VE PORTAFOLIO",
  whatsappButtonLabel: "Cotizar por WhatsApp",
  instagramButtonLabel: "Portafolio IG",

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
