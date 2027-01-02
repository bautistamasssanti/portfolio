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
  projects: { title: 'Projects', readCase: 'Read case', back: 'Back to projects', others: 'Other cases', previous: 'Previous case', next: 'Next case' },
  cases: {
    'motorsport-stats': {
      title: 'Motorsport Stats',
      summary: 'An Android app for Formula 1 stats, built with Kotlin and Jetpack Compose.',
      tags: es.cases['motorsport-stats'].tags,
      links: [{ label: 'See code', href: es.cases['motorsport-stats'].links[0].href }],
      facts: [
        { label: 'Role', value: 'Sole developer' },
        { label: 'Dates', value: 'Mar - Jul 2025' },
        { label: 'Context', value: 'Mobile development course, Universidad Austral' },
        { label: 'Tech', value: 'Kotlin, Jetpack Compose, Hilt, Room, Retrofit, Firebase' },
      ],
      sections: [
        {
          title: 'The problem',
          body: [
            'I wanted to push myself to build a complete app on my own, from the interface to the data. I chose Formula 1: seasons, session results, drivers and teams in one place.',
          ],
        },
        {
          title: 'What I did',
          body: [
            'The screens in Jetpack Compose, with a custom Material 3 theme in light and dark. Behind them, an MVVM architecture with Hilt for dependency injection and state handled with StateFlow and coroutines.',
            'Also Firebase sign-in, biometric authentication, on-device data with Room and scheduled session notifications.',
          ],
        },
        {
          title: 'Where the photos come from',
          body: [
            'The assignment had one restriction: we could not build a backend. So the app relied on public services, and Jolpica, the API behind the results, has no images.',
            'I found the way out in its responses. Every driver and team comes with a link to their Wikipedia article, and the app uses it to request the photo straight from the Wikipedia API.',
          ],
        },
        {
          title: 'The bug that showed up by itself',
          body: [
            'A year and a half later I opened the app again: photos did not load and the race screen was stuck on “Loading” forever. My code had not changed.',
            'I investigated it with Claude Code. Wikipedia had started rejecting programs that do not identify themselves. And my screen waited for the photo with no time limit: if it never arrived, nothing else was shown.',
            'Another problem came up along the way. Because of two redirects, each data request was really three, and the results API allows four per second. In my test, 8 out of 18 requests failed. With the addresses fixed, none out of 27 did.',
          ],
        },
        {
          title: 'What I learned',
          body: [
            'An external service can change at any time, so the app has to show something useful even when one part fails.',
            'I later added a cache with help from Claude Code. A tour of the home screen, one season and two races went from 28 requests to 15, and to none when repeated. Next up is extending the automated tests, which today cover the data requests and the navigation bar.',
          ],
        },
      ],
      image: {
        ...es.cases['motorsport-stats'].image!,
        alt: 'Race results in the app: position, driver, team, time, fastest lap and points.',
      },
    },
    zelmichat: {
      title: 'ZelmiChat',
      summary: 'An AI assistant for teachers, in production with real users.',
      tags: es.cases.zelmichat.tags,
      links: [{ label: 'Visit site', href: es.cases.zelmichat.links[0].href }],
      facts: [
        { label: 'Role', value: 'Frontend developer' },
        { label: 'Dates', value: 'Feb - Nov 2024' },
        { label: 'Team', value: '2 people on frontend and 4 on backend' },
        { label: 'Tech', value: 'Next.js, React, TypeScript, Sass, NextAuth' },
      ],
      sections: [
        {
          title: 'The problem',
          body: [
            'ZelmiChat is an AI assistant that helps teachers adapt content to their students. It is in production, with real users.',
            'We built it for Zelmira, a real company, over the whole academic year, as part of the Laboratorio III course at Universidad Austral.',
          ],
        },
        {
          title: 'What I did',
          body: [
            'The main chat, conversation switching and the admin back office, integrated with the backend API. Also sign-in and reading PDFs inside the app.',
            'I also took part in the initial architecture, planned the frontend work with Scrum and ran the client demos.',
          ],
        },
        {
          title: 'Decisions',
          body: [
            'I built the components through composition (Compound Components), with shared state in React Context. Each screen combines the pieces it needs instead of adding options to one giant component.',
            'Styles were mobile-first, with Sass modules, and I designed chatbot and back-office components in Figma.',
          ],
        },
        {
          title: 'What I learned',
          body: [
            'How to work on a product that real people use: estimating, agreeing with backend before writing code and showing progress to a client.',
          ],
        },
      ],
    },
    'calendar-widget': {
      title: 'Calendar widget',
      summary: 'A native Android widget that responds to each tap in 11 ms, without leaving the home screen.',
      tags: es.cases['calendar-widget'].tags,
      links: [{ label: 'See code', href: es.cases['calendar-widget'].links[0].href }],
      facts: [
        { label: 'Role', value: 'Direction, product decisions and testing on the phone' },
        { label: 'Dates', value: 'Jan 2027' },
        { label: 'Process', value: 'Coded with Claude Code' },
        { label: 'Tech', value: 'Kotlin, RemoteViews, CalendarContract, JUnit, GitHub Actions' },
      ],
      sections: [
        {
          title: 'The problem',
          body: [
            'The calendar widget I used opened a full-screen window every time I tapped something, and it did not match the rest of my home screen. I wanted to pick a day, change months and read an event without leaving the widget.',
          ],
        },
        {
          title: 'The first version was slow',
          body: [
            'I built it inside the Claude app. It worked, but every tap felt delayed. We optimized it to draw much less, and that was not enough: each tap had to go through an app I could not change. So I rebuilt it as a native app.',
          ],
        },
        {
          title: 'Decisions',
          body: [
            'The home screen draws the widget from another process, so what matters is how much you send it. Picking a day sends only two cells and the event list. Neighboring months are already in memory.',
            'The app reads the calendars synced on the phone. It does not use the internet and asks for a single permission, to read them. Creating or editing an event opens Google Calendar.',
          ],
        },
        {
          title: 'The result',
          body: [
            'On my Pixel 9, the median of 50 taps is 11 ms. That runs from the app receiving the tap to sending the change; it does not include the time the screen takes to draw it.',
          ],
        },
        {
          title: 'What I learned',
          body: [
            'To find out where the limit is before optimizing. And that tests are not enough: they all passed, and still, enlarging the widget with a day open made the month disappear. Trying it on an emulator revealed it, and now it has its own test.',
          ],
        },
      ],
      image: {
        ...es.cases['calendar-widget'].image!,
        alt: 'The widget showing January 2027 in Spanish, with dots on days with events and the list for the selected day, where the current event is highlighted.',
      },
    },
    portfolio: {
      title: 'This portfolio',
      summary: 'From Figma to code: its own design system, three palettes and a landscape that reacts to scrolling.',
      tags: es.cases.portfolio.tags,
      links: [
        { label: 'See code', href: es.cases.portfolio.links[0].href },
        { label: 'See Storybook', href: es.cases.portfolio.links[1].href },
      ],
      facts: [
        { label: 'Role', value: 'Direction, design decisions and review' },
        { label: 'Dates', value: 'Dec 2026' },
        { label: 'Process', value: 'Designed and coded with Claude Code' },
        { label: 'Tech', value: 'Next.js, React, TypeScript, CSS, Storybook, Playwright' },
      ],
      sections: [
        {
          title: 'The problem',
          body: [
            'A frontend portfolio has to show the work and be a sample of it at the same time. I wanted one that was light, accessible and did not look like a template.',
          ],
        },
        {
          title: 'What I did',
          body: [
            'I worked with Claude Code from start to finish. I defined what to build, chose between alternatives and reviewed every stage; Claude Code put the boards together and wrote most of the code.',
            'We started with a small design system in Figma, based on Material 3 Expressive, and the home page on mobile, tablet and desktop. Only once that was approved did we start coding, with tests written before each part.',
          ],
        },
        {
          title: 'Decisions',
          body: [
            'The landscape on the home page is made of shapes drawn in code, with no images. That is why it changes with the palette, and it moves with a CSS animation tied to scrolling, without JavaScript. If your device asks for reduced motion, it stays still.',
            'Every color is a variable with a light and a dark value. That makes three palettes in two modes, and the tests check accessibility in all six combinations.',
          ],
        },
        {
          title: 'What I learned',
          body: [
            'Automated tests do not see everything. None of them noticed a hill covering a button on small screens: the screenshots did. That is why every change goes through both.',
          ],
        },
      ],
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
        title: 'Concurrency in Rust',
        detail: 'A thread pool and two queues, blocking and lock-free. The lock-free one was faster in 20 of 21 runs.',
        date: '2025',
      },
      {
        title: 'Board game engine',
        detail: 'A rules engine in Java that runs four variants of chess and checkers.',
        date: '2023',
        href: es.more.items[2].href,
      },
      {
        title: 'Bid4Wheels',
        detail: 'Car auctions in React with Redux Toolkit: the home page, the profile and the auction-won screen.',
        date: '2023',
        href: es.more.items[3].href,
      },
      { title: 'PicknDrive', detail: 'A car rental app. I coordinated four developers as PM and QA.', date: '2025' },
      { title: 'WallEats', detail: 'A food app designed as a team in Figma: research, screens and components.', date: '2024' },
    ],
  },
  data: {
    title: 'Data analysis',
    items: [
      {
        title: 'What if Formula 1 awarded different points?',
        detail: 'Championships recalculated under three points systems in Power BI, with Senna against Prost in 1988 as the case study. Group work with Marcos Lambertini. The slides are a modified version: photos and logos were replaced with illustrations to respect copyright.',
        date: '2024',
        link: { label: 'View slides (PDF, in Spanish)', href: '/slides/formula-1.pdf' },
      },
      {
        title: 'National Time Use Survey of Argentina',
        detail: 'Of the young people who neither studied nor worked a job on the survey day, 8 in 10 did unpaid work, mostly at home. With Python and pandas, as group work with Marcos Lambertini.',
        date: '2024',
        link: { label: 'View slides (PDF, in Spanish)', href: '/slides/uso-del-tiempo.pdf' },
      },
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
  certifications: {
    title: 'Certifications',
    items: [
      { ...es.certifications.items[0], detail: 'Google Skills skill badge.' },
      { ...es.certifications.items[1], detail: 'Google Skills skill badge.' },
      { ...es.certifications.items[2], detail: 'AWS Academy training badge.' },
      es.certifications.items[3],
    ],
  },
  stack: { title: 'What I work with', items: es.stack.items },
  contact: {
    title: 'Contact',
    line: 'I am available full time for frontend and mobile roles.',
    email: { label: 'Email me', href: es.contact.email.href },
    links: es.contact.links,
    footer: 'Designed in Figma and built with Next.js and Claude Code.',
    storybook: { label: 'See this portfolio’s components in Storybook (in Spanish)', href: es.contact.storybook.href },
  },
  notFound: { line: 'This page does not exist or has moved.', home: 'Go to home' },
  theme: {
    open: 'Change colors',
    palette: 'Palette',
    mode: 'Mode',
    palettes: { petroleo: 'Petrol', papaya: 'Papaya', bosque: 'Forest' },
    modes: { system: 'System', light: 'Light', dark: 'Dark' },
  },
};
