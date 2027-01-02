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
  projects: { title: 'Proyectos', readCase: 'Ver caso', back: 'Volver a proyectos', others: 'Otros casos', previous: 'Caso anterior', next: 'Siguiente caso' },
  cases: {
    'motorsport-stats': {
      title: 'Motorsport Stats',
      summary: 'App Android con estadísticas de Fórmula 1, hecha con Kotlin y Jetpack Compose.',
      tags: ['Kotlin', 'Compose', 'Material 3'],
      links: [{ label: 'Ver código', href: 'https://github.com/bautistamasssanti/prog-mobile' }],
      facts: [
        { label: 'Rol', value: 'Único desarrollador' },
        { label: 'Fechas', value: 'Mar - jul 2025' },
        { label: 'Contexto', value: 'Materia de desarrollo mobile, Universidad Austral' },
        { label: 'Tecnologías', value: 'Kotlin, Jetpack Compose, Hilt, Room, Retrofit, Firebase' },
      ],
      sections: [
        {
          title: 'El problema',
          body: [
            'Quería obligarme a construir una app completa por mi cuenta, desde la interfaz hasta los datos. Elegí la Fórmula 1: temporadas, resultados de cada sesión, pilotos y equipos en un solo lugar.',
          ],
        },
        {
          title: 'Qué hice',
          body: [
            'Las pantallas en Jetpack Compose, con un tema propio de Material 3 en claro y oscuro. Por detrás, una arquitectura MVVM con inyección de dependencias en Hilt y el estado manejado con StateFlow y corrutinas.',
            'También el inicio de sesión con Firebase, la autenticación biométrica, los datos guardados en el teléfono con Room y los avisos programados de las sesiones.',
          ],
        },
        {
          title: 'De dónde salen las fotos',
          body: [
            'El trabajo tenía una restricción: no podíamos armar un backend. La app dependía entonces de servicios públicos, y Jolpica, la API de donde salen los resultados, no tiene imágenes.',
            'Mirando sus respuestas encontré la salida. Cada piloto y cada equipo traen el link a su artículo de Wikipedia, y con ese dato la app le pide la foto directamente a la API de Wikipedia.',
          ],
        },
        {
          title: 'El bug que apareció solo',
          body: [
            'Un año y medio después volví a abrir la app: las fotos no cargaban y la pantalla de la carrera quedaba en “Loading” para siempre. Mi código no había cambiado.',
            'Lo investigué con Claude Code. Wikipedia había empezado a rechazar a los programas que no se identifican. Y mi pantalla esperaba la foto sin límite de tiempo: si no llegaba, no mostraba nada más.',
            'En el camino apareció otro problema. Por dos redirecciones, cada pedido de datos eran en realidad tres, y la API de resultados permite cuatro por segundo. En mi prueba fallaban 8 de 18 pedidos. Con las direcciones corregidas no falló ninguno de 27.',
          ],
        },
        {
          title: 'Qué aprendí',
          body: [
            'Un servicio externo puede cambiar en cualquier momento, así que la app tiene que mostrar algo útil aunque una parte falle.',
            'Después sumé una caché con ayuda de Claude Code. Un recorrido por el inicio, una temporada y dos carreras pasó de 28 pedidos a 15, y a ninguno al repetirlo. Lo próximo es ampliar los tests automáticos, que hoy cubren los pedidos de datos y la barra de navegación.',
          ],
        },
      ],
      image: {
        src: '/shots/motorsport-stats.webp',
        alt: 'Resultados de una carrera en la app: posición, piloto, equipo, tiempo, vuelta más rápida y puntos.',
        width: 720,
        height: 742,
      },
    },
    zelmichat: {
      title: 'ZelmiChat',
      summary: 'Asistente de IA para docentes, en producción y con usuarios reales.',
      tags: ['Next.js', 'React', 'TypeScript'],
      links: [{ label: 'Ver sitio', href: 'https://zelmiralearning.com/' }],
      facts: [
        { label: 'Rol', value: 'Desarrollador frontend' },
        { label: 'Fechas', value: 'Feb - nov 2024' },
        { label: 'Equipo', value: '2 personas en frontend y 4 en backend' },
        { label: 'Tecnologías', value: 'Next.js, React, TypeScript, Sass, NextAuth' },
      ],
      sections: [
        {
          title: 'El problema',
          body: [
            'ZelmiChat es un asistente de IA que ayuda a los docentes a adaptar el contenido a sus estudiantes. Está en producción y tiene usuarios reales.',
            'Lo construimos para Zelmira, una empresa real, durante todo el año académico, dentro de la materia Laboratorio III de la Universidad Austral.',
          ],
        },
        {
          title: 'Qué hice',
          body: [
            'El chat principal, el cambio entre conversaciones y el back-office de administración, integrados con la API del backend. También el inicio de sesión y la lectura de PDF dentro de la app.',
            'Además participé en la arquitectura inicial, planifiqué el trabajo de frontend con Scrum y presenté las demos al cliente.',
          ],
        },
        {
          title: 'Decisiones',
          body: [
            'Armé los componentes por composición (Compound Components), con el estado compartido en React Context. Cada pantalla combina las piezas que necesita, en lugar de sumarle opciones a un componente gigante.',
            'Los estilos se pensaron primero para celular, con módulos de Sass, y diseñé en Figma componentes del chatbot y del back-office.',
          ],
        },
        {
          title: 'Qué aprendí',
          body: [
            'A trabajar en un producto que usa gente real: estimar, coordinar con backend antes de escribir código y mostrarle avances a un cliente.',
          ],
        },
      ],
    },
    'calendar-widget': {
      title: 'Widget de calendario',
      summary: 'Un widget nativo para Android que responde cada toque en 11 ms, sin salir de la pantalla de inicio.',
      tags: ['Kotlin', 'RemoteViews', 'Material 3'],
      links: [{ label: 'Ver código', href: 'https://github.com/bautistamasssanti/calendar-widget' }],
      facts: [
        { label: 'Rol', value: 'Dirección, decisiones de producto y pruebas en el teléfono' },
        { label: 'Fechas', value: 'Ene 2027' },
        { label: 'Proceso', value: 'Programado con Claude Code' },
        { label: 'Tecnologías', value: 'Kotlin, RemoteViews, CalendarContract, JUnit, GitHub Actions' },
      ],
      sections: [
        {
          title: 'El problema',
          body: [
            'El widget de calendario que usaba abría una ventana a pantalla completa cada vez que tocaba algo, y no combinaba con el resto de mi inicio. Quería elegir un día, cambiar de mes y leer un evento sin salir del widget.',
          ],
        },
        {
          title: 'La primera versión era lenta',
          body: [
            'La hice dentro de la app de Claude. Funcionaba, pero cada toque se sentía demorado. La optimizamos para que dibujara mucho menos, y no alcanzó: cada toque tenía que pasar por una app que yo no podía cambiar. Por eso la rehíce como app nativa.',
          ],
        },
        {
          title: 'Decisiones',
          body: [
            'La pantalla de inicio dibuja el widget desde otro proceso, así que importa cuánto se le manda. Al elegir un día solo viajan dos celdas y la lista de eventos. Los meses vecinos ya están en memoria.',
            'La app lee los calendarios sincronizados en el teléfono. No usa internet y pide un solo permiso, el de lectura. Para crear o editar un evento abre Google Calendar.',
          ],
        },
        {
          title: 'El resultado',
          body: [
            'En mi Pixel 9, la mediana de 50 toques es de 11 ms. Cuenta desde que la app recibe el toque hasta que envía el cambio; no incluye lo que tarda la pantalla en dibujarlo.',
          ],
        },
        {
          title: 'Qué aprendí',
          body: [
            'Que antes de optimizar conviene saber dónde está el límite. Y que los tests no alcanzan: pasaban todos, y aun así, al agrandar el widget con un día abierto, desaparecía el mes. Apareció al probarlo en un emulador, y ahora tiene su propio test.',
          ],
        },
      ],
      image: {
        src: '/shots/calendar-widget.webp',
        alt: 'El widget con enero de 2027, puntos en los días con eventos y la lista del día elegido, con el evento en curso resaltado.',
        width: 720,
        height: 905,
      },
    },
    portfolio: {
      title: 'Este portfolio',
      summary: 'Del Figma al código: design system propio, tres paletas y un paisaje que reacciona al scroll.',
      tags: ['Next.js', 'CSS', 'Figma'],
      links: [
        { label: 'Ver código', href: 'https://github.com/bautistamasssanti/portfolio' },
        { label: 'Ver Storybook', href: '/storybook/index.html' },
      ],
      facts: [
        { label: 'Rol', value: 'Dirección, decisiones de diseño y revisión' },
        { label: 'Fechas', value: 'Dic 2026' },
        { label: 'Proceso', value: 'Diseñado y programado con Claude Code' },
        { label: 'Tecnologías', value: 'Next.js, React, TypeScript, CSS, Storybook, Playwright' },
      ],
      sections: [
        {
          title: 'El problema',
          body: [
            'Un portfolio de frontend tiene que mostrar el trabajo y, a la vez, ser una muestra. Quería uno liviano, accesible y que no pareciera una plantilla.',
          ],
        },
        {
          title: 'Qué hice',
          body: [
            'Trabajé con Claude Code de punta a punta. Yo definí qué construir, elegí entre alternativas y revisé cada etapa; Claude Code armó los tableros y escribió la mayor parte del código.',
            'Empezamos por un design system chico en Figma, basado en Material 3 Expressive, y por el inicio en celular, tablet y escritorio. Recién con eso aprobado pasamos a programar, con las pruebas antes que cada parte.',
          ],
        },
        {
          title: 'Decisiones',
          body: [
            'El paisaje de la portada son formas dibujadas con código, sin imágenes. Por eso cambia con la paleta, y se mueve con una animación de CSS atada al scroll, sin JavaScript. Si pediste menos movimiento en tu dispositivo, queda quieto.',
            'Cada color es una variable con un valor claro y otro oscuro. Son tres paletas por dos modos, y las pruebas revisan la accesibilidad de las seis combinaciones.',
          ],
        },
        {
          title: 'Qué aprendí',
          body: [
            'Las pruebas automáticas no ven todo. Ninguna avisó que una colina tapaba un botón en pantallas chicas: se vio en las capturas. Por eso cada cambio pasa por las dos cosas.',
          ],
        },
      ],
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
        title: 'Concurrencia en Rust',
        detail: 'Un pool de hilos y dos colas, con y sin bloqueos. La segunda fue más rápida en 20 de 21 mediciones.',
        date: '2025',
      },
      {
        title: 'Motor de juegos de mesa',
        detail: 'Un motor de reglas en Java que corre cuatro variantes de ajedrez y damas.',
        date: '2023',
        href: 'https://github.com/bautistamasssanti/chess-app',
      },
      {
        title: 'Bid4Wheels',
        detail: 'Subastas de autos en React con Redux Toolkit: el inicio, el perfil y la pantalla de subasta ganada.',
        date: '2023',
        href: 'https://github.com/Bid4Wheels',
      },
      { title: 'PicknDrive', detail: 'App de alquiler de autos. Coordiné a cuatro desarrolladores como PM y QA.', date: '2025' },
      { title: 'WallEats', detail: 'App de comida diseñada en equipo en Figma: investigación, pantallas y componentes.', date: '2024' },
    ],
  },
  data: {
    title: 'Análisis de datos',
    items: [
      {
        title: '¿Y si la Fórmula 1 repartiera otros puntos?',
        detail: 'Campeonatos recalculados con tres sistemas de puntaje en Power BI, con el Senna contra Prost de 1988 como caso. En grupo con Marcos Lambertini. La presentación es una versión modificada: las fotos y los logos se reemplazaron por ilustraciones para respetar los derechos de autor.',
        date: '2024',
        link: { label: 'Ver presentación (PDF)', href: '/slides/formula-1.pdf' },
      },
      {
        title: 'Encuesta Nacional de Uso del Tiempo',
        detail: 'De los jóvenes que no estudiaron ni trabajaron en un empleo el día relevado, 8 de cada 10 hicieron trabajo no pago, sobre todo en su casa. Con Python y pandas, en grupo con Marcos Lambertini.',
        date: '2024',
        link: { label: 'Ver presentación (PDF)', href: '/slides/uso-del-tiempo.pdf' },
      },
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
  certifications: {
    title: 'Certificaciones',
    items: [
      {
        title: 'Develop Serverless Applications on Cloud Run',
        detail: 'Skill badge de Google Skills.',
        date: '2026',
        href: 'https://www.credly.com/badges/efbba32f-9783-4e57-ad39-9c3832541c4b/public_url',
      },
      {
        title: 'Build a Secure Google Cloud Network',
        detail: 'Skill badge de Google Skills.',
        date: '2026',
        href: 'https://www.credly.com/badges/62afc32a-5563-4fc2-8f98-c948f9ecc6fc/public_url',
      },
      {
        title: 'Cloud Architecting',
        detail: 'Training badge de AWS Academy.',
        date: '2025',
        href: 'https://www.credly.com/badges/9b509a22-d5e8-44ee-850c-727d1f146699/public_url',
      },
      { title: 'Certificate of Proficiency in English (C2)', detail: 'Cambridge English.', date: '2019' },
    ],
  },
  stack: {
    title: 'Con qué trabajo',
    items: [
      'React', 'Next.js', 'TypeScript', 'JavaScript', 'CSS', 'Sass', 'Tailwind', 'Storybook', 'Cypress', 'Playwright',
      'Kotlin', 'Jetpack Compose', 'Python', 'Power BI', 'Figma', 'Claude Code',
    ],
  },
  contact: {
    title: 'Contacto',
    line: 'Estoy disponible full time para puestos de frontend y mobile.',
    email: { label: 'Escribime', href: 'mailto:massantibautista@gmail.com' },
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/juan-bautista-massanti-almeida/' },
      { label: 'GitHub', href: 'https://github.com/bautistamasssanti' },
    ],
    footer: 'Diseñado en Figma y construido con Next.js y Claude Code.',
    storybook: { label: 'Ver los componentes de este portfolio en Storybook', href: '/storybook/index.html' },
  },
  notFound: { line: 'Esta página no existe o cambió de lugar.', home: 'Ir al inicio' },
  theme: {
    open: 'Cambiar colores',
    palette: 'Paleta',
    mode: 'Modo',
    palettes: { petroleo: 'Petróleo', papaya: 'Papaya', bosque: 'Bosque' },
    modes: { system: 'Sistema', light: 'Claro', dark: 'Oscuro' },
  },
};
