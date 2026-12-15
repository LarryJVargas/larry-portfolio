import { hasLocale } from "next-intl";

export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
type Copy = readonly [string, string];
export const tr = (locale: Locale, copy: Copy) => copy[locale === "es" ? 0 : 1];
export const isLocale = (value: string): value is Locale =>
  hasLocale(locales, value);

export const assets = {
  photo: "",
  email: "vargas.larryj@gmail.com",
  linkedin: "https://www.linkedin.com/in/vargaslarry/",
  developerCv: {
    es: "/cv/larry-vargas-full-stack.pdf",
    en: "/cv/larry-vargas-full-stack-en.pdf",
  },
  qaCv: {
    es: "/cv/larry-vargas-qa.pdf",
    en: "/cv/larry-vargas-qa-en.pdf",
  },
  github: "https://github.com/LarryJVargas",
};

type Project = {
  slug: string;
  title: string;
  mark: string;
  color: string;
  category: string;
  summary: Copy;
  contribution: Copy;
  architecture: Copy;
  stack: string[];
  status: Copy;
  demo?: string;
  source?: string;
  release?: { version: string; url: string };
  listing?: string;
  related?: { title: Copy; url: string };
  screenshot?: string;
  screenshotAlt?: Copy;
  recording?: { src: string; captions: string };
};

