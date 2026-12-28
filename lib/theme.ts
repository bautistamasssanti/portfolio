export const palettes = ['petroleo', 'papaya', 'bosque'] as const;
export const modes = ['system', 'light', 'dark'] as const;
export type Palette = (typeof palettes)[number];
export type Mode = (typeof modes)[number];

/** Corre en el <head>, antes de pintar, para que la elección guardada no parpadee. */
export const themeScript = `(()=>{const d=document.documentElement.dataset;d.js='';try{const p=localStorage.palette,m=localStorage.mode;if(${JSON.stringify(palettes)}.includes(p))d.palette=p;if(m==='light'||m==='dark')d.theme=m}catch{}})()`;

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Almacenamiento bloqueado: la elección vale para esta visita.
  }
};

export function setPalette(palette: Palette) {
  document.documentElement.dataset.palette = palette;
  save('palette', palette);
}

export function setMode(mode: Mode) {
  const { dataset } = document.documentElement;
  if (mode === 'system') delete dataset.theme;
  else dataset.theme = mode;
  save('mode', mode);
}
