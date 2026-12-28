import type { Content } from './types';

export const es: Content = {
  meta: {
    title: 'Bautista Massanti · Desarrollador frontend',
    description: 'Portfolio de Bautista Massanti, desarrollador frontend. Interfaces con React, Next.js y TypeScript.',
  },
  nav: {
    skip: 'Saltar al contenido',
    label: 'Secciones',
    projects: 'Proyectos',
    experience: 'Experiencia',
    contact: 'Contacto',
    otherLanguage: 'English',
  },
  hero: {
    name: 'Bautista Massanti',
    line: 'Desarrollador frontend. Construyo interfaces con React, Next.js y TypeScript.',
    projects: 'Ver proyectos',
    cv: { label: 'CV en PDF', href: '/cv/Bautista_Massanti_CV_ES.pdf' },
  },
  projects: { title: 'Proyectos', readCase: 'Ver caso' },
  cases: {
    'motorsport-stats': {
      title: 'Motorsport Stats',
      summary: 'App Android con estadísticas de Fórmula 1, hecha con Kotlin y Jetpack Compose.',
      tags: ['Kotlin', 'Compose', 'Material 3'],
      link: { label: 'Ver código', href: 'https://github.com/bautistamasssanti/prog-mobile' },
    },
    zelmichat: {
      title: 'ZelmiChat',
      summary: 'Asistente de IA para docentes, en producción y con usuarios reales.',
      tags: ['Next.js', 'React', 'TypeScript'],
      link: { label: 'Ver sitio', href: 'https://zelmiralearning.com/' },
    },
    portfolio: {
      title: 'Este portfolio',
      summary: 'Del Figma al código: design system propio, tres paletas y un paisaje que reacciona al scroll.',
      tags: ['Next.js', 'CSS', 'Figma'],
      link: { label: 'Ver código', href: 'https://github.com/bautistamasssanti/portfolio' },
    },
  },
  more: {
    title: 'Más proyectos',
    items: [
      {
        title: 'E-commerce con microservicios',
        detail: 'Dos de las tres apps en React y los tests de punta a punta del inventario con Cypress.',
        date: '2024',
        href: 'https://github.com/aseca-group',
      },
      {
        title: 'Motor de juegos de mesa',
        detail: 'Un motor de reglas en Java que corre cuatro variantes de ajedrez y damas.',
        date: '2023',
        href: 'https://github.com/bautistamasssanti/chess-app',
      },
      { title: 'PicknDrive', detail: 'App de alquiler de autos. Coordiné a cuatro desarrolladores como PM y QA.', date: '2025' },
      { title: 'WallEats', detail: 'App de comida diseñada en equipo en Figma: investigación, pantallas y componentes.', date: '2024' },
    ],
  },
  background: {
    title: 'Experiencia y educación',
    items: [
      {
        title: 'Ingeniero de Software Front-End · Zelmira',
        detail: 'Chat principal, cambio de conversación y back-office de ZelmiChat, con Scrum y demos al cliente.',
        date: 'Feb - nov 2024',
      },
      {
        title: 'Ayudante ad honorem · Universidad Austral',
        detail: 'Clases prácticas y consultas de Microeconomía Aplicada.',
        date: 'Mar - jul 2026',
      },
      {
        title: 'Ingeniería Informática · Universidad Austral',
        detail: 'Cursada terminada. Graduación estimada: febrero de 2027.',
        date: '2027',
      },
    ],
  },
  stack: {
    title: 'Con qué trabajo',
    items: [
      'React', 'Next.js', 'TypeScript', 'JavaScript', 'CSS', 'Sass', 'Tailwind', 'Storybook', 'Cypress', 'Playwright',
      'Kotlin', 'Jetpack Compose', 'Figma', 'Claude Code',
    ],
  },
  contact: {
    title: '¿Hablamos?',
    line: 'Estoy disponible full time para puestos de frontend y mobile.',
    email: { label: 'Escribime', href: 'mailto:massantibautista@gmail.com' },
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/juan-bautista-massanti-almeida/' },
      { label: 'GitHub', href: 'https://github.com/bautistamasssanti' },
    ],
    footer: 'Diseñado en Figma y construido con Next.js y Claude Code.',
  },
  theme: {
    open: 'Cambiar colores',
    palette: 'Paleta',
    mode: 'Modo',
    palettes: { petroleo: 'Petróleo', papaya: 'Papaya', bosque: 'Bosque' },
    modes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
  },
};
