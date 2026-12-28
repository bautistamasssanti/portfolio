import { es } from './es';
import type { Content } from './types';

export const en: Content = {
  meta: {
    title: 'Bautista Massanti · Frontend developer',
    description: 'Portfolio of Bautista Massanti, frontend developer. Interfaces built with React, Next.js and TypeScript.',
  },
  nav: {
    skip: 'Skip to content',
    label: 'Sections',
    projects: 'Projects',
    experience: 'Experience',
    contact: 'Contact',
    otherLanguage: 'Español',
  },
  hero: {
    name: es.hero.name,
    line: 'Frontend developer. I build interfaces with React, Next.js and TypeScript.',
    projects: 'See projects',
    cv: { label: 'CV as PDF', href: '/cv/Bautista_Massanti_CV_EN.pdf' },
  },
  projects: { title: 'Projects', readCase: 'Read case' },
  cases: {
    'motorsport-stats': {
      title: 'Motorsport Stats',
      summary: 'An Android app for Formula 1 stats, built with Kotlin and Jetpack Compose.',
      tags: es.cases['motorsport-stats'].tags,
      link: { label: 'See code', href: es.cases['motorsport-stats'].link.href },
    },
    zelmichat: {
      title: 'ZelmiChat',
      summary: 'An AI assistant for teachers, in production with real users.',
      tags: es.cases.zelmichat.tags,
      link: { label: 'Visit site', href: es.cases.zelmichat.link.href },
    },
    portfolio: {
      title: 'This portfolio',
      summary: 'From Figma to code: its own design system, three palettes and a landscape that reacts to scrolling.',
      tags: es.cases.portfolio.tags,
      link: { label: 'See code', href: es.cases.portfolio.link.href },
    },
  },
  more: {
    title: 'More projects',
    items: [
      {
        title: 'Microservices e-commerce',
        detail: 'Two of the three React apps, plus the end-to-end inventory tests in Cypress.',
        date: '2024',
        href: es.more.items[0].href,
      },
      {
        title: 'Board game engine',
        detail: 'A rules engine in Java that runs four variants of chess and checkers.',
        date: '2023',
        href: es.more.items[1].href,
      },
      { title: 'PicknDrive', detail: 'A car rental app. I coordinated four developers as PM and QA.', date: '2025' },
      { title: 'WallEats', detail: 'A food app designed as a team in Figma: research, screens and components.', date: '2024' },
    ],
  },
  background: {
    title: 'Experience and education',
    items: [
      {
        title: 'Front-End Software Engineer · Zelmira',
        detail: 'Main chat, conversation switching and back office of ZelmiChat, with Scrum and client demos.',
        date: 'Feb - Nov 2024',
      },
      {
        title: 'Teaching assistant, ad honorem · Universidad Austral',
        detail: 'Practice classes and student questions for Applied Microeconomics.',
        date: 'Mar - Jul 2026',
      },
      {
        title: 'Software Engineering degree · Universidad Austral',
        detail: 'Coursework completed. Expected graduation: February 2027.',
        date: '2027',
      },
    ],
  },
  stack: { title: 'What I work with', items: es.stack.items },
  contact: {
    title: 'Shall we talk?',
    line: 'I am available full time for frontend and mobile roles.',
    email: { label: 'Email me', href: es.contact.email.href },
    links: es.contact.links,
    footer: 'Designed in Figma and built with Next.js and Claude Code.',
  },
  theme: {
    open: 'Change colors',
    palette: 'Palette',
    mode: 'Mode',
    palettes: { petroleo: 'Petrol', papaya: 'Papaya', bosque: 'Forest' },
    modes: { system: 'System', light: 'Light', dark: 'Dark' },
  },
};
