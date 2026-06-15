export type Lang = "es" | "en";

export const content = {
  es: {
    nav: {
      links: [
        { label: "Inicio", href: "#hero" },
        { label: "Servicios", href: "#servicios" },
        { label: "Proyectos", href: "#proyectos" },
        { label: "Proceso", href: "#proceso" },
      ],
      cta: "Agendar",
    },
    hero: {
      eyebrow: "IA · AUTOMATIZACIÓN · DESARROLLO",
      title: ["Automatizo tu negocio", "con IA que sí", "genera resultados"],
      accentLine: 2,
      subtitle:
        "Soy Victor Sandoval. Diseño y construyo automatizaciones, agentes de IA y software a medida que le quitan trabajo manual a tu equipo y multiplican tus resultados.",
      ctaPrimary: "Agendar una llamada",
      ctaSecondary: "Escríbeme por WhatsApp",
      stats: [
        { value: 8, prefix: "+", suffix: "", label: "años construyendo producto y marketing" },
        { value: 50, prefix: "", suffix: "+", label: "proyectos y automatizaciones" },
        { value: 0, prefix: "", suffix: "", label: "producto propio de IA", text: "varylo.app" },
        { value: 24, prefix: "", suffix: "/7", label: "procesos que trabajan por ti" },
      ],
      ticker: [
        "Agentes de IA",
        "Automatización de procesos",
        "Software a medida",
        "Integraciones",
        "Consultoría",
        "Growth",
      ],
    },
    about: {
      tag: "QUIÉN SOY",
      title: "De la idea al sistema que trabaja solo",
      body: "Emprendedor y fundador, consultor y desarrollador. Llevo años uniendo marketing, producto e inteligencia artificial para resolver problemas reales de negocio. Hoy ayudo a empresas y founders a automatizar procesos, integrar IA y lanzar software que de verdad mueve la aguja —y construyo mis propios productos, como varylo.app.",
      pills: ["Automatización", "Agentes de IA", "Desarrollo a medida", "Estrategia"],
      badge: { title: "varylo.app", sub: "Mi producto de IA" },
    },
    services: {
      tag: "EN QUÉ TE AYUDO",
      title: "Dos formas de trabajar juntos",
      intro:
        "Desde una sesión de estrategia puntual hasta construir e implementar el sistema completo, contigo de principio a fin.",
      cards: [
        {
          icon: "Lightbulb",
          title: "Consultoría & Asesorías",
          desc: "Sesiones 1-a-1 y acompañamiento estratégico para founders y equipos. Definimos dónde la IA y la automatización generan más impacto en tu negocio y trazamos el plan.",
          items: [
            "Diagnóstico de procesos",
            "Roadmap de IA & automatización",
            "Mentoría 1-a-1",
            "Revisión de stack y herramientas",
          ],
        },
        {
          icon: "Cpu",
          title: "Desarrollo & Automatización",
          desc: "Diseño y construyo el sistema: agentes de IA, automatizaciones e integraciones, y software a medida. De la idea a producción, listo para usar.",
          items: [
            "Agentes y asistentes de IA",
            "Automatización de flujos",
            "Apps e integraciones a medida",
            "Implementación end-to-end",
          ],
        },
      ],
    },
    projects: {
      tag: "PROYECTOS",
      title: "Cosas que he construido",
      items: [
        { color: "var(--color-accent)", name: "varylo.app", cat: "Producto propio · IA", desc: "Plataforma de IA que construí de cero. Mi laboratorio para llevar la inteligencia artificial a un producto real y usable." },
        { color: "var(--color-coral)", name: "GoVivo.ai", cat: "SaaS · Marketing", desc: "Sistema operativo de marketing multi-tenant. Arquitectura, automatización e integración de IA para escalar campañas." },
        { color: "var(--color-yellow)", name: "Altotrafico", cat: "Agencia · Growth", desc: "Marketing de performance y growth. Estrategia y ejecución de adquisición para negocios que quieren crecer." },
        { color: "var(--color-surface-dark-2)", name: "Vivo Assistant", cat: "Bot · Automatización", desc: "Asistente de IA interno en Slack con OAuth por usuario para Drive, Calendar y ClickUp. Automatización real de equipo." },
      ],
    },
    process: {
      tag: "CÓMO TRABAJO",
      title: "Un proceso simple y sin humo",
      steps: [
        { num: "01", title: "Diagnóstico", desc: "Entiendo tu negocio y tus procesos. Detectamos dónde la IA y la automatización generan el mayor retorno." },
        { num: "02", title: "Estrategia", desc: "Diseñamos el plan y priorizamos. Defino qué construir, con qué herramientas y en qué orden." },
        { num: "03", title: "Construcción", desc: "Desarrollo e implemento: agentes, automatizaciones e integraciones. Iteramos con feedback real." },
        { num: "04", title: "Resultados", desc: "Lanzamos, medimos y optimizamos. Te queda un sistema funcionando y documentado, no una promesa." },
      ],
    },
    testimonials: {
      tag: "LO QUE DICEN",
      title: "Resultados, no promesas",
      items: [
        { quote: "Victor automatizó procesos que nos quitaban horas cada semana. El equipo ahora se enfoca en lo importante.", name: "Nombre Apellido", role: "Fundador, Empresa" },
        { quote: "Entiende negocio y tecnología por igual. Pasamos de una idea a un sistema funcionando en semanas.", name: "Nombre Apellido", role: "CEO, Startup" },
        { quote: "Profesional, claro y sin humo. La IA dejó de ser una moda y se volvió una herramienta real para nosotros.", name: "Nombre Apellido", role: "Directora de Ops" },
      ],
    },
    contact: {
      tag: "HABLEMOS",
      title: "¿Listo para automatizar tu negocio?",
      subtitle:
        "Agenda una llamada gratuita de 30 minutos. Conversamos tu caso y te digo, sin compromiso, qué se puede automatizar y cómo.",
      ways: [
        { icon: "Calendar", title: "Agenda una llamada", sub: "cal.com/victorsandoval", href: "https://cal.com" },
        { icon: "MessageCircle", title: "WhatsApp directo", sub: "+57 300 000 0000", href: "https://wa.me/573000000000" },
        { icon: "Mail", title: "Escríbeme", sub: "hola@victorsandoval.co", href: "mailto:hola@victorsandoval.co" },
      ],
      form: {
        title: "Cuéntame tu proyecto",
        fields: [
          { label: "Nombre", placeholder: "Tu nombre" },
          { label: "Email", placeholder: "tucorreo@email.com" },
          { label: "¿Qué quieres automatizar?", placeholder: "Cuéntame brevemente...", area: true },
        ],
        submit: "Enviar mensaje",
        sent: "¡Gracias! Te responderé muy pronto.",
      },
    },
    footer: {
      tagline:
        "IA, automatización y desarrollo a medida para negocios que quieren crecer sin sumar trabajo manual.",
      cols: [
        { title: "Navegación", items: ["Inicio", "Servicios", "Proyectos", "Proceso"] },
        { title: "Servicios", items: ["Consultoría", "Desarrollo", "Automatización", "Agentes de IA"] },
        { title: "Contacto", items: ["Agendar llamada", "WhatsApp", "Email", "Formulario"] },
      ],
      rights: "© 2026 Victor Sandoval. Todos los derechos reservados.",
    },
  },
  en: {
    nav: {
      links: [
        { label: "Home", href: "#hero" },
        { label: "Services", href: "#servicios" },
        { label: "Projects", href: "#proyectos" },
        { label: "Process", href: "#proceso" },
      ],
      cta: "Book a call",
    },
    hero: {
      eyebrow: "AI · AUTOMATION · DEVELOPMENT",
      title: ["I automate your business", "with AI that actually", "drives results"],
      accentLine: 2,
      subtitle:
        "I'm Victor Sandoval. I design and build automations, AI agents and custom software that take manual work off your team and multiply your results.",
      ctaPrimary: "Book a call",
      ctaSecondary: "Message me on WhatsApp",
      stats: [
        { value: 8, prefix: "+", suffix: "", label: "years building product and marketing" },
        { value: 50, prefix: "", suffix: "+", label: "projects and automations" },
        { value: 0, prefix: "", suffix: "", label: "my own AI product", text: "varylo.app" },
        { value: 24, prefix: "", suffix: "/7", label: "processes working for you" },
      ],
      ticker: [
        "AI agents",
        "Process automation",
        "Custom software",
        "Integrations",
        "Consulting",
        "Growth",
      ],
    },
    about: {
      tag: "ABOUT ME",
      title: "From idea to a system that runs itself",
      body: "Entrepreneur and founder, consultant and developer. For years I've combined marketing, product and AI to solve real business problems. Today I help companies and founders automate processes, integrate AI and ship software that actually moves the needle —and I build my own products, like varylo.app.",
      pills: ["Automation", "AI agents", "Custom development", "Strategy"],
      badge: { title: "varylo.app", sub: "My AI product" },
    },
    services: {
      tag: "HOW I HELP",
      title: "Two ways to work together",
      intro:
        "From a one-off strategy session to building and shipping the full system, with you from start to finish.",
      cards: [
        {
          icon: "Lightbulb",
          title: "Consulting & Advisory",
          desc: "1-on-1 sessions and strategic guidance for founders and teams. We pinpoint where AI and automation create the most impact and map out the plan.",
          items: ["Process audit", "AI & automation roadmap", "1-on-1 mentorship", "Stack & tooling review"],
        },
        {
          icon: "Cpu",
          title: "Development & Automation",
          desc: "I design and build the system: AI agents, automations and integrations, and custom software. From idea to production, ready to use.",
          items: ["AI agents & assistants", "Workflow automation", "Custom apps & integrations", "End-to-end delivery"],
        },
      ],
    },
    projects: {
      tag: "PROJECTS",
      title: "Things I've built",
      items: [
        { color: "var(--color-accent)", name: "varylo.app", cat: "Own product · AI", desc: "An AI platform I built from scratch. My lab for turning artificial intelligence into a real, usable product." },
        { color: "var(--color-coral)", name: "GoVivo.ai", cat: "SaaS · Marketing", desc: "A multi-tenant marketing operating system. Architecture, automation and AI integration to scale campaigns." },
        { color: "var(--color-yellow)", name: "Altotrafico", cat: "Agency · Growth", desc: "Performance marketing and growth. Acquisition strategy and execution for businesses that want to grow." },
        { color: "var(--color-surface-dark-2)", name: "Vivo Assistant", cat: "Bot · Automation", desc: "Internal Slack AI assistant with per-user OAuth for Drive, Calendar and ClickUp. Real team automation." },
      ],
    },
    process: {
      tag: "HOW I WORK",
      title: "A simple, no-fluff process",
      steps: [
        { num: "01", title: "Discovery", desc: "I learn your business and your processes. We find where AI and automation deliver the biggest return." },
        { num: "02", title: "Strategy", desc: "We design the plan and prioritize. I define what to build, with which tools and in what order." },
        { num: "03", title: "Build", desc: "I develop and ship: agents, automations and integrations. We iterate with real feedback." },
        { num: "04", title: "Results", desc: "We launch, measure and optimize. You're left with a working, documented system — not a promise." },
      ],
    },
    testimonials: {
      tag: "WHAT THEY SAY",
      title: "Results, not promises",
      items: [
        { quote: "Victor automated processes that used to eat hours every week. The team now focuses on what matters.", name: "First Last", role: "Founder, Company" },
        { quote: "He gets business and tech equally. We went from an idea to a working system in weeks.", name: "First Last", role: "CEO, Startup" },
        { quote: "Professional, clear and no fluff. AI stopped being a buzzword and became a real tool for us.", name: "First Last", role: "Head of Ops" },
      ],
    },
    contact: {
      tag: "LET'S TALK",
      title: "Ready to automate your business?",
      subtitle:
        "Book a free 30-minute call. We'll talk through your case and I'll tell you, no strings attached, what can be automated and how.",
      ways: [
        { icon: "Calendar", title: "Book a call", sub: "cal.com/victorsandoval", href: "https://cal.com" },
        { icon: "MessageCircle", title: "WhatsApp", sub: "+57 300 000 0000", href: "https://wa.me/573000000000" },
        { icon: "Mail", title: "Email me", sub: "hola@victorsandoval.co", href: "mailto:hola@victorsandoval.co" },
      ],
      form: {
        title: "Tell me about your project",
        fields: [
          { label: "Name", placeholder: "Your name" },
          { label: "Email", placeholder: "you@email.com" },
          { label: "What do you want to automate?", placeholder: "Tell me briefly...", area: true },
        ],
        submit: "Send message",
        sent: "Thanks! I'll get back to you soon.",
      },
    },
    footer: {
      tagline:
        "AI, automation and custom development for businesses that want to grow without adding manual work.",
      cols: [
        { title: "Navigation", items: ["Home", "Services", "Projects", "Process"] },
        { title: "Services", items: ["Consulting", "Development", "Automation", "AI agents"] },
        { title: "Contact", items: ["Book a call", "WhatsApp", "Email", "Form"] },
      ],
      rights: "© 2026 Victor Sandoval. All rights reserved.",
    },
  },
} as const;

export type Content = (typeof content)["es"];
