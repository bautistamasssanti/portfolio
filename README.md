# Portfolio

Portfolio de Bautista Massanti, desarrollador frontend. En español (`/`) y en inglés (`/en`).

- **Paisaje:** formas dibujadas con código que se mueven con el scroll, solo con CSS.
- **Tres paletas** en claro y oscuro, con los colores del algoritmo de Material 3.
- **Accesibilidad:** axe revisa las seis combinaciones de color y cada historia de Storybook.
- **Dependencias de ejecución:** solo Next.js y React.

## Correrlo

```bash
npm install
npx playwright install chromium
npm run dev        # sitio, en localhost:3000
npm run storybook  # componentes, en localhost:6006
npm test           # compila y corre todas las pruebas
```

## Dónde está cada cosa

| Carpeta | Contenido |
|---|---|
| `content/` | Todos los textos, en los dos idiomas |
| `styles/tokens.css` | Colores, tipografía, espacios, formas y resortes |
| `components/` | Componentes con sus historias |
| `views/` | Páginas completas |
| `docs/superpowers/` | La spec y el plan con los que se construyó |

Diseñado en Figma y construido con [Claude Code](https://claude.com/claude-code).

Íconos: [Material Symbols](https://github.com/google/material-design-icons), de Google, con licencia Apache 2.0.
