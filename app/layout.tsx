import type { Metadata } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { site } from '@/lib/site';
import { siteConfig, socialImage } from '@/lib/site-config';
import './design-floor/tokens.css';
import './app-theme.css';
import './globals.css';
import './ux-floor.css';
import './pathwise.css';

// Pathwise Talent type: Fraunces (Latin display serif) and Anuphan (Thai + Latin sans), all local OFL files from
// @fontsource-variable 5.3.0 (app/fonts/README.md). No Google Fonts request at build or run time.
const fraunces = localFont({
  src: [
    { path: './fonts/Fraunces-Latin-Variable.woff2', weight: '100 900', style: 'normal' },
    { path: './fonts/Fraunces-Latin-Italic-Variable.woff2', weight: '100 900', style: 'italic' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

// Anuphan ships one file per script, so each is its own family; the CSS stacks Latin first, then Thai.
const anuphanLatin = localFont({
  src: [{ path: './fonts/Anuphan-Latin-Variable.woff2', weight: '100 700', style: 'normal' }],
  variable: '--font-anuphan-latin',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD' }],
});

const anuphanThai = localFont({
  src: [{ path: './fonts/Anuphan-Thai-Variable.woff2', weight: '100 700', style: 'normal' }],
  variable: '--font-anuphan-thai',
  display: 'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+02D7,U+0303,U+0331,U+0E01-0E5B,U+200C-200D,U+25CC' }],
});

export const metadata: Metadata = {
  // The approved public URL, else the site's own production domain (lib/site.ts): og:image is never localhost.
  metadataBase: new URL(siteConfig.metadataUrl),
  title: { default: site.name + ' — ' + site.thaiName, template: '%s — ' + site.name },
  description: site.promise,
  openGraph: { type: 'website', locale: 'th_TH', siteName: site.name, title: site.name + ' — ' + site.thaiName, description: site.promise, images: [socialImage] },
  twitter: { card: 'summary_large_image', title: site.name + ' — ' + site.thaiName, description: site.promise, images: [socialImage.url] },
  ...(siteConfig.publicUrl ? { alternates: { canonical: siteConfig.publicUrl } } : {}),
  robots: siteConfig.isIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="th" className={`${fraunces.variable} ${anuphanLatin.variable} ${anuphanThai.variable}`}><body><a className="skip-link" href="#main-content">ข้ามไปเนื้อหาหลัก</a>{children}</body></html>;
}
