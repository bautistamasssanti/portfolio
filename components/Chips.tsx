import css from './Chips.module.css';

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className={css.chips}>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}
