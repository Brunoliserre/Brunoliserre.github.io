export interface Project {
  title: string;
  description: { en: string; es: string };
  tech: string[];
  features?: { en: string[]; es: string[] };
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "GAB",
    description: {
      en: "Website and management system for the Grupo Argentino de Bioestadística, a nonprofit scientific association. Paid freelance project: I designed the architecture and the database and built it end to end.",
      es: "Sitio web y sistema de gestión para el Grupo Argentino de Bioestadística, una asociación científica sin fines de lucro. Trabajo freelance: diseñé la arquitectura y la base de datos y lo desarrollé de punta a punta.",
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
    liveUrl: "https://www.gab.com.ar",
  },
  {
    title: "SAG",
    description: {
      en: "Management portal for the Sociedad Argentina de Genética. Paid freelance project: I built the entire portal. SAG's public website is a separate project and not my work.",
      es: "Portal de gestión para la Sociedad Argentina de Genética. Trabajo freelance: desarrollé el portal completo. El sitio público de la SAG es un proyecto aparte y no lo hice yo.",
    },
    tech: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    features: {
      en: [
        "Authentication and user creation",
        "Member management",
        "Payments",
        "Course and congress registration",
        "File management",
      ],
      es: [
        "Autenticación y creación de usuarios",
        "Gestión de socios",
        "Pagos",
        "Inscripción a cursos y congresos",
        "Gestión de archivos",
      ],
    },
  },
  {
    title: "Código a Voluntad",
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
  "Docker": "bg-sky-400/10 text-sky-300 border-sky-400/25",
};

export const fallbackTechStyle = "bg-slate-700/40 text-slate-400 border-slate-600/40";
