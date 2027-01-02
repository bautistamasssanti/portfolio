# Portfolio de Bautista Massanti: spec

Fecha: 2026-12-28. Estado: aprobada.

## 1. Objetivo

Un link para CVs y formularios que muestre trabajo propio, no solo repos. La página misma es una muestra de frontend: design system propio, tres paletas, claro y oscuro, y un paisaje que se mueve al hacer scroll.

**Está bien si:**
- Quien recluta entiende en menos de un minuto quién es Bautista, qué hizo y cómo contactarlo.
- Funciona en celular, tablet y escritorio, en español e inglés.
- Cada dato coincide con su perfil y puede defenderse en una entrevista.

**Diseño de referencia:** [Figma](https://www.figma.com/design/PcHUlF6jlE1GiKHVTmUZDO/Untitled?node-id=19-140). Si esta spec y el Figma difieren en lo visual, vale el Figma.

## 2. Alcance

**Primera versión:** inicio, tres casos, Storybook público del design system, dos idiomas, cambio de paleta y modo, CV descargable.

**Afuera:** blog, CMS, base de datos, formulario de contacto, analítica y elección libre de color (idea para después de publicar).

**Privacidad:** el repo es público. Ni el sitio, ni los PDF, ni el código, ni estos documentos incluyen teléfono, datos de otras personas o proyectos que no son públicos. La lista concreta se guarda fuera del repo.

## 3. Páginas

| Página | Español | Inglés |
|---|---|---|
| Inicio | `/` | `/en` |
| Caso | `/proyectos/[slug]` | `/en/projects/[slug]` |
| Storybook | `/storybook` | el mismo |
| 404 | en los dos idiomas | la misma |

Slugs, iguales en ambos idiomas: `motorsport-stats`, `zelmichat`, `calendar-widget`, `portfolio`.

### Inicio, en orden
1. **Barra superior** fija. Escritorio: nombre, Proyectos, Experiencia, Contacto, paleta e idioma. Celular: nombre, paleta e idioma.
2. **Portada** con el paisaje, nombre, una frase, "Ver proyectos" y "CV en PDF".
3. **Proyectos:** tres tarjetas. En una columna, dos o tres según el ancho.
4. **Más proyectos:** e-commerce con microservicios, motor de juegos de mesa, PicknDrive y WallEats. Solo los dos primeros llevan link a GitHub.
5. **Experiencia y educación:** Zelmira, ayudantía ad honorem y carrera.
6. **Con qué trabajo:** chips de tecnologías.
7. **Contacto:** correo, LinkedIn y GitHub.

Los textos en español son los del Figma. Los de inglés se escriben con el mismo contenido, no como traducción literal.

### Caso
Una columna de lectura con: título, resumen, ficha (rol, fechas, equipo, tecnologías), links y secciones cortas: el problema, qué hice, decisiones y qué aprendí. Cierra con el link al caso siguiente. No tiene diseño en Figma: se arma con los mismos componentes y se revisa en el navegador.

- **Motorsport Stats:** app Android de F1, único autor. MVVM, Hilt, Room, notificaciones programadas y biometría. Incluye la historia del bug de 2025: Wikipedia empezó a bloquear clientes sin identificar, la pantalla esperaba la foto sin límite y cada pedido a la API de F1 se triplicaba por redirecciones. Se aclara que el diagnóstico se hizo con Claude Code.
- **ZelmiChat:** chat principal, cambio de conversación y back-office, en un equipo de 2 frontend y 4 backend. Se aclara que fue un proyecto con una empresa real dentro de la materia Laboratorio III (Universidad Austral). Componentes compuestos, Context y Hooks, diseño adaptable. Texto y link a zelmiralearning.com, sin capturas.
- **Este portfolio:** del Figma al código. Variables, paletas, paisaje y accesibilidad. Se aclara qué hizo Bautista y qué se construyó con Claude Code.

### Storybook
El catálogo público del design system, en español. Una historia por componente con sus variantes y estados, más "Fundamentos": color, tipografía, espacio y forma, y movimiento. La barra permite cambiar paleta y modo, y cada historia muestra el control de accesibilidad. Se publica con el sitio y se enlaza desde el pie y desde el caso de este portfolio.

## 4. Diseño

- **Base:** Material 3 Expressive hecho a mano en CSS. Sin librería de componentes.
- **Componentes:** botón, botón de ícono, chip, tarjeta de proyecto, ítem de lista, selector de paleta y barra superior.
- **Tipografía:** Roboto Flex, servida desde el propio sitio, solo con los ejes de peso y tamaño óptico.
- **Movimiento:** tres resortes de Material 3 Expressive convertidos a `linear()`: espacial rápido (0,6 / 800), espacial (0,8 / 380) y efectos (1,0 / 1600). Al presionar, los botones pasan de píldora a esquinas de 12 px.
- **Foco:** anillo visible de 3 px. Áreas táctiles de 48 px como mínimo.

### Paleta y modo
- **Paletas:** Petróleo (por defecto), Papaya y Bosque. **Modos:** sistema (por defecto), claro y oscuro.
- `<html data-palette>` elige la paleta. `<html data-theme>` existe solo si el visitante forzó claro u oscuro.
- Cada color se define con `light-dark(claro, oscuro)`. En modo sistema el navegador resuelve solo, sin JavaScript.
- Requiere Chrome y Edge 123, Safari 17.5 o Firefox 120. En navegadores anteriores se ve Petróleo claro.
- La elección se guarda en `localStorage` y un script corto en `<head>` la aplica antes de dibujar. Un valor desconocido o un `localStorage` bloqueado dejan los valores por defecto, sin error.
- **Selector:** `popover` nativo con dos grupos de `radio` nativos. Se maneja con teclado y se cierra con Escape.
- Sin JavaScript, la página se lee completa con Petróleo y el modo del sistema, y el selector no se muestra.

### Paisaje
- Cielo, sol y cinco colinas con árboles redondeados, en SVG escrito en la página. Los colores son variables: cambian con la paleta y el modo.
- Cada capa se mueve con `animation-timeline: scroll(root)` y solo anima `transform`. Retraso por capa, de atrás hacia adelante: 0,82 / 0,66 / 0,48 / 0,28 / 0; sol 0,90; texto 0,55. El recorrido es el primer alto de pantalla.
- El contenido sube por encima como una hoja con esquinas de 48 px.
- Queda quieto si el navegador no lo soporta o si la persona pidió reducir el movimiento.
- Es decorativo: los lectores de pantalla lo ignoran.

## 5. Técnica

- **Next.js (App Router), TypeScript y CSS Modules.** Todas las páginas se generan al compilar. Sin dependencias de ejecución aparte de Next y React. Storybook es solo de desarrollo: no suma peso a las páginas.
- **Dos layouts raíz**, uno por idioma, para que `<html lang>` sea correcto desde el servidor.
- **Componentes de servidor por defecto.** El único de cliente es el selector de paleta.

| Unidad | Responsabilidad |
|---|---|
| `content/es.ts`, `content/en.ts` | Todos los textos y datos. Comparten un tipo: si falta una traducción, no compila |
| `styles/tokens.css` | Colores de las tres paletas, espacio, radios, tipografía y resortes |
| `lib/theme.ts` | Valores válidos, script inicial y guardado de la elección |
| `components/` | Los siete componentes y el paisaje, cada uno con su CSS y su historia |
| `.storybook/` | Configuración del catálogo. Usa los mismos tokens y componentes que el sitio |
| `app/` | Rutas y metadatos. Sin textos ni colores propios |

- **Idiomas:** el botón de idioma es un link a la misma página en el otro idioma. Sin redirección automática según el navegador.
- **Buscadores y redes:** título y descripción por página, `hreflang`, mapa del sitio, ícono y una imagen para compartir por idioma.
- **Imágenes:** Motorsport Stats usa capturas del emulador con la versión corregida de la app, sin la barra de estado. Se evitan las que tienen fotos o mapas de Wikipedia; si alguna se usa, lleva autor y licencia. ZelmiChat y el portfolio usan composiciones con las formas del paisaje.
- **CV:** un PDF por idioma, sin teléfono ni contacto de referencias. Se genera desde la plantilla actual y se copia a `public/`.

## 6. Verificación

Playwright con axe, contra la versión de producción:
1. Todas las páginas responden en los dos idiomas, con `lang` correcto y sin errores en consola.
2. axe sin faltas en inicio y un caso, en las seis combinaciones de paleta y modo, y en cada historia de Storybook en claro y oscuro.
3. La elección de paleta y modo sobrevive a una recarga. El modo sistema sigue al dispositivo.
4. Sin desborde horizontal a 320, 390, 768 y 1440 px.
5. Con movimiento reducido, el paisaje no se anima.
6. El cambio de idioma lleva a la página equivalente y los links internos existen.
7. Ni el sitio compilado ni el texto de los PDF contienen números de teléfono. La lista privada de nombres se controla a mano antes de publicar, desde fuera del repo.

**Rendimiento en celular (Lighthouse):** 95 o más en rendimiento, 100 en accesibilidad y desplazamiento visual menor a 0,1.

Las pruebas corren en GitHub Actions en cada push. A mano se revisan los links externos, Safari en iPhone y cada dato contra el perfil.

## 7. Publicación

Repo público en GitHub y proyecto en Vercel conectado a `main`. URL prevista: `bautistamassanti.vercel.app`, que hoy responde 404 y se confirma al crear el proyecto. Bautista inicia sesión en GitHub y Vercel. Nada se publica sin su aprobación.
