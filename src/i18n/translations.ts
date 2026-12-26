export type Lang = "es" | "en";

type Experience = {
  company: string;
  role: string;
  date: string;
  type: "work" | "education";
  location?: string;
  highlights?: { value: string; label: string }[];
  achievements: string[];
  tech?: string[];
};

type ProjectText = { title: string; desc: string };

export type Translation = {
  nav: { about: string; experience: string; skills: string; projects: string; contact: string; switchTo: string };
  hero: {
    available: string;
    role: string;
    summary: string;
    techs: string[];
    exploreProjects: string;
    talkToMe: string;
    downloadCv: string;
    cvFile: string;
    cvDownloadName: string;
  };
  about: {
    titleA: string;
    titleB: string;
    p1: [string, string, string];
    p2: [string, string, string, string, string];
    p3: string;
    p4: string;
    locationLabel: string;
    locationValue: string;
    languagesLabel: string;
    languagesValue: string;
    cards: { title: string; desc: string }[];
  };
  experience: { titleA: string; titleB: string; items: Experience[] };
  skills: {
    titleA: string;
    titleB: string;
    subtitle: string;
    categories: { title: string; skills: string[]; color: string }[];
  };
  projects: { titleA: string; titleB: string; code: string; demo: string; private: string; items: ProjectText[] };
  footer: {
    role: string;
    location: string;
    languages: string;
    rights: string;
    downloadCv: string;
  };
  chat: { cta: string; subtitle: string; greeting: string; placeholder: string; open: string; close: string };
};

const magnarTech = ["TypeScript", "Node.js", "Puppeteer", "Cheerio", "Axios", "pdf-lib", "AWS", "Docker", "REST APIs", "Git", "GitHub Actions"];
const workgroupTech = ["React", "Next.js", "Python", "FastAPI", "Java", "PHP", "SQL Server", "Docker", "Kubernetes", "Azure", "Selenium"];

const colors = {
  languages: "#38bdf8",
  backend: "var(--color-neon-purple)",
  data: "#f97316",
  frontend: "var(--color-neon-blue)",
  ai: "#ec4899",
  cloud: "#34d399",
  db: "#fbbf24",
  tools: "#9ca3af",
};