export const projects: Project[] = [
  {
    slug: "facturafacilai",
    title: "FacturaFacilAI",
    screenshot: "/projects/facturafacilai.png",
    screenshotAlt: [
      "Factura de ejemplo generada en FacturaFácil AI con datos ficticios.",
      "Sample invoice generated in FacturaFácil AI using fictional data.",
    ],
    mark: "F",
    color: "lime",
    category: "FULL STACK / SAAS",
    summary: [
      "Convierte texto o voz en facturas para freelancers y permite generar comprobantes en PDF y gestionar clientes.",
      "Turns text or voice into invoices for freelancers, with PDF generation and client management.",
    ],
    contribution: [
      "Desarrollé la aplicación Full Stack e integré Mercado Pago y Stripe para gestionar suscripciones premium.",
      "I developed the full-stack application and integrated Mercado Pago and Stripe for premium subscriptions.",
    ],
    architecture: [
      "Next.js y TypeScript para la aplicación. Supabase y PostgreSQL para persistencia, OAuth y políticas RLS. Webhooks y funciones serverless para la comunicación con los servicios de pago.",
      "Next.js and TypeScript power the application. Supabase and PostgreSQL handle persistence, OAuth and RLS policies. Webhooks and serverless functions connect the payment services.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Deno",
      "Mercado Pago",
      "Stripe",
      "Vercel",
    ],
    status: ["Desplegado", "Deployed"],
    demo: "https://factura-facil-ai.vercel.app",
    source: "https://github.com/LarryJVargas/FacturaFacilAI",
  },
  {
    slug: "facturafacilai-invoice-assistant",
    title: "FacturaFacilAI – Invoice Assistant",
    mark: "AI",
    color: "lime",
    category: "AI AGENT SKILL",
    summary: [
      "Skill independiente para preparar borradores de facturas, validar cálculos financieros, organizar pagos informados por el usuario y generar resúmenes separados por moneda.",
      "An independent AI Agent Skill for preparing invoice drafts, validating financial calculations, organizing user-reported payments, and generating currency-separated summaries.",
    ],
    contribution: [
      "Diseñé las instrucciones, plantillas reutilizables y reglas de validación. Validé la estructura con el validador oficial de Agent Skills y probé su comportamiento en Codex antes de publicarla en Agensi.",
      "Designed the instructions, reusable templates, and validation rules. Checked the structure with the official Agent Skills validator and tested its behavior in Codex before publishing it on Agensi.",
    ],
    architecture: [
      "Skill portable y sin backend propio ni integraciones externas. Trabaja con la información proporcionada en la conversación o archivos disponibles; identifica datos faltantes y discrepancias, sin verificar pagos ni certificar cumplimiento fiscal.",
      "A portable Skill with no dedicated backend or external integrations. It works with information provided in the conversation or available files; it identifies missing data and discrepancies without verifying payments or certifying tax compliance.",
    ],
    stack: [
      "AI Agent Skills",
      "OpenAI Codex",
      "Markdown",
      "Financial Validation",
      "Structured Workflows",
    ],
    status: ["Publicada en Agensi · Gratis", "Published on Agensi · Free"],
    listing: "https://www.agensi.io/skills/facturafacilai-invoice-assistant",
    related: {
      title: ["Aplicación relacionada", "Related application"],
      url: "https://github.com/LarryJVargas/FacturaFacilAI",
    },
  },
  {
    slug: "retailflow-ai",
    title: "RetailFlow AI",
    mark: "R",
    color: "blue",
    category: "BACKEND / AI",
    summary: [
      "Detecta productos agotados o con stock bajo y calcula cuánto reponer. La demo permite explorar el inventario con datos de prueba.",
      "Identifies out-of-stock and low-stock products and calculates how much to reorder. The demo lets visitors explore the inventory with test data.",
    ],
    contribution: [
      "Implementé el catálogo, el análisis de stock crítico y la exportación CSV. La demo pública protege el catálogo original y permite explorar el flujo con productos de prueba.",
      "I built the catalog, critical-stock analysis and CSV export. The public demo protects the original catalog and lets visitors explore the workflow with test products.",
    ],
    architecture: [
      "API REST modular con FastAPI y SQLAlchemy. El backend calcula las cantidades de reposición. Gemini aporta contexto y, si está indisponible o se agota el cupo, el análisis continúa con reglas de negocio.",
      "A modular REST API built with FastAPI and SQLAlchemy. The backend calculates restocking quantities. Gemini adds context, with business rules keeping the analysis available when Gemini or its quota is unavailable.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
      "Gemini AI",
      "Swagger",
    ],
    status: ["Desplegado · v1.0.0", "Deployed · v1.0.0"],
    demo: "https://retailflow-ai-steel.vercel.app",
    release: {
      version: "v1.0.0",
      url: "https://github.com/LarryJVargas/retailflow-ai/releases/tag/v1.0.0",
    },
    screenshot: "/projects/retailflow-dashboard.png",
    screenshotAlt: [
      "Panel de RetailFlow AI con catálogo y resumen por estado de stock.",
      "RetailFlow AI dashboard with a catalog and inventory status summary.",
    ],
    source: "https://github.com/LarryJVargas/retailflow-ai",
  },
  {
    slug: "notes-app",
    title: "Notes App",
    mark: "N",
    color: "violet",
    category: "FULL STACK / REST API",
    summary: [
      "Gestor de notas que permite crear, editar y archivar notas, organizarlas por etiquetas y filtrarlas.",
      "A notes app for creating, editing, and archiving notes, with tags and filters for organizing them.",
    ],
    contribution: [
      "Desarrollé el CRUD, la validación mediante DTOs y la interfaz con filtros. Integré el cliente con la API REST.",
      "I built the CRUD operations, DTO validation and filtered interface, and connected the client to the REST API.",
    ],
    architecture: [
      "Frontend en React y Vite, con API REST en NestJS y persistencia local en SQLite mediante TypeORM.",
      "React and Vite frontend, with a NestJS REST API and local SQLite persistence through TypeORM.",
    ],
    stack: ["React", "Vite", "NestJS", "TypeORM", "SQLite"],
    status: ["Captura y recorrido", "Screenshot and walkthrough"],
    screenshot: "/projects/notes-app.png",
    screenshotAlt: [
      "Notes App ejecutada localmente con una nota de prueba filtrada por la etiqueta portfolio.",
      "Notes App running locally with a test note filtered by the portfolio tag.",
    ],
  },
  {
    slug: "pet-adoption",
    title: "Pet Adoption System",
    mark: "P",
    color: "amber",
    category: "JAVA / TEAM PROJECT",
    summary: [
      "Sistema web de rescate y adopción de mascotas. Colaboré en la autenticación, la validación de datos y el desarrollo de interfaces.",
      "A web application for animal rescue and adoption. I contributed to authentication, data validation, and interface development.",
    ],
    contribution: [
      "Participé en la implementación de autenticación, validación de datos e interfaces, colaborando en el frontend y el backend.",
      "I contributed to authentication, data validation and user interfaces across frontend and backend.",
    ],
    architecture: [
      "Arquitectura MVC en Java, con Spring MVC, persistencia con Hibernate y MySQL, e interfaces web.",
      "Java MVC architecture using Spring MVC, Hibernate and MySQL for persistence, and web interfaces.",
    ],
    stack: [
      "Java",
      "Spring MVC",
      "Hibernate",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    status: ["Proyecto en equipo", "Team project"],
  },
];

type QAArea = {
  slug: string;
  title: Copy;
  description: Copy;
  method: Copy;
  tools: string[];
};
export const qaAreas: QAArea[] = [
  {
    slug: "functional-testing",
    title: ["Pruebas funcionales", "Functional testing"] as Copy,
    description: [
      "Diseño de casos de prueba, pruebas exploratorias y documentación de defectos.",
      "Test case design, exploratory testing and defect documentation.",
    ],
    method: [
      "Partir de un criterio de aceptación, cubrir flujos principales y alternativos, y documentar pasos, resultado esperado y resultado observado.",
      "Start from an acceptance criterion, cover primary and alternate flows, and document steps, expected result and observed result.",
    ],
    tools: ["Jira"],
  },
  {
    slug: "api-testing",
    title: ["Pruebas de API", "API testing"] as Copy,
    description: [
      "Validación de respuestas y datos de una API REST.",
      "Validation of REST API responses and data.",
    ],
    method: [
      "Comprobar códigos de estado y estructura de respuesta con entradas válidas e inválidas. Contrastar datos con consultas SQL cuando corresponda.",
      "Check status codes and response structure with valid and invalid inputs. Compare data against SQL queries where applicable.",
    ],
    tools: ["Postman", "SQL"],
  },
  {
    slug: "mobile-testing",
    title: [
      "Pruebas móviles y responsive",
      "Mobile and responsive testing",
    ] as Copy,
    description: [
      "Revisión de flujos, layouts y comportamiento en dispositivos móviles.",
      "Review of flows, layouts and behavior on mobile devices.",
    ],
    method: [
      "Recorrer flujos clave en distintos tamaños de pantalla y registrar el entorno y los pasos para reproducir defectos de la interfaz.",
      "Walk through key flows at different viewport sizes and record the environment and steps for reproducing interface defects.",
    ],
    tools: ["Android Studio", "ADB", "Logcat"],
  },
];

export const profile = {
  about: [
    "Desarrollo aplicaciones web de punta a punta, desde la interfaz hasta la API y la base de datos. He llevado a producción proyectos de facturación e inventario que integran servicios externos y automatizan tareas.",
    "I build web applications end to end, from the user interface to the API and database. I’ve deployed invoicing and inventory projects that integrate third-party services and automate tasks.",
  ] as Copy,
  focus: [
    "Complemento el desarrollo con formación en QA funcional: pruebo flujos de usuario, valido respuestas de API y documento defectos para que puedan reproducirse.",
    "My functional QA training complements my development work: I test user workflows, validate API responses, and document defects so they can be reproduced.",
  ] as Copy,
  dev: [
    "Transformo problemas en aplicaciones funcionales mediante desarrollo Full Stack, diseño de APIs, bases de datos e integración de servicios.",
    "I turn problems into functional applications through full-stack development, API design, databases and service integrations.",
  ] as Copy,
  qa: [
    "Evalúo funcionalidades, identifico defectos y documento resultados para contribuir a la confiabilidad y calidad de las aplicaciones.",
    "I evaluate functionality, identify defects and document results to help improve software reliability and quality.",
  ] as Copy,
};

export const labels = {
  home: ["Inicio", "Home"],
  work: ["Proyectos", "Work"],
  about: ["Sobre mí", "About me"],
  contact: ["Contacto", "Contact"],
  projects: ["Proyectos destacados", "Featured projects"],
  journey: ["Trayectoria", "Professional journey"],
  exploring: ["Actualmente explorando", "Currently exploring"],
  caseStudy: ["Ver caso de estudio", "View case study"],
  photo: ["Foto pendiente", "Photo pending"],
  screenshot: ["Captura del proyecto pendiente", "Project screenshot pending"],
  pending: ["Pendiente", "Pending"],
  next: ["Proyecto siguiente", "Next project"],
  previous: ["Proyecto anterior", "Previous project"],
  skip: ["Saltar al contenido", "Skip to content"],
} as const;
