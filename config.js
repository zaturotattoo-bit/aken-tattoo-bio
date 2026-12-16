const STUDIO_CONFIG = {
  // Identidad del estudio
  studioTitleMain: "AKEN",
  studioTitleSub: "TATTOO - STUDIO",
  statusBadge: "AGENDA ABIERTA",
  locationTag: "", // Déjalo vacío para ocultarlo o escribe tu ciudad si luego quieres mostrarla
  footerText: "© AKEN TATTOO STUDIO",

  // Arte superior (logo + brochazo grafiti)
  heroImagePath: "./assets/hero-aken.jpg",

  // Botón principal: App Ink Point
  // Nota: asegúrate de que el archivo en Google Drive tenga permiso "Cualquier persona con el enlace"
  appDownload: {
    label: "DESCARGAR APP INK POINT",
    sublabel: "Acumula puntos, rangos y recompensas",
    hint: "Android • Si no descarga en Instagram, ábrelo en Chrome",
    iconPath: "./assets/ink-point-icon.png",
    // Enlace de descarga directa de Google Drive
    // (Enlace original de vista previa: https://drive.google.com/file/d/1XC2Sg5wFJPyru7PNO71M9aoHuKlYyzyi/view?usp=drive_link)
    url: "https://drive.google.com/uc?export=download&id=1XC2Sg5wFJPyru7PNO71M9aoHuKlYyzyi"
  },

  // Botones de WhatsApp de los tatuadores
  // Formato internacional sin '+' ni espacios (Venezuela: 58 + número sin el 0 inicial)
  artists: [
    {
      name: "Jesús",
      roleTag: "TATUADOR • WHATSAPP",
      sublabel: "Cotizar por WhatsApp • Agendar Pieza",
      phone: "584141201691",
      message:
        "Hola Jesús, vengo del link de AKEN Tattoo. Me gustaría cotizar un tatuaje:\n• Idea / referencia:\n• Zona del cuerpo:\n• Tamaño aprox. (cm):"
    },
    {
      name: "Arturo",
      roleTag: "TATUADOR • WHATSAPP",
      sublabel: "Cotizar por WhatsApp • Agendar Pieza",
      phone: "584123762611",
      message:
        "Hola Arturo, vengo del link de AKEN Tattoo. Me gustaría cotizar un tatuaje:\n• Idea / referencia:\n• Zona del cuerpo:\n• Tamaño aprox. (cm):"
    }
  ]
};
