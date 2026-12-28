import { Roboto_Flex } from 'next/font/google';
import type { ReactNode } from 'react';
import type { Locale } from '@/content';
import { themeScript } from '@/lib/theme';
import '@/styles/tokens.css';
import '@/styles/global.css';

const font = Roboto_Flex({ subsets: ['latin'], axes: ['opsz'], variable: '--font' });

export function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} data-palette="petroleo" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
