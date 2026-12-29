export interface Project {
  title: string;
  /** "freelance": paid client work. "academic": university projects. */
  category: "freelance" | "academic";
  description: { en: string; es: string };
  tech: string[];
  features?: { en: string[]; es: string[] };
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** YouTube video id of a demo, shown in the modal. */
  youtubeId?: string;
}

export const projects: Project[] = [
  {
    title: "GAB",
    category: "freelance",
    description: {
      en: "Website and management system for the Grupo Argentino de Bioestadística, a nonprofit scientific association. Paid freelance project, in production with about 100 users: I designed the architecture and the database and built it end to end.",
      es: "Sitio web y sistema de gestión para el Grupo Argentino de Bioestadística, una asociación científica sin fines de lucro. Trabajo freelance, en producción con unos 100 usuarios: diseñé la arquitectura y la base de datos y lo desarrollé de punta a punta.",
    },
    tech: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    features: {
      en: [
        "Public website with the association's history, activities and news",
        "Architecture and database design",
        "Authentication and user management",
        "Membership management",
      ],
      es: [
        "Sitio público con la historia, las actividades y las noticias de la asociación",
        "Diseño de la arquitectura y de la base de datos",
        "Autenticación y gestión de usuarios",
        "Gestión de membresías",
      ],
    },
    images: ["/projects/gab/image.png"],
    liveUrl: "https://www.gab.com.ar",
  },
  {
    title: "SAG",
    category: "freelance",
    description: {
      en: "Management portal for the Sociedad Argentina de Genética. Paid freelance project, in production with about 250 users: I built the entire portal. SAG's public website is a separate project and not my work.",
      es: "Portal de gestión para la Sociedad Argentina de Genética. Trabajo freelance, en producción con unos 250 usuarios: desarrollé el portal completo. El sitio público de la SAG es un proyecto aparte y no lo hice yo.",
    },
    tech: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    features: {
      en: [
        "Authentication and user creation",
        "Member management",
        "Payments",
        "Course and congress registration",
        "File management",
        "Conferences with paper submissions",
        "Downloadable Excel and CSV reports",
      ],
      es: [
        "Autenticación y creación de usuarios",
        "Gestión de socios",
        "Pagos",
        "Inscripción a cursos y congresos",
        "Gestión de archivos",
        "Congresos con presentación de trabajos",
        "Reportes descargables en Excel y CSV",
      ],
    },
    images: [
      "/projects/sag/panel.png",
      "/projects/sag/eventos.png",
      "/projects/sag/pagos.png",
      "/projects/sag/congresos.png",
      "/projects/sag/reportes.png",
      "/projects/sag/membresia.png",
      "/projects/sag/usuarios.png",
    ],
    youtubeId: "jN0gU64Kmvg",
  },
  {
    title: "Cristal Motta",
    category: "freelance",
    description: {
      en: "Website for an independent lawyer in Buenos Aires. Freelance project, live on its own domain: a static site with a contact form, WhatsApp access, a privacy policy and local SEO, built with Astro and hosted on Cloudflare.",
      es: "Sitio web para una abogada independiente de Buenos Aires. Trabajo freelance, publicado en su propio dominio: un sitio estático con formulario de contacto, acceso por WhatsApp, política de privacidad y SEO local, hecho con Astro y alojado en Cloudflare.",
    },
    tech: ["Astro", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    features: {
      en: [
        "Responsive design following the client's brand identity",
        "Contact form with validation, spam protection and consent checkbox",
        "Privacy policy page under Argentina's data protection law",
        "Local SEO: structured data, sitemap and social previews",
        "Keyboard accessibility and AA contrast",
        "Texts and contact details kept apart from the design, so they're easy to update",
      ],
      es: [
        "Diseño adaptable a celular según la identidad visual de la clienta",
        "Formulario de contacto con validación, protección contra spam y casilla de consentimiento",
        "Página de política de privacidad según la Ley 25.326",
        "SEO local: datos estructurados, sitemap y vista previa al compartir",
        "Accesibilidad con teclado y contraste AA",
        "Textos y datos separados del diseño, para cambiarlos fácil",
      ],
    },
    images: ["/projects/cristal-motta/inicio.png", "/projects/cristal-motta/servicios.png"],
    liveUrl: "https://cristalmotta.com.ar",
  },
  {
    title: "DonaTrack",
    category: "academic",
    description: {
      en: "Platform that manages donations end to end, from the moment someone donates an item until the receiving organization confirms it arrived. It matches each donation to the most compatible need, plans delivery routes and shows the truck on a map. Five Spring Boot microservices that talk over HTTP. Year-long Systems Design project at UTN FRBA (2026), built by a team of six. The features listed are the parts I built.",
      es: "Plataforma que gestiona donaciones de punta a punta, desde que una persona dona un bien hasta que la entidad beneficiaria confirma que lo recibió. Asigna cada donación a la necesidad más compatible, planifica las rutas de reparto y muestra el camión en un mapa. Cinco microservicios con Spring Boot que se comunican por HTTP. Trabajo práctico anual de Diseño de Sistemas (UTN FRBA, 2026) en un equipo de seis. Las características de la lista son las partes que hice yo.",
    },
    tech: ["Java", "Spring Boot", "Spring Security", "MySQL", "MongoDB", "Docker"],
    features: {
      en: [
        "Role- and owner-based authorization: the resource id in the route must match the one in the token",
        "Google sign-in and password recovery",
        "Migration of the logistics service to MongoDB",
        "Integration with the external route planner and its HMAC-signed webhook",
        "Routes, drivers and truck GPS tracking",
        "Email, SMS and WhatsApp notifications, plus in-app notifications",
      ],
      es: [
        "Autorización por rol y por dueño del recurso: el id de la ruta tiene que coincidir con el del token",
        "Ingreso con Google y recuperación de contraseña",
        "Migración del servicio de logística a MongoDB",
        "Integración con el planificador externo de rutas y su webhook firmado con HMAC",
        "Rutas, choferes y seguimiento GPS de los camiones",
        "Notificaciones por email, SMS y WhatsApp, y campanita en la web",
      ],
    },
    repoUrl: "https://github.com/Brunoliserre/donatrack",
    youtubeId: "NnE8Jq44NNs",
  },
  {
    title: "Código a Voluntad",
    category: "academic",
    description: {
      en: "Platform that connects social organizations that need software with volunteer developers. University project at UTN FRBA, built by a team of three. The features listed are the parts I built.",
      es: "Plataforma que conecta organizaciones sociales que necesitan software con desarrolladores voluntarios. Proyecto de la facultad (UTN FRBA) en un equipo de tres. Las características de la lista son las partes que hice yo.",
    },
    tech: ["React", "Node.js", "Express", "MongoDB", "Docker"],
    features: {
      en: [
        "Applications with limited slots and concurrency control",
        "Integration with a geography API that keeps working if the API goes down",
        "Project management, people search and messaging screens",
        "Initial frontend setup, backend seed data and CI",
      ],
      es: [
        "Postulaciones con cupos y control de concurrencia",
        "Integración con una API de geografía que sigue funcionando si la API se cae",
        "Pantallas de gestión de proyectos, búsqueda de personas y mensajes",
        "Setup inicial del front, seed del back y CI",
      ],
    },
    liveUrl: "https://codigo-a-voluntad-front.vercel.app",
    repoUrl: "https://github.com/Brunoliserre/codigo_a_voluntad_front",
  },
];

export const techStyles: Record<string, string> = {
  "Next.js": "bg-slate-700/40 text-slate-200 border-slate-600/40",
  "Supabase": "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  "TypeScript": "bg-blue-500/10 text-blue-400 border-blue-500/25",
  "React": "bg-cyan-500/10 text-cyan-400 border-cyan-500/25",
  "Node.js": "bg-green-500/10 text-green-400 border-green-500/25",
  "Express": "bg-slate-700/40 text-slate-300 border-slate-600/40",
  "MongoDB": "bg-green-600/10 text-green-500 border-green-600/25",
  "PostgreSQL": "bg-sky-600/10 text-sky-400 border-sky-500/25",
  "Tailwind CSS": "bg-teal-500/10 text-teal-400 border-teal-500/25",
  "Java": "bg-orange-500/10 text-orange-400 border-orange-500/25",
  "Spring Boot": "bg-lime-500/10 text-lime-400 border-lime-500/25",
  "Spring Security": "bg-lime-600/10 text-lime-300 border-lime-600/25",
  "MySQL": "bg-blue-600/10 text-blue-300 border-blue-600/25",
  "Docker": "bg-sky-400/10 text-sky-300 border-sky-400/25",
  "Astro": "bg-purple-500/10 text-purple-400 border-purple-500/25",
  "Cloudflare Workers": "bg-amber-500/10 text-amber-400 border-amber-500/25",
};

export const fallbackTechStyle = "bg-slate-700/40 text-slate-400 border-slate-600/40";
