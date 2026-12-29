"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "es" | "en";

const translations: Record<Lang, Record<string, string>> = {
  es: {
    nav_about: "Sobre mí",
    nav_projects: "Proyectos",
    nav_stack: "Stack",
    nav_contact: "Contacto",

    hero_available: "Open to work",
    hero_greeting: "Hola, soy",
    hero_tagline: "Desarrollador de Software Fullstack con experiencia freelance en sitios web y portales de gestión. Estudiante avanzado de Ingeniería en Sistemas en la UTN.",
    hero_download_cv: "Descargar CV",
    hero_scroll: "scroll",

    about_heading: "Sobre mí",
    about_p1a: "Soy Desarrollador de Software Fullstack. Como freelance desarrollé y mantengo en producción",
    about_p1_hl: "el sitio y la gestión de membresías del Grupo Argentino de Bioestadística (GAB), y el portal de gestión de la Sociedad Argentina de Genética (SAG)",
    about_p1b: ". Son sistemas productivos, con unos 100 usuarios en GAB y unos 250 en SAG, a los que les doy mantenimiento y soporte continuo. Stack: Next.js, TypeScript y Supabase. También desarrollé, con Astro, el sitio web de una abogada independiente.",
    about_p2_prefix: "Estoy por empezar 4to año de Ingeniería en Sistemas en la ",
    about_p2_uni: "UTN",
    about_p2_suffix: " (FRBA). Ahí desarrollé en equipo DonaTrack, con Java y Spring Boot, y Código a Voluntad, con React y Node.js.",
    about_p3: "Desde 2016 trabajo como técnico químico y en gestión de producción. Ahora busco mi primer puesto como desarrollador en relación de dependencia.",
    about_card0_title: "Ingeniería en Sistemas",
    about_card0_sub: "Universidad Tecnológica Nacional (UTN)",
    about_card0_detail: "Cursando actualmente · Argentina",
    about_card1_title: "Radicado en Argentina",
    about_card1_sub: "Abierto a oportunidades remotas globales",
    about_card2_title: "Enfoque Full Stack",
    about_card2_sub: "React / Next.js · Node.js · Spring Boot",

    projects_heading: "Proyectos",
    projects_view_details: "Ver detalles",
    projects_screenshots: "capturas",
    projects_group_freelance: "Trabajo freelance",
    projects_group_academic: "Proyectos académicos",

    modal_features: "Características",
    modal_video: "Video de la demo",
    modal_stack: "Stack",
    modal_links: "Enlaces",
    modal_repo: "Repositorio",
    modal_live: "Demo en vivo",
    modal_production: "Sitio en producción",
    modal_internal: "Proyecto interno",

    stack_heading: "Stack tecnológico",
    stack_cat_database: "Base de Datos",
    stack_cat_tools: "Herramientas",

    footer_label: "04. Contacto",
    footer_heading: "Trabajemos juntos",
    footer_sub: "Busco mi primer puesto como desarrollador fullstack en relación de dependencia. También tomo proyectos freelance puntuales. Escribime y te respondo a la brevedad.",
    footer_cta: "Escribime un email",
    footer_rights: "© 2026 Bruno Liserre",
  },
  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_stack: "Stack",
    nav_contact: "Contact",

    hero_available: "Open to work",
    hero_greeting: "Hey, I'm",
    hero_tagline: "Full Stack Software Developer with freelance experience building websites and management portals. Advanced Systems Engineering student at UTN.",
    hero_download_cv: "Download CV",
    hero_scroll: "scroll",

    about_heading: "About me",
    about_p1a: "I'm a Full Stack Software Developer. As a freelancer I built and maintain in production",
    about_p1_hl: "the website and membership management system for the Grupo Argentino de Bioestadística (GAB), and the management portal for the Sociedad Argentina de Genética (SAG)",
    about_p1b: ". These are live production systems, with about 100 users at GAB and about 250 at SAG, and I provide ongoing maintenance and support. Stack: Next.js, TypeScript and Supabase. I also built the website for an independent lawyer, using Astro.",
    about_p2_prefix: "I'm about to start my fourth year of Systems Engineering at ",
    about_p2_uni: "UTN",
    about_p2_suffix: " (FRBA), where I worked in teams on DonaTrack, built with Java and Spring Boot, and Código a Voluntad, built with React and Node.js.",
    about_p3: "Since 2016 I've worked as a chemical technician and in production management. Now I'm looking for my first in-house role as a developer.",
    about_card0_title: "Systems Engineering",
    about_card0_sub: "Universidad Tecnológica Nacional (UTN)",
    about_card0_detail: "Currently enrolled · Argentina",
    about_card1_title: "Based in Argentina",
    about_card1_sub: "Open to remote opportunities worldwide",
    about_card2_title: "Full Stack Focus",
    about_card2_sub: "React / Next.js · Node.js · Spring Boot",

    projects_heading: "Projects",
    projects_view_details: "View details",
    projects_screenshots: "screenshots",
    projects_group_freelance: "Freelance work",
    projects_group_academic: "Academic projects",

    modal_features: "Features",
    modal_video: "Demo video",
    modal_stack: "Stack",
    modal_links: "Links",
    modal_repo: "Repository",
    modal_live: "Live demo",
    modal_production: "Live site",
    modal_internal: "Internal project",

    stack_heading: "Tech Stack",
    stack_cat_database: "Database",
    stack_cat_tools: "Tools",

    footer_label: "04. Contact",
    footer_heading: "Let's work together",
    footer_sub: "I'm looking for my first full-time role as a full stack developer. I also take on select freelance projects. Drop me a line.",
    footer_cta: "Send me an email",
    footer_rights: "© 2026 Bruno Liserre",
  },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "es",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "es" || saved === "en") {
      setLangState(saved);
      document.documentElement.setAttribute("lang", saved);
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
    document.documentElement.setAttribute("lang", l);
  };

  const t = (key: string) => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
