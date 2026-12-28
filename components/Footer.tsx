import { getContent, type Locale } from '@/content';
import css from './Footer.module.css';

export function Footer({ locale }: { locale: Locale }) {
  const { footer, storybook } = getContent(locale).contact;
  return (
    <footer className={css.footer}>
      <p>{footer}</p>
      <a href={storybook.href}>{storybook.label}</a>
    </footer>
  );
}