export const translations: Record<Lang, Translation> = {
  es: {
    nav: { about: "Sobre mí", experience: "Experiencia", skills: "Skills", projects: "Proyectos", contact: "Contacto", switchTo: "Switch to English" },
    hero: {
      available: "Disponible para nuevas oportunidades · Remoto / Híbrido",
      role: "Backend / Full Stack Developer · AI Engineer",
      summary:
        "+3 años construyendo aplicaciones web, APIs y pipelines de datos. En el último año desarrollé más de 100 scrapers que procesaron más de 1 millón de documentos de 10 países de LATAM, en producción sobre AWS.",
      techs: ["TypeScript", "Node.js", "Python", "Java", "React", "Next.js", "AWS", "Scraping & Data", "AI Agents"],
      exploreProjects: "Explorar Proyectos",
      talkToMe: "Hablar Conmigo",
      downloadCv: "Descargar CV",
      cvFile: "/archivos/CV-Gonzalo-Copes-Dic2026.pdf",
      cvDownloadName: "CV Gonzalo Copes.pdf",
    },
    about: {
      titleA: "Sobre",
      titleB: "Mí",
      p1: ["Soy Desarrollador Backend y Full Stack con ", "más de 3 años de experiencia", " en TypeScript, Node.js, Python, Java, PHP, React y Next.js."],
      p2: [
        "En el último año construí ",
        "más de 100 scrapers",
        " y pipelines de ingesta que procesaron ",
        "más de 1 millón de documentos",
        " legales de 10 países de Latinoamérica, desplegados en AWS.",
      ],
      p3: "Además, cuento con experiencia en desarrollo de aplicaciones web y móviles, APIs REST y WebServices (SOAP), automatización de procesos, procesamiento de PDF, calidad de datos y soporte en producción con Docker, Kubernetes y Microsoft Azure. Trabajo con metodologías ágiles, revisión de código, CI/CD y desarrollo asistido por IA.",
      p4: "Diseñé agentes de IA que generan scrapers completos. Hoy busco oportunidades como Backend o Full Stack Developer, en remoto o híbrido.",
      locationLabel: "Ubicación",
      locationValue: "Buenos Aires, Argentina",
      languagesLabel: "Idiomas",
      languagesValue: "Español: Nativo · Inglés: Intermedio (B1)",
      cards: [
        { title: "Backend & Cloud", desc: "TypeScript, Node.js, Python, Java y PHP. Docker en AWS y Azure con CI/CD." },
        { title: "Scraping & Datos", desc: "Pipelines de ingesta a gran escala, procesamiento de PDF y calidad de datos." },
        { title: "Integración de IA", desc: "LLMs, RAG, LangChain, LangGraph, Qdrant y agentes de IA." },
        { title: "Frontend & Mobile", desc: "React, Next.js y React Native para UIs web y móviles modernas." },
      ],
    },
    experience: {
      titleA: "Experiencia",
      titleB: "y Educación",
      items: [
        {
          company: "Magnar",
          role: "Desarrollador Backend - Scraping y Datos",
          date: "Ene 2026 – Dic 2026",
          location: "Remoto",
          type: "work",
          highlights: [
            { value: "100+", label: "scrapers en producción" },
            { value: "10", label: "países de LATAM" },
            { value: "1,18M", label: "documentos · 100% cobertura" },
            { value: "35", label: "workers en paralelo" },
          ],
          achievements: [
            "Desarrollé más de 100 scrapers y pipelines de ingesta de datos legales (normativa y jurisprudencia) de 10 países de Latinoamérica con TypeScript y Node.js.",
            "Procesé más de 1,18 millones de documentos de un tribunal con 100 % de cobertura, y realicé backfills de 1,3 millones de documentos con 35 workers en paralelo, checkpoints y reanudación.",
            "Desplegué y operé los procesos en AWS (ECS Fargate, S3, EFS) con Docker y CI/CD en GitHub Actions.",
            "Implementé concurrencia controlada, reintentos con backoff, timeouts y manejo de errores por registro para procesos estables en producción.",
            "Extraje datos de fuentes complejas: ASP.NET WebForms, sitios con anti-bot y geobloqueo, límites de tasa, proxies rotativos, APIs sin documentar, Excel y XML masivos.",
            "Automaticé el procesamiento de PDF: conversión de Word e imágenes a PDF, compresión, división y unión de archivos, deduplicación por hash y normalización de metadata.",
            "Aseguré la calidad de datos con identificadores únicos estables, deduplicación entre fuentes, censos de cobertura y validación de fechas, documentados en cada pull request.",
          ],
          tech: magnarTech,
        },
        {
          company: "Workgroup",
          role: "Desarrollador Full Stack - Soporte WebServices",
          date: "Sep 2023 – Ene 2026",
          type: "work",
          achievements: [
            "Desarrollé aplicaciones web y móviles con React, Next.js, React Native, Python (FastAPI), Java y PHP.",
            "Desarrollé e integré APIs REST y WebServices (SOAP).",
            "Migré, actualicé y refactoricé aplicaciones existentes.",
            "Automaticé procesos con Python y Selenium.",
            "Realicé despliegues con Docker, Kubernetes y Microsoft Azure.",
            "Brindé soporte en producción: análisis de logs, monitoreo de servicios, guardias y resolución de incidentes.",
            "Optimicé el rendimiento de frontend, backend y bases de datos.",
          ],
          tech: workgroupTech,
        },
        {
          company: "Universidad Nacional Guillermo Brown",
          role: "Tecnicatura en Programación",
          date: "2022 - 2025 | Graduado",
          type: "education",
          achievements: [
            "Carrera finalizada.",
            "Formación intensiva en desarrollo de software, algoritmos, bases de datos y gestión de proyectos tecnológicos.",
          ],
        },
        {
          company: "Udemy",
          role: "Desarrollo Web Completo con HTML, CSS, JavaScript y React",
          date: "2023",
          type: "education",
          achievements: ["Curso completado con éxito."],
        },
      ],
    },
    skills: {
      titleA: "Arsenal",
      titleB: "Técnico",
      subtitle: "Mis herramientas para construir software escalable, pipelines de datos y soluciones con IA.",
      categories: [
        { title: "Lenguajes", color: colors.languages, skills: ["TypeScript", "JavaScript", "Python", "Java", "PHP", "SQL", "HTML", "CSS"] },
        { title: "Backend", color: colors.backend, skills: ["Node.js", "Express", "NestJS", "FastAPI", "Django", "Spring Boot", "APIs REST", "WebServices"] },
        { title: "Datos & Scraping", color: colors.data, skills: ["Web Scraping", "Puppeteer", "Selenium", "Cheerio", "Axios", "ETL", "Pipelines de ingesta", "Procesamiento de PDF", "pdf-lib", "Deduplicación", "Calidad de datos"] },
        { title: "Frontend", color: colors.frontend, skills: ["React", "Next.js", "React Native", "Expo", "Bootstrap", "WordPress"] },
        { title: "Inteligencia Artificial", color: colors.ai, skills: ["LLMs", "OpenAI API", "RAG", "LangChain", "LangGraph", "Embeddings", "Qdrant", "Agentes de IA", "n8n", "Prompt Engineering", "Claude Code"] },
        { title: "Cloud & DevOps", color: colors.cloud, skills: ["AWS (ECS Fargate, S3, EFS, EC2)", "Microsoft Azure", "Docker", "Docker Compose", "Kubernetes", "CI/CD", "GitHub Actions", "Git", "Linux"] },
        { title: "Bases de datos", color: colors.db, skills: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "SQLite"] },
        { title: "Herramientas & Metodologías", color: colors.tools, skills: ["Postman", "SoapUI", "Visual Studio Code", "Agile", "Scrum", "Kanban", "Revisión de código"] },
      ],
    },
    projects: {
      titleA: "Proyectos",
      titleB: "Destacados",
      code: "Código",
      demo: "Ver Demo",
      private: "Proyecto privado",
      items: [
        { title: "ChoferYa", desc: "Plataforma para alquilar un auto o moto para trabajar en Uber, DiDi, Cabify, Rappi o PedidosYa, o encontrar choferes verificados para tu vehículo. En toda Argentina y sin intermediarios en el pago." },
        { title: "IA Documentos (RAG)", desc: "Sistema inteligente para consulta y análisis de documentos utilizando Inteligencia Artificial (LLMs, RAG) permitiendo búsquedas semánticas." },
        { title: "Gestión de Ventas - Saphirus", desc: "Sistema integral de punto de venta y gestión de stock con arquitectura Offline-First. Permite operar sin internet y sincroniza con la nube automáticamente al reconectar." },
        { title: "Stockeate", desc: "App mobile de stock que escanea productos directamente en el celular, lee y genera remitos en tiempo real conectado a múltiples sucursales." },
        { title: "Gomesama – E‑commerce", desc: "Tienda online de snacks y bebidas importadas con carrito, categorías, stock en tiempo real y pedidos directos por WhatsApp." },
        { title: "GoPedidos", desc: "Gestiona tus pedidos directo al WhatsApp. Solución ideal para locales gastronómicos." },
        { title: "Farmacias de Turno Alte Brown", desc: "Buscador simple y rápido de farmacias de turno por localidad y fecha. Disponible como web app y app Android." },
        { title: "Servicios Papelera", desc: "E-commerce desarrollado con TiendaNube para una papelera. Diseño optimizado con integración de Mercado Pago y Andreani." },
        { title: "CrunchyBurger", desc: "Plantilla de sistema de pedidos para WhatsApp para comercios y locales gastronómicos." },
        { title: "Inmobiliaria Ventas", desc: "Plataforma moderna para la compra y venta de propiedades exclusivas." },
        { title: "Dulce Coquitas", desc: "Tienda online de pastelería con catálogo visual y pedidos vía WhatsApp." },
        { title: "Web Publicitaria", desc: "Landing page moderna para un plomero con contacto directo por WhatsApp." },
        { title: "Automatización de Tickets", desc: "Script en Python para agilizar la gestión de tickets técnicos y reducir errores manuales." },
        { title: "Punto de Venta", desc: "App en Java para registrar productos y ventas en un comercio con control local de stock." },
      ],
    },
    footer: {
      role: "Backend / Full Stack Developer · Scraping & Data Engineering",
      location: "Buenos Aires, Argentina",
      languages: "Español (Nativo) · Inglés (B1)",
      rights: "Todos los derechos reservados.",
      downloadCv: "Descargar CV",
    },
    chat: {
      cta: "¡Habla con mi IA! ✨",
      subtitle: "Asistente Virtual",
      greeting: "¡Hola! Soy Gonza AI, el asistente virtual de Gonzalo. ¿En qué te puedo ayudar hoy? Pregúntame sobre su experiencia, proyectos o cómo contactarlo.",
      placeholder: "Pregúntame algo...",
      open: "Abrir chat",
      close: "Minimizar chat",
    },
  },

  en: {
    nav: { about: "About", experience: "Experience", skills: "Skills", projects: "Projects", contact: "Contact Me", switchTo: "Cambiar a español" },
    hero: {
      available: "Open to new opportunities · Remote / Hybrid",
      role: "Backend / Full Stack Developer · AI Engineer",
      summary:
        "3+ years building web applications, APIs and data pipelines. Over the last year I built 100+ scrapers that processed over 1 million documents from 10 LATAM countries, in production on AWS.",
      techs: ["TypeScript", "Node.js", "Python", "Java", "React", "Next.js", "AWS", "Scraping & Data", "AI Agents"],
      exploreProjects: "Explore Projects",
      talkToMe: "Talk to Me",
      downloadCv: "Download CV",
      cvFile: "/archivos/CV-Gonzalo-Copes-Dec2026-EN.pdf",
      cvDownloadName: "Gonzalo Copes CV.pdf",
    },
    about: {
      titleA: "About",
      titleB: "Me",
      p1: ["I'm a Backend and Full Stack Developer with ", "3+ years of experience", " in TypeScript, Node.js, Python, Java, PHP, React and Next.js."],
      p2: [
        "Over the last year I built ",
        "100+ scrapers",
        " and ingestion pipelines that processed ",
        "over 1 million legal documents",
        " from 10 Latin American countries, deployed on AWS.",
      ],
      p3: "I also have experience building web and mobile applications, REST APIs and WebServices (SOAP), process automation, PDF processing, data quality, and production support with Docker, Kubernetes and Microsoft Azure. I work with agile methodologies, code review, CI/CD and AI-assisted development.",
      p4: "I designed AI agents that generate complete scrapers. I'm currently looking for Backend or Full Stack Developer opportunities, remote or hybrid.",
      locationLabel: "Location",
      locationValue: "Buenos Aires, Argentina",
      languagesLabel: "Languages",
      languagesValue: "Spanish: Native · English: Intermediate (B1)",
      cards: [
        { title: "Backend & Cloud", desc: "TypeScript, Node.js, Python, Java and PHP. Docker on AWS and Azure with CI/CD." },
        { title: "Scraping & Data", desc: "Large-scale ingestion pipelines, PDF processing and data quality." },
        { title: "AI Integration", desc: "LLMs, RAG, LangChain, LangGraph, Qdrant and AI agents." },
        { title: "Frontend & Mobile", desc: "React, Next.js and React Native for modern web and mobile UIs." },
      ],
    },
    experience: {
      titleA: "Experience",
      titleB: "& Education",
      items: [
        {
          company: "Magnar",
          role: "Backend Developer - Web Scraping & Data",
          date: "Jan 2026 – Dec 2026",
          location: "Remote",
          type: "work",
          highlights: [
            { value: "100+", label: "scrapers in production" },
            { value: "10", label: "LATAM countries" },
            { value: "1.18M", label: "documents · 100% coverage" },
            { value: "35", label: "parallel workers" },
          ],
          achievements: [
            "Built 100+ scrapers and data ingestion pipelines for legal data (regulations and case law) from 10 Latin American countries using TypeScript and Node.js.",
            "Processed over 1.18 million documents from a court with 100% coverage, and ran backfills of 1.3 million documents with 35 parallel workers, checkpoints and resumability.",
            "Deployed and operated the pipelines on AWS (ECS Fargate, S3, EFS) with Docker and CI/CD on GitHub Actions.",
            "Implemented controlled concurrency, retries with backoff, timeouts and per-record error handling for stable production processes.",
            "Extracted data from complex sources: ASP.NET WebForms, sites with anti-bot protection and geo-blocking, rate limits, rotating proxies, undocumented APIs, and large Excel and XML files.",
            "Automated PDF processing: Word and image to PDF conversion, compression, splitting and merging, hash-based deduplication and metadata normalization.",
            "Ensured data quality through stable unique identifiers, cross-source deduplication, coverage censuses and date validation, documented in every pull request.",
          ],
          tech: magnarTech,
        },
        {
          company: "Workgroup",
          role: "Full Stack Developer - WebServices Support",
          date: "Sep 2023 – Jan 2026",
          type: "work",
          achievements: [
            "Developed web and mobile applications with React, Next.js, React Native, Python (FastAPI), Java and PHP.",
            "Developed and integrated REST APIs and WebServices (SOAP).",
            "Migrated, upgraded and refactored existing applications.",
            "Automated processes with Python and Selenium.",
            "Deployed applications with Docker, Kubernetes and Microsoft Azure.",
            "Provided production support: log analysis, service monitoring, on-call rotations and incident resolution.",
            "Optimized frontend, backend and database performance.",
          ],
          tech: workgroupTech,
        },
        {
          company: "Universidad Nacional Guillermo Brown",
          role: "Programming Technician Degree",
          date: "2022 - 2025 | Graduated",
          type: "education",
          achievements: [
            "Degree completed.",
            "Intensive training in software development, algorithms, databases and technology project management.",
          ],
        },
        {
          company: "Udemy",
          role: "Complete Web Development with HTML, CSS, JavaScript and React",
          date: "2023",
          type: "education",
          achievements: ["Course successfully completed."],
        },
      ],
    },
    skills: {
      titleA: "Technical",
      titleB: "Arsenal",
      subtitle: "My toolkit for building scalable software, data pipelines and AI solutions.",
      categories: [
        { title: "Languages", color: colors.languages, skills: ["TypeScript", "JavaScript", "Python", "Java", "PHP", "SQL", "HTML", "CSS"] },
        { title: "Backend", color: colors.backend, skills: ["Node.js", "Express", "NestJS", "FastAPI", "Django", "Spring Boot", "REST APIs", "WebServices"] },
        { title: "Data & Scraping", color: colors.data, skills: ["Web Scraping", "Puppeteer", "Selenium", "Cheerio", "Axios", "ETL", "Ingestion pipelines", "PDF processing", "pdf-lib", "Deduplication", "Data quality"] },
        { title: "Frontend", color: colors.frontend, skills: ["React", "Next.js", "React Native", "Expo", "Bootstrap", "WordPress"] },
        { title: "Artificial Intelligence", color: colors.ai, skills: ["LLMs", "OpenAI API", "RAG", "LangChain", "LangGraph", "Embeddings", "Qdrant", "AI Agents", "n8n", "Prompt Engineering", "Claude Code"] },
        { title: "Cloud & DevOps", color: colors.cloud, skills: ["AWS (ECS Fargate, S3, EFS, EC2)", "Microsoft Azure", "Docker", "Docker Compose", "Kubernetes", "CI/CD", "GitHub Actions", "Git", "Linux"] },
        { title: "Databases", color: colors.db, skills: ["PostgreSQL", "MySQL", "Microsoft SQL Server", "SQLite"] },
        { title: "Tools & Methodologies", color: colors.tools, skills: ["Postman", "SoapUI", "Visual Studio Code", "Agile", "Scrum", "Kanban", "Code Review"] },
      ],
    },
    projects: {
      titleA: "Featured",
      titleB: "Projects",
      code: "Code",
      demo: "Live Demo",
      private: "Private project",
      items: [
        { title: "ChoferYa", desc: "Platform to rent a car or motorcycle for Uber, DiDi, Cabify, Rappi or PedidosYa, or find verified drivers for your vehicle. Nationwide in Argentina with no payment intermediaries." },
        { title: "AI Documents (RAG)", desc: "Intelligent system for querying and analyzing documents with Artificial Intelligence (LLMs, RAG), enabling semantic search." },
        { title: "Sales Management - Saphirus", desc: "Complete point-of-sale and inventory management system with an Offline-First architecture. Works without internet and syncs with the cloud automatically when reconnected." },
        { title: "Stockeate", desc: "Mobile inventory app that scans products directly with the phone, reads and generates delivery notes in real time across multiple branches." },
        { title: "Gomesama – E‑commerce", desc: "Online store for imported snacks and drinks with cart, categories, real-time stock and direct orders via WhatsApp." },
        { title: "GoPedidos", desc: "Manage your orders straight to WhatsApp. The ideal solution for restaurants and food businesses." },
        { title: "On-Duty Pharmacies Alte Brown", desc: "Fast and simple search for on-duty pharmacies by town and date. Available as a web app and Android app." },
        { title: "Servicios Papelera", desc: "E-commerce built with TiendaNube for a paper supply business. Optimized design with Mercado Pago and Andreani integrations." },
        { title: "CrunchyBurger", desc: "WhatsApp ordering system template for shops and restaurants." },
        { title: "Real Estate Sales", desc: "Modern platform for buying and selling exclusive properties." },
        { title: "Dulce Coquitas", desc: "Online bakery store with a visual catalog and orders via WhatsApp." },
        { title: "Business Landing Page", desc: "Modern landing page for a plumber with direct WhatsApp contact." },
        { title: "Ticket Automation", desc: "Python script that speeds up technical ticket management and reduces manual errors." },
        { title: "Point of Sale", desc: "Java app to record products and sales in a store with local stock control." },
      ],
    },
    footer: {
      role: "Backend / Full Stack Developer · Scraping & Data Engineering",
      location: "Buenos Aires, Argentina",
      languages: "Spanish (Native) · English (B1)",
      rights: "All rights reserved.",
      downloadCv: "Download CV",
    },
    chat: {
      cta: "Talk to my AI! ✨",
      subtitle: "Virtual Assistant",
      greeting: "Hi! I'm Gonza AI, Gonzalo's virtual assistant. How can I help you today? Ask me about his experience, projects or how to get in touch.",
      placeholder: "Ask me anything...",
      open: "Open chat",
      close: "Minimize chat",
    },
  },
};
