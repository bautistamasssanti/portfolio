import { en } from './en';
import { es } from './es';
import type { Content, Locale } from './types';

export const getContent = (locale: Locale): Content => (locale === 'es' ? es : en);
export * from './types';
