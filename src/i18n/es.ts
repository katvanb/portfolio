const es = {

  home: {

    hero: {

      eyebrow: "DISEÑADORA E INGENIERA",

      name: "Katherine Gaspare",

      paragraphs: [

        "Un producto rara vez empieza con el brief, así que sigo el hilo:",

        "Hablo con quienes conocen el negocio, pregunto cómo funciona hoy, dónde se rompe y por qué llegó ahí. Mapeo dependencias, cuestiono supuestos y entro en detalle cuando importa.",

        "No necesito ser dueña de cada decisión. Solo entender lo suficiente para ayudar a tomar las correctas.",

      ],

    },


    work: {

      eyebrow: "TRABAJOS SELECCIONADOS",

      projects: [

        {
          title: "De una idea a una plataforma de credenciales escalable",
          tags: ["estrategia de producto", "diseño de sistemas", "arquitectura", "ux empresarial"],
          link: `${import.meta.env.BASE_URL}es/work/credential-platform/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/mini.jpg`
        },

        {
          title: "De compras asistidas a autoservicio",
          tags: ["descubrimiento de producto", "ux compleja", "autoservicio", "sistemas de negocio"],
          link: `${import.meta.env.BASE_URL}es/work/b2b-commerce/`,
          image: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/mini.jpg`
        }

      ],

      action: "Ver caso de estudio"

    },


    experience: {

      eyebrow: "EXPERIENCIA",

      entries: [

        {
          role: "Diseñadora de Producto",
          company: "Bertoni Solutions GmbH",
          period: "Nov 2021 — Actualidad",
          summary:
            "Diseño end-to-end de productos SaaS, e-commerce y sistemas institucionales. Descubrimiento con stakeholders, requisitos, flujos, documentación y acompañamiento a ingeniería y QA.",
        },

        {
          role: "Diseñadora de Producto freelance",
          company: "Red Activa",
          period: "2022",
          summary:
            "Landing page responsive para una empresa de servicios financieros, diseñada y construida en Webflow junto a un equipo de dos desarrolladores.",
        },

        {
          role: "Diseñadora UX/UI",
          company: "cloutZOO",
          period: "Mar 2020 — Jul 2021",
          summary:
            "Experiencias móviles y web para una red social que conectaba personas con servicios y empleos.",
        },

      ],

    },


    closing: {

      quote: "Tráeme la situación.",

      sub: "Entendamos qué está pasando realmente, averigüemos qué importa y decidamos qué hacer a continuación.",

      workWithMe: "Trabaja conmigo",

      copied: "Email copiado",

    }

  },

  footer: {

    email: "Email",

    linkedin: "LinkedIn",

    resume: "Currículum",

    credit: "Diseñado + programado por Katherine",

    copied: "Copiado",

    cursorEmail: "Copia mi email",
    
    cursorLinkedIn: "¡Nos vemos!",

    cursorResume: "Abre mi CV",

  },

  controls: {

    language: "Cambiar idioma",

    theme: "Cambiar tema",

    accent: "Cambiar color de acento",

    surpriseMe: "Sorpréndeme",

    toggleSidebar: "Mostrar u ocultar barra lateral",

    files: "Archivos del portafolio",

  },

  underConstruction: {
    badge: "Próximamente",
    title: "Esta página está en construcción",
    description: "Estoy trabajando en algo aquí. Vuelve pronto.",
    backLabel: "Ver mi trabajo",
  },
  caseStudy: {
    role: "Rol",
    timeline: "Cronología",
    team: "Equipo",
    focus: "Enfoque",
    readingTimeSuffix: "min de lectura",
    sectionsAriaLabel: "Secciones del caso de estudio",
  },
  components: {
    demoViewer: {
      ariaLabel: 'Demo interactivo',
      tabsLabel: 'Demos disponibles',
      loading: 'La demo cargará mientras haces scroll',
      externalLink: 'Abrir en una nueva pestaña',
    },
  },
  credentialPlatform: {
    hero: {
      tag: "PLATAFORMA DE CREDENCIALES · SECTOR EDUCATIVO Y CORPORATIVO",
      title: "De institución lineal a sistema multi-organización",
      description: [
        "Una plataforma B2B que ayuda a los emisores de credenciales a gestionar y verificar credenciales digitales usando estándares globales como Blockchain, Open Badges y W3C Verifiable Credentials.",
        "La construí desde cero (0 → 1) y diseñé cómo funcionan las organizaciones, los roles, los permisos, las reglas de créditos y los flujos de trabajo, para que las credenciales puedan emitirse a escala sin caos operativo."
      ],
      role: "Product Designer",
      timeline: "2 años · 3 cortes de funcionalidades (2 de producto + 1 técnico) · 4ª iteración en planificación",
      team: "PM (mi jefe directo) · 1 UI/UX Designer · 2 programadores · 1 QA",
      focus: "2 fundadoras (ingenieras de sistemas) con mandato de replicar un competidor del sector",
      ndaText:
        "Los detalles se han generalizado para proteger la confidencialidad del cliente.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "El desafío",
      title: "Emitir credenciales a escala era manual, lento y sin trazabilidad",
      paragraphs: [
        "Una empresa de soluciones tecnológicas para el sector educativo quería construir desde cero una plataforma B2B para que instituciones educativas, corporaciones y entes certificadores pudieran emitir, gestionar y verificar credenciales digitales —títulos, certificados, insignias y microcredenciales— usando estándares internacionales como Blockchain, Open Badges y credenciales verificables de la W3C.",
        "El proyecto era 0 → 1. No había plataforma previa. Las instituciones emitían credenciales de forma manual: datos en hojas de cálculo, diseños en herramientas externas, envío uno a uno por email o impresión física."
      ],
      painsTitle: "DOLORES",
      pains: [
        {
          title: "Emisión manual y lenta",
          text: "Pasar datos a certificados uno a uno, con diseños externos y envío manual.",
          chip: "Datos en hojas de cálculo"
        },
        {
          title: "Sin trazabilidad",
          text: "No se sabía con certeza quién recibió qué, quién lo asignó, cuándo ni en qué estado estaba. La información existía, pero se obtenía preguntando a compañeros o por correo al acreditado.",
          chip: "Diseños en herramientas externas"
        },
        {
          title: "Sin autogestión institucional",
          text: "Las instituciones dependían de procesos manuales para emitir, asignar y hacer seguimiento.",
          chip: "Uno a uno por email o impresión"
        }
      ],
      latentTitle: "LATENTES",
      latent: [
        {
          title: "Fraude",
          text: "No había forma de verificar una credencial salvo llamando a la institución."
        },
        {
          title: "Imposibilidad de escalar",
          text: "A otros tipos de institución, reconocido en versiones futuras."
        }
      ],
      contextTitle: "Contexto de negocio",
      contextLead: "Modelo B2B SaaS (pago por credencial).",
      context: [
        "Escala: 120 clientes institucionales en Colombia y Europa.",
        "Volumen: ~100 asignaciones activas por cliente.",
        "Modelo: Precio basado en cuenta con itinerarios de certificación personalizados."
      ],
      pivotLabel: "RETO DE DISEÑO",
      pivotTitle: "Crear una plataforma de certificados.",
      pivot:
        "Diseñar las organizaciones, los roles, los permisos y los planes para poder emitir credenciales a escala sin que la operación colapse.",
      mandateLabel: "Mandato inicial de los stakeholders",
      mandateTitle: "Replicar el modelo de un competidor del sector.",
      mandate:
        "Mi trabajo: convertir esa ambición en un sistema propio, escalable y alineado a estándares."
    },

    vision: {
      eyebrow: "Decisión clave 1",
      title: "De Institución Lineal a Sistema Multi-Organización",
      paragraphs: [
        "Al principio era una institución lineal, luego, el modelo mutó a organización + multi-organización."
      ],
      comparison: {
        positiveLabel: "Multi-organización",
        positive: [
          "Jerarquía anidada (Plataforma > Institución > Sub-organización).",
          "Control administrativo granular en cada nivel.",
          { lead: "Por qué:", text: "Escaló manteniendo un modelo mental sencillo para el usuario." }
        ],
        negativeLabel: "Modelo lineal",
        negative: [
          "Un único administrador lo gestiona todo.",
          "Jerarquía rígida y plana.",
          { lead: "Por qué falló:", text: "Imposible escalar a más de 120 organizaciones." }
        ]
      },
      beforeTitle: "Institución lineal",
      beforeRoles: [
        "Responsable de plataforma",
        "Administrador principal",
        "Administrador secundario",
        "Operador",
        "Acreditado"
      ],
      afterTitle: "Organización simple",
      afterRoles: [
        "Administrador principal",
        "Administrador secundario",
        "Acreditado"
      ],
      multiTitle: "Multi-organización",
      multiIntro:
        "Cuando una organización principal necesita gestionar una red de entidades con sus propios administradores y acreditaciones:",
      orgAdmin:
        "Administrador de organización — crea y gestiona sub-organizaciones, solicita planes y redistribuye créditos",
      subLabel: "Sub-organización",
      subRoles: [
        "Administrador principal",
        "Administrador secundario",
        "Acreditado"
      ],
      decisionTitle: "La decisión estratégica",
      decisionText:
        "Todos los roles y jerarquías los propuse yo, basándome en el benchmark del competidor y en lo que los stakeholders expresaban como necesidad (\"quiero poder ver esto\", \"esta persona necesita saber tal cosa\"). No recibí un modelo de roles; lo diseñé.",
      futureTitle: "Visión a futuro",
      future: [
        "Portal de búsqueda de acreditados",
        "Ampliación de marca blanca",
        "Adaptación a otros países"
      ],
      screenshot: {
        id: "",
        label: "",
        note: "Diagrama del modelo de roles mostrando la institución lineal frente a la estructura multi-organización.",
        src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/role%20model.png`,
      }
    },

    sharedCatalog: {
      eyebrow: "Decisión clave 2",
      title: "Credenciales Compartidas, Asignaciones Específicas",
      question:
        "Al diseñar multi-organización, ¿cada sub-organización tiene sus propias credenciales o comparten el catálogo?",
      positiveLabel: "Modelo compartido",
      positive: [
        "Las credenciales son globales; las asignaciones pertenecen a la sub-organización.",
        {
          lead: "Por qué:",
          text: "Permitió reutilizar plantillas a nivel institucional manteniendo una propiedad clara de los datos."
        }
      ],
      negativeLabel: "Modelo aislado",
      negative: [
        "Cada sub-organización gestiona sus propias credenciales.",
        "Duplicación de trabajo y datos."
      ],
      screenshots: [
        {
          id: "",
          label: "Lista de credenciales",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20credentials.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20credentials.jpg`,
        },
        {
          id: "",
          label: "Lista de asignaciones",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/List%20of%20assignments.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/List%20of%20assignments.jpg`,
        },
        {
          id: "",
          label: "Asignación por lote - estado vacío",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Asignación por lote - documento cargado",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Batch%20assign%20-%20uploaded%20document.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Batch%20assign%20-%20uploaded%20document.jpg`,
        },
        {
          id: "",
          label: "Asignar a lote existente - estado vacío",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20empty%20state.jpg`,
        },
        {
          id: "",
          label: "Asignar a lote existente - verificación",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assign%20to%20existing%20batch%20-%20verification.jpg`,
          fullSrc: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/2x/Assign%20to%20existing%20batch%20-%20verification.jpg`,
        }
      ]
    },

    creditDistribution: {
      eyebrow: "Decisión clave 3",
      title: "Créditos Distribuidos vs. Consumo en Tiempo Real",
      question:
        "¿Cómo se deben gestionar los créditos entre la organización principal y sus sub-organizaciones?",
      positiveLabel: "Créditos distribuidos",
      positive: [
        'El administrador de plataforma asigna un "presupuesto" de créditos a las sub-organizaciones.',
        {
          lead: "Por qué:",
          text: "Presenté ambas opciones; las dos partes acordaron que la distribución era el mejor modelo mental."
        }
      ],
      negativeLabel: "Consumo en tiempo real",
      negative: [
        "Deducir créditos al instante confundía a los administradores.",
        "Difícil de seguir la asignación de presupuesto entre sub-organizaciones."
      ]
    },

    systems: {
      eyebrow: "Pensamiento sistémico",
      title: "Roles, Permisos, Visibilidad y Auditoría",
      matrixTitle: "Matriz de visibilidad de historial por rol",
      matrixColumns: ["Rol", "Ve la actividad", "Asigna credenciales", "Edita el historial"],
      matrixRows: [
        ["Admin de plataforma", "Todas las orgs", "Sí", "No"],
        ["Admin de organización", "Solo su org", "Solo su org", "No"],
        ["Acreditado", "Su propio historial", "No", "No"]
      ],
      matrixCaption:
        "Diseñé un modelo RBAC estricto (control de acceso basado en roles) donde la visibilidad se restringe de arriba hacia abajo.",
      uxDecision: {
        label: "Decisión de UX: modal de historial vs. filtros",
        items: [
          {
            label: "El trade-off:",
            text: "Necesitábamos mostrar el historial de toda la plataforma, pero los usuarios avanzados querían filtrar cientos de entradas."
          },
          {
            label: "La solución:",
            text: "Elegimos reutilizar el modal de historial existente en lugar de construir una vista compleja con filtros."
          },
          {
            label: "Por qué:",
            text: "Priorizaba la visibilidad para el usuario medio, evitaba duplicar componentes y mantenía una UX consistente sin añadir deuda técnica innecesaria."
          }
        ]
      },
      stateParagraph:
        "Diseñé una máquina de estados que registra el ciclo de vida de la credencial, de Pendiente a Aceptada, con 5 estados intermedios para garantizar la trazabilidad.",
      docsTitle: "Documentación como especificación de implementación",
      docs: [
        {
          title: "Diagramas de flujo",
          text: "Para mostrar flujos paralelos y cómo las acciones de un rol afectan a otro."
        },
        {
          title: "Tablas de visibilidad",
          text: "De historial y eventos, desglosadas por rol."
        },
        {
          title: "Casos de uso",
          text: "Con registro de todos los eventos y permisos involucrados."
        }
      ],
      screenshots: [
        {
          id: "",
          label: "Ciclo de vida de la asignación",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/Assignment%20life%20cycle.jpg`,
        },
        {
          id: "",
          label: "Reglas del sistema",
          src: `${import.meta.env.BASE_URL}images/case-studies/credential-platform/System%20rules.jpg`,
        }
      ]
    },

    leadership: {
      eyebrow: "liderazgo",
      title: "Gestionar Stakeholders Resistentes y Alinear con Evidencia",
      paragraph:
        "Los stakeholders eran dos fundadores, ingenieros de sistemas, con el mandato de replicar a un competidor. No tenían reglas de negocio definidas: enviaban videos del competidor diciendo «así debería funcionar».",
      quote:
        "Tenía que determinar qué se podía ajustar, qué no, y proponer el modelo.",
      resistanceTitle: "Resistencia",
      resistance: [
        {
          title: "Constante",
          text: "Cuestionaban decisiones sin contexto técnico."
        },
        {
          title: "Difícil de explicar",
          text: "Cómo ciertas acciones de un rol afectaban a los roles por debajo, o cómo manejar casos fuera del happy path."
        },
        {
          title: "Fricción en los peores momentos",
          text: "Mi jefe manejaba la mayor parte, pero cuando estaba de vacaciones yo asumía."
        }
      ],
      managedTitle: "Cómo lo gestioné",
      managed: [
        {
          title: "Diagramas de flujo",
          text: "Para que entendieran flujos paralelos y afectación entre roles."
        },
        {
          title: "Casos de uso",
          text: "Con registro de eventos y permisos."
        },
        {
          title: "Tablas de visibilidad",
          text: "De historial y eventos, desglosadas por rol."
        },
        {
          title: "Alineación por evidencia",
          text: "En la decisión de créditos presenté las dos opciones y ambas partes acordaron la distribución."
        }
      ],
      validationTitle: "Proceso de validación",
      validation:
        "Cerca del 90% de las revisiones ocurrieron en reunión, y luego las reenviaba por correo para tener constancia —porque cuando algo no salía como esperaban, la respuesta era que no se había explicado bien.",
      debtTitle: "Deuda técnica",
      debt:
        "En un periodo en que no estuve, se añadieron funcionalidades sin visión sistémica. Eso generó deuda de producto que afecta la escalabilidad. Lo detecté al reincorporarme y lo documenté como deuda técnica. No se remedió del todo en su momento, pero quedó visible en la lista de mejoras.",
      closing:
        "Gestionar este contexto no consistía en hablar más fuerte. Consistía en hacer el sistema lo bastante legible para que las decisiones se pudieran revisar con evidencia y no con preferencia."
    },

    tradeoffs: {
      eyebrow: "trade-offs",
      title: "Lo que sacrificamos",
      intro:
        "Cada decisión de este caso tuvo un costo. Estas son las que aceptamos a conciencia.",
      columns: ["Dimensión", "Prioridad", "Costo"],
      rows: [
        [
          "Flexibilidad de roles",
          "Por encima de escalabilidad",
          "Complejidad en permisos y visibilidad"
        ],
        [
          "Rigurosidad de auditoría",
          "Por encima de escalabilidad",
          "Maraña de interacciones entre roles"
        ],
        [
          "Velocidad de entrega",
          "Por encima de escalabilidad",
          "Deuda de producto"
        ],
        [
          "Falta de visión completa",
          "Los stakeholders iteraban sobre la marcha",
          "Dificultad para planificar la arquitectura"
        ],
        [
          "Notificaciones en tiempo real",
          "Descartadas",
          "Solo notificaciones batch y recordatorios"
        ]
      ]
    },

    impact: {
      eyebrow: "Impacto",
      title: "Lo que sabemos (sin métricas formales)",
      limitationTitle: "Limitación",
      limitation:
        "La empresa nunca definió métricas formales.\nLa medición se basó en la satisfacción de los stakeholders\n\nLo solicitado frente a lo entregado— no en el comportamiento del usuario final.",
      columns: ["Área", "Antes", "Después", "Evidencia"],
      rows: [
        [
          "Emisión de credenciales",
          "Manual, una a una",
          "Asignación individual o por lote",
          "Funcionalidad desplegada"
        ],
        [
          "Trazabilidad",
          "Preguntando a compañeros o por correo",
          "Historial de actividad por rol, con eventos, hora y fecha",
          "Funcionalidad desplegada"
        ],
        [
          "Autogestión institucional",
          "Dependencia de procesos manuales",
          "Organizaciones y sub-organizaciones gestionan sus propias asignaciones y créditos",
          "Funcionalidad desplegada"
        ],
        [
          "Verificación",
          "Llamando a la institución",
          "Verificación por blockchain y estándares W3C",
          "Funcionalidad desplegada"
        ],
        [
          "Escalabilidad",
          "Institución lineal",
          "Multi-organización con roles y permisos",
          "Funcionalidad desplegada"
        ],
        [
          "Deuda de producto",
          "—",
          "Funcionalidades añadidas sin visión sistémica",
          "Documentada, pendiente de remediar"
        ]
      ]
    },

    reflections: {
      eyebrow: "contribución",
      title: "Como Diseñador",
      contribution: [
        "Definir roles, jerarquías y permisos desde cero: no venían del brief.",
        "Diseñar el modelo multi-organización con credenciales compartidas y asignaciones específicas.",
        "Definir la lógica de planes, créditos y distribución entre sub-organizaciones.",
        "Documentar el sistema con diagramas, tablas y casos de uso que sirvieron como contrato de implementación.",
        "Sostener decisiones de producto con evidencia en un contexto de alta fricción con los stakeholders.",
        "Detectar y documentar la deuda de producto generada por funcionalidades añadidas sin visión sistémica."
      ]
    },

    demoViewer: {
      title: "Velo en acción",
      tabs: {
        realTimeConsumption: {
          label: "Consumo en tiempo real",
          description: "Mirá cómo se consumen los créditos en tiempo real entre sub-organizaciones."
        },
        subOrganizations: {
          label: "Sub-organizaciones",
          description: "Gestioná los créditos de sub-organizaciones."
        }
      }
    },
  },
  b2bCommerce: {
    hero: {
      tag: "B2B COMMERCE · DISTRIBUCIÓN DE SUMINISTROS PARA LABORATORIOS",
      title: "De la venta asistida al autoservicio",
      description: [
        "Un distribuidor líder de materiales, reactivos y equipos de laboratorio en España y Portugal dependía de un proceso completamente manual. Su ERP era interno: lo usaban los empleados para comprar y gestionar el inventario, pero los clientes nunca lo utilizaban.",
        "Transformé esa operación manual y fragmentada en una plataforma de autoservicio fiable y escalable, manteniendo una experiencia familiar, minimizando la curva de aprendizaje y sin obligar a los clientes a cambiar su forma de trabajar."
      ],
      role: "Product Designer (liderando 1 UI/UX Designer y supervisando a 3 programadores)",
      timeline: "2 años · 3 versiones desplegadas · 4ª en planificación",
      team: "PM (mi jefe directo) · PO del cliente · Equipo técnico · Marketing · Ventas · Operaciones",
      focus: "Benchmark constante: Fisher Scientific, la competencia principal",
      ndaText:
        "Los detalles se han generalizado para proteger la confidencialidad del cliente.",
      heroImage: `${import.meta.env.BASE_URL}images/case-studies/b2b-commerce/2x/Hero.jpg`
    },

    challenge: {
      eyebrow: "El Desafío",
      title: "Un modelo de negocio 100% manual",
      paragraphs: [
        "Un distribuidor líder de material, reactivos y equipamiento para laboratorios en el País Vasco operaba con un proceso completamente manual: pedidos por teléfono y email, catálogos en PDF, cotizaciones por correo y gestión de incidencias sin plataforma. Su ERP era interno; el cliente final nunca lo tocaba.",
        "El problema número uno era el costo operativo: cada pedido, queja, devolución o cotización requería intervención humana. No existía autoservicio.",
        "La presión estratégica: el CEO quería replicar Fisher Scientific, su competencia principal. Eso definió una restricción constante: cada decisión de producto se comparaba con ese benchmark."
      ],
      objectivesTitle: "Objetivos de negocio",
      objectiveGroups: [
        {
          version: "V1",
          items: [
            "Que el cliente viera precios, descripciones y especificaciones en tiempo real.",
            "Que pudiera hacer pedidos sin asistencia.",
            "Que entendiera familias de productos, variantes y condiciones.",
            "Que supiera cuándo pedir cotización."
          ]
        },
        {
          version: "V2",
          items: [
            "Mejorar la búsqueda de productos.",
            "Permitir generar cotizaciones.",
            "Visualizar el historial de compras propio y el de sus contactos.",
            "Mostrar promociones y aplicarlas.",
            "Saber tiempos de entrega y estados de pedido."
          ]
        },
        {
          version: "V3",
          items: [
            "Mejorar el soporte técnico y enrutar cada solicitud al departamento correcto."
          ]
        }
      ],
      risksTitle: "Riesgos identificados",
      risks: [
        {
          title: "Curva de adopción",
          text: "Los clientes estaban acostumbrados al proceso manual."
        },
        {
          title: "Información incompleta de productos",
          text: "Información incompleta provoca compras erróneas y devoluciones."
        },
        {
          title: "Dificultad de búsqueda",
          text: "Dificultad para encontrar productos o similares."
        }
      ],
      pivot:
        "Convertir un proceso de pedidos B2B manual en un sistema de autoservicio adoptado que funcione con una complejidad operativa real."
    },

    vision: {
      title: "De Digitalizar un Catálogo a Construir un Sistema de Comercio",
      paragraphs: [
        "Mi primera decisión fue definir la visión del producto. No podíamos replicar el catálogo PDF ni copiar a Fisher Scientific sin entender primero nuestro propio negocio."
      ],
      discoveryTitle: "Descubrimiento",
      discoveryStats: [
        { value: "28", label: "reuniones en un mes" },
        { value: "6", label: "departamentos involucrados" },
        { value: "1", label: "conjunto de criterios unificado" }
      ],
      insightLabel: "El insight clave",
      insight:
        "El negocio no vendía productos; vendía acceso a productos con reglas de precio y condiciones específicas por cliente. La complejidad no estaba en el catálogo, sino en las reglas de negocio.",
      decisionLabel: "La decisión estratégica",
      decision:
        "En lugar de construir un e-commerce tradicional, diseñamos un Sistema de Comercio con un modelo de producto unificado. El usuario puede buscar un producto, comprarlo si el sistema lo permite, o cotizarlo si no.",
      flowTitle: "Flujo abierto",
      flow: [
        { step: "Buscar", text: "Encontrar un producto por nombre, SKU, marca o categoría." },
        { step: "Comprar o cotizar", text: "El sistema decide qué vía está disponible para este cliente y este producto." },
        { step: "Historial", text: "Cada cotización y cada pedido acumulan actividad en el registro del cliente." },
        { step: "Recomprar", text: "Un pedido completo se puede volver a pedir, o marcarse como favorito." }
      ],
      futureTitle: "Visión a futuro",
      future:
        "Que el sistema soportara autogestión de permisos para contactos que supervisan a otros contactos."
    },

    systems: {
      eyebrows: [
        "KEY DECISION 1",
        "KEY DECISION 2",
        "KEY DECISION 3",
        "KEY DECISION 4"
      ],
      indexLabels: [
        "Decisión clave 1",
        "Decisión clave 2",
        "Decisión clave 3",
        "Decisión clave 4"
      ],
      model: {
        title: "Modelo Cliente / Contacto",
        text:
          "Descubrimos que un cliente se comporta como una organización con varios miembros que comparten beneficios. Cada cliente tiene un código; los contactos (empleados) compran con ese código y heredan sus descuentos. El cliente ve toda la actividad de sus contactos.",
        chain: ["ORGANIZACIÓN", "CONTACTOS", "ACTIVIDAD"],
        tableTitle: "Qué permitió",
        rows: [
          "Historial de compras por contacto y consolidado.",
          "Base para permisos futuros.",
          "Checkout con datos precargados, porque más del 85% de quienes crean órdenes son empleados, no dueños."
        ]
      },
      pdp: {
        title: "Página de Detalle de Producto",
        images: [
          "PDP 1 — Predeterminado",
          "PDP 2 — Información",
          "PDP 3 — Variantes",
          "PDP 4 — Productos de familia"
        ],
        branchesTitle: "Ramas",
        branches: [
          "Las variantes dependen del producto, no del cliente.",
          "Lo que afecta al cliente es si tiene un descuento predeterminado sobre ese producto.",
          "Y si puede solicitar cotización del pedido completo para obtener mejor precio."
        ],
        affectsTitle: "Cómo lo gestioné",
        affects: [
          {
            label: "Descuento predeterminado",
            text: "Si el cliente ya tiene un descuento automático sobre ese producto."
          },
          {
            label: "Cotización del pedido completo",
            text: "Si el cliente puede solicitar cotización del pedido completo para obtener un mejor precio."
          }
        ]
      },
      orders: {
        title: "Complejidad operativa: Notas de Entrega",
        stat: {
          value: "65%",
          label: "de los pedidos se dividieron en varias notas de entrega aunque pertenecían a un solo pedido."
        },
        chain: ["ORDEN", "NOTA DE ENTREGA", "LÍNEA"]
      },
    },

    execution: {
      eyebrow: "LIDERAZGO",
      title: "Alinear a la organización",
      mainIdeaLabel: "IDEA PRINCIPAL",
      mainIdea:
        "El éxito dependía de dos condiciones simultáneas: que fuera técnicamente posible construirlo y que los departamentos lo adoptaran. Si una fallaba, el producto no servía.",
      resistanceTitle: "Gestión de la resistencia",
      resistanceColumns: ["GRUPO", "¿POR QUÉ LA RESISTENCIA?", "CÓMO SE GESTIONÓ", "RESULTADO / ESTADO"],
      resistanceRows: [
        ["Ventas", "Los procesos no podían realizarse al 100% en la plataforma.", "Mapear qué partes del proceso sí se podían integrar y cuáles no, y proponer un modelo híbrido.", "Aceptado: la plataforma no reemplaza todo el proceso; se diseña para convivir con lo que ya existe."],
        ["Marketing", "Querían métricas específicas de Google Analytics.", "Implementar primero las más relevantes y explicar cuáles eran prioritarias.", "Queda pendiente; se reconoce como una deuda futura."],
        ["CEO", "Quería copiar a Fisher Scientific.", "Usar el benchmark como referencia, no como copia; encontrar el punto medio entre Marketing, Ingeniería y CEO.", "Se evita una copia literal y se negocia una solución viable."]
      ],
      takeaway: "Se trata de entender qué representa cada grupo y traducir el proyecto a su lenguaje.",
      closing: "Convertí las restricciones técnicas y la resistencia departamental en un sistema adoptado al decidir qué se podía ajustar, qué no, y proponer el modelo."
    },

    impact: {
      eyebrow: "IMPACTO",
      title: "Lo que sabemos (sin métricas formales)",
      columns: ["Área", "Impacto"],
      rows: [
        [
          "Proceso comercial",
          "Pasó de teléfono, email y PDF a una plataforma de autoservicio para pedidos y cotizaciones."
        ],
        [
          "Modelo de cliente",
          "El proyecto modeló al cliente como una organización con múltiples contactos, no como una transacción individual aislada. Esto permitió descuentos heredados, actividad compartida y checkout pre-rellenado."
        ],
        [
          "Calidad del pedido",
          "Priorizó pedidos válidos a la primera, aceptando el coste de no ofrecer compra en un clic."
        ],
        [
          "Operaciones reales",
          "El detalle del pedido se diseñó como una jerarquía: pedido → albarán → línea, porque el 65% de los pedidos se dividía en varios albaranes."
        ],
        [
          "Descubrimiento de productos",
          "La búsqueda se convirtió en una herramienta de trabajo para compradores profesionales: nombre, SKU, marca, categoría y sugerencias de productos similares."
        ],
        [
          "Adopción organizacional",
          "El proyecto no se impuso; se negoció. Ventas aceptó un modelo híbrido; Marketing priorizó las métricas; el CEO usó Fisher Scientific como referencia, no como copia."
        ],
        [
          "Viabilidad técnica",
          "El diseño se hizo dentro de restricciones reales: límites de almacenamiento, inventario actualizado cada dos semanas mediante Excel e imágenes de producto desconectadas de los productos."
        ]
      ],
      quote:
        "El sistema se volvió viable y capaz de gestionar la complejidad real. Al final, se reestructuró la arquitectura del modelo digital de la empresa."
    },

    tradeoffs: {
      eyebrow: "TRADE-OFFS",
      title: "Lo que sacrificamos",
      intro: "Cada decisión de este caso tuvo un coste. Estos son los que aceptamos de forma consciente.",
      columns: ["DECISIÓN CLAVE", "TRADE-OFF", "BENEFICIO"],
      rows: [
        ["Modelo cliente / contacto", "Modelar al cliente como una organización con múltiples contactos que heredan descuentos y comparten actividad, en lugar de tratar cada compra como una transacción individual aislada.", "Historial de compras por contacto e historial consolidado, una base para permisos futuros y checkout pre-rellenado — especialmente importante porque la mayoría de quienes crean pedidos son empleados, no propietarios."],
        ["Página de detalle de producto", "Sin compra en un clic. El diseño renunció al checkout de mínima fricción para compradores que ya saben lo que quieren.", "Pedidos válidos a la primera. Las reglas de negocio contradictorias — descuento automático frente a cotización manual — tuvieron que reconciliarse, reduciendo errores y devoluciones."],
        ["Complejidad operativa", "La UI de detalle de pedido no puede ser una lista plana. Acepta una jerarquía visual más compleja: pedido → albarán → línea.", "Reflejar la realidad operativa: el 65% de los pedidos se dividen en varios albaranes sin perder la vista global del pedido."],
        ["Herramienta de búsqueda", "La búsqueda no se diseñó como un simple cuadro de búsqueda, sino como una herramienta de descubrimiento para compradores profesionales.", "Búsqueda por nombre, SKU, marca y categoría, más sugerencias de productos similares requeridas por Marketing."]
      ]
    },

    futureVision: {
      eyebrow: "VISIÓN FUTURA",
      title: "Visión estratégica de producto",
      items: [
        { title: "Modelo de negocio", text: "Una rearquitectura del modelo digital de negocio de la empresa, no solo un rediseño UI/UX — bajo fuertes restricciones técnicas y una cultura organizacional resistente al cambio." },
        { title: "Sistema de permisos", text: "Un sistema que admita permisos autogestionados para contactos que supervisan a otros contactos." },
        { title: "Evolución del sistema", text: "Un sistema que soporta el presente y habilita el futuro: permisos, aprobaciones y analítica." }
      ],
      roadmapTitle: "Hoja de ruta a 12 meses",
      roadmap: [
        { title: "Instrumentar analítica de producto", text: "La empresa nunca había definido métricas formales; la medición se basaba en la satisfacción de los stakeholders." },
        { title: "Gestión avanzada de permisos para contactos", text: "Evolución natural del modelo organización/contacto ya diseñado." },
        { title: "Flujos de devoluciones e incidencias", text: "En V1 las incidencias no tenían plataforma; ahora los tickets están centralizados, pero el flujo completo de devoluciones sigue abierto." },
        { title: "Cotizaciones con flujos de aprobación automáticos", text: "Flujos de aprobación automáticos abiertos desde la visión inicial." },
        { title: "Historial de actividad en una cotización", text: "Quedó abierto." }
      ]
    },

    contribution: {
      eyebrow: "CONTRIBUCIÓN",
      title: "Como diseñador",
      items: [
        "Lideré el diseño de una plataforma B2B de autoservicio que reemplazó un proceso manual de pedidos y cotizaciones por teléfono, email y PDF.",
        "Modelé a los clientes como organizaciones con múltiples contactos, permitiendo descuentos heredados, actividad compartida y checkout pre-rellenado.",
        "Diseñé la página de detalle de producto en torno a pedidos válidos, aceptando el trade-off de no tener compra en un clic para reconciliar descuentos automáticos frente a cotizaciones manuales.",
        "Diseñé para la complejidad operativa: jerarquía de detalle de pedido (pedido → albarán → línea) para que los albaranes divididos no rompieran la experiencia.",
        "Diseñé la búsqueda como una herramienta de trabajo, no como un simple cuadro de búsqueda: nombre, SKU, marca, categoría y sugerencias de productos similares.",
        "Alineé tres grupos resistentes con respuestas distintas: Ventas (modelo híbrido que mapeaba qué se podía y qué no integrar), Marketing (métricas relevantes de Google Analytics priorizadas) y CEO (usar Fisher Scientific como referencia, no como copia).",
        "Validé dentro de las restricciones: talleres con departamentos, revisiones de diseño con stakeholders, prototipos de respuesta del sistema y A/B testing con empleados de la empresa (no se permitió testear con usuarios reales).",
        "Supervisé a 3 desarrolladores e hice QA junto con la persona de QA para asegurar que lo entregado coincidiera con los casos de uso, diseños y reglas de negocio.",
        "Recogí feedback post-lanzamiento tras cada despliegue para iterar con uso real.",
        "Dejé una hoja de ruta clara para trabajo futuro: analítica de producto, permisos avanzados de contactos, flujos de devoluciones/incidencias y aprobaciones automáticas de cotizaciones."
      ]
    },

    demoViewer: {
      title: "Barra de búsqueda como herramienta de trabajo",
      single: {
        label: "Prototipo de búsqueda",
        description: "Intenta combinando una consulta con filtros, SKU, marca o categoría."
      }
    },
  },

};


export default es;
