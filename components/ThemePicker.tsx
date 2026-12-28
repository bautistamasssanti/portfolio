'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import type { Content } from '@/content';
import { cookie } from '@/lib/shapes';
import { modes, palettes, setMode, setPalette, type Mode, type Palette } from '@/lib/theme';
import { Icon } from './Icon';
import css from './ThemePicker.module.css';

const shapes = { '--circle': cookie(0), '--cookie': cookie(3.5) } as CSSProperties;

export function ThemePicker({ t }: { t: Content['theme'] }) {
  const [palette, choosePalette] = useState<Palette>('petroleo');
  const [mode, chooseMode] = useState<Mode>('system');

  // El script del <head> ya aplicó lo guardado; acá solo se refleja en los controles.
  useEffect(() => {
    const { palette, theme } = document.documentElement.dataset;
    if (palette) choosePalette(palette as Palette);
    if (theme) chooseMode(theme as Mode);
  }, []);

  return (
    <div className={css.root}>
      <button type="button" className={css.button} popoverTarget="theme" aria-label={t.open}>
        <Icon name="palette" />
      </button>
      <div id="theme" popover="auto" className={css.panel} style={shapes}>
        <fieldset>
          <legend>{t.palette}</legend>
          {palettes.map(p => (
            <label key={p} className={css.palette}>
              <input
                type="radio"
                name="palette"
                checked={palette === p}
                onChange={() => {
                  choosePalette(p);
                  setPalette(p);
                }}
              />
              <span className={css.swatch} data-palette={p}>
                <Icon name="check" />
              </span>
              {t.palettes[p]}
            </label>
          ))}
        </fieldset>
        <fieldset className={css.modes}>
          <legend>{t.mode}</legend>
          {modes.map(m => (
            <label key={m} className={css.mode}>
              <input
                type="radio"
                name="mode"
                checked={mode === m}
                onChange={() => {
                  chooseMode(m);
                  setMode(m);
                }}
              />
              {t.modes[m]}
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
