import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import css from './Foundations.module.css';

const meta = { title: 'Fundamentos' } satisfies Meta;
export default meta;
type Story = StoryObj;

const pairs = [
  ['primary', 'on-primary'], ['primary-container', 'on-primary-container'], ['secondary-container', 'on-secondary-container'],
  ['tertiary-container', 'on-tertiary-container'], ['surface', 'on-surface'], ['surface-container', 'on-surface'],
  ['surface-container-high', 'on-surface-variant'],
];
const plain = ['outline', 'outline-variant', 'sky-1', 'sky-2', 'hill-1', 'hill-2', 'hill-3', 'hill-4', 'hill-5'];

export const Color: Story = {
  render: () => (
    <div className={css.board}>
      <h1>Color</h1>
      <p>Cada fondo se muestra con su color de texto. Cambiá la paleta y el modo desde la barra.</p>
      <ul className={css.swatches}>
        {pairs.map(([background, text]) => (
          <li key={background} style={{ background: `var(--color-${background})`, color: `var(--color-${text})` }}>
            <b>{background}</b>
            {text}
          </li>
        ))}
      </ul>
      <h2>Bordes y paisaje</h2>
      <ul className={css.swatches}>
        {plain.map(name => <li key={name} className={css.plain}><i style={{ background: `var(--color-${name})` }} />{name}</li>)}
      </ul>
    </div>
  ),
};

const styles = ['display-xl', 'display-l', 'display-m', 'headline-l', 'title-l', 'body-l', 'body-m', 'label-l', 'label-m'];

export const Tipografia: Story = {
  name: 'Tipografía',
  render: () => (
    <div className={css.board}>
      <h1>Tipografía</h1>
      <p>Una sola familia variable, Roboto Flex, en nueve estilos.</p>
      {styles.map(name => (
        <div key={name} className={css.type}>
          <code>{name}</code>
          <span style={{ font: `var(--type-${name})` }}>Paisaje</span>
        </div>
      ))}
    </div>
  ),
};

const spaces = [1, 2, 3, 4, 6, 8, 12, 16, 24];
const radii = ['sm', 'md', 'lg', 'xl', '2xl', 'full'];

export const EspacioYForma: Story = {
  name: 'Espacio y forma',
  render: () => (
    <div className={css.board}>
      <h1>Espacio y forma</h1>
      <p>Los espacios son múltiplos de 4 px: space-4 mide 16 px.</p>
      {spaces.map(n => <div key={n} className={css.space}><code>space-{n}</code><i style={{ width: `var(--space-${n})` }} /></div>)}
      <h2>Radios</h2>
      <ul className={css.swatches}>
        {radii.map(name => <li key={name} className={css.radius} style={{ borderRadius: `var(--radius-${name})` }}>{name}</li>)}
      </ul>
    </div>
  ),
};

const springs = [
  ['fast', 'Botones y controles: cambian de forma con un rebote leve.'],
  ['spatial', 'Elementos que se mueven o crecen, como el panel de colores.'],
  ['effects', 'Color y opacidad: sin rebote.'],
];

export const Movimiento: Story = {
  render: () => (
    <div className={css.board}>
      <h1>Movimiento</h1>
      <p>Tres resortes de Material 3 Expressive. Pasá el cursor o enfocá cada muestra para verlos.</p>
      {springs.map(([name, use]) => (
        <button key={name} type="button" className={css.spring}>
          <i style={{ transition: `transform var(--dur-${name}) var(--ease-${name}), border-radius var(--dur-${name}) var(--ease-${name})` }} />
          <span><b>{name}</b>{use}</span>
        </button>
      ))}
    </div>
  ),
};
