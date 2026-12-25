import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from '@/app/page';
import ServicePage from '@/app/services/[slug]/page';
import { LangText } from '@/components/lang-text';
import { pseoService } from '@/lib/pseo';
import type { AgencyStatus } from '@/lib/readiness';
import { site } from '@/lib/site';
import { socialImage } from '@/lib/site-config';

// 2026-11-18 review: Thai nav, honest next step for each readiness state; 2026-11-19: no sitewide cross-site footer links.
describe('UX floor', () => {
  it('links to no other site or brand (standalone Pathwise Talent brand), except the one intake form on the home page', async () => {
    const pages = [renderToString(<Home />), renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }))];
    const form = 'href="https://crm.bookchaowalit.com/inquiry/talent"'; // owner approval 2026-12-25 (AGENTS.md)
    expect(pages.map((html) => html.split(form).length - 1)).toEqual([1, 0]);
    expect(pages[0].slice(pages[0].lastIndexOf('<footer'))).not.toContain(form);
    const feedback = '<a href="mailto:bookchaowalit.work@gmail.com">แจ้งปัญหาเว็บไซต์</a>';
    for (const page of pages) {
      expect(page.split(feedback)).toHaveLength(2);
      const html = page.replace(form, '').replace(feedback, '');
      expect(html).not.toMatch(/href="https?:\/\//);
      expect(html).not.toMatch(/href="mailto:/);
      expect(html).not.toMatch(/Solo Empire|bookchaowalit/i);
      const footer = html.slice(html.lastIndexOf('<footer'));
      expect(footer).toContain('Pathwise Talent');
    }
  });

  it('uses the same Thai nav on the home page and the service page', async () => {
    const home = renderToString(<Home />);
    const service = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    for (const label of ['วิธีทำงาน', 'ตำแหน่งที่รับ', 'ดูโครงการนำร่อง']) {
      expect(home).toContain(`>${label}</a>`);
      expect(service).toContain(`>${label}</a>`);
    }
    expect(home).toContain('href="#approach"');
    expect(service).toContain('href="/#approach"');
  });

  it('says the service page itself has no form', async () => {
    const service = renderToString(await ServicePage({ params: Promise.resolve({ slug: pseoService.slug }) }));
    expect(service).toContain('หน้านี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูล');
    if ((site.status as AgencyStatus) === 'locked') expect(service).toContain('ยังไม่เปิดให้บริการ');
  });

  it('loads Fraunces and Anuphan from local files only (no Google Fonts request)', () => {
    const layout = readFileSync(join(process.cwd(), 'app', 'layout.tsx'), 'utf8');
    for (const file of ['Fraunces-Latin-Variable.woff2', 'Fraunces-Latin-Italic-Variable.woff2', 'Anuphan-Latin-Variable.woff2', 'Anuphan-Thai-Variable.woff2']) {
      expect(layout).toContain(`./fonts/${file}`);
      expect(existsSync(join(process.cwd(), 'app', 'fonts', file))).toBe(true);
    }
    for (const file of ['layout.tsx', 'globals.css', 'pathwise.css']) expect(readFileSync(join(process.cwd(), 'app', file), 'utf8')).not.toContain('fonts.googleapis.com');
  });

  it('turns off every Pathwise animation for reduced motion', () => {
    const css = readFileSync(join(process.cwd(), 'app', 'pathwise.css'), 'utf8');
    expect(css).toMatch(/@media \(prefers-reduced-motion:reduce\)\{\.p \*\{animation:none!important;transition:none!important\}/);
    expect(css).toContain('.p[data-motion="paused"] *,.p[data-motion="paused"] *::before,.p[data-motion="paused"] *::after{animation-play-state:paused!important}');
  });

  it('starts the scorecard inside the first 375x812 screen on phones', () => {
    // Below 760px the scorecard sits 40px under the hero copy (not 300px), so the card is visible without scrolling.
    const css = readFileSync(join(process.cwd(), 'app', 'pathwise.css'), 'utf8');
    expect(css).toMatch(/@container \(max-width:760px\)\{[^@]*\.p \.score\{margin:40px auto 0\}/);
  });

  it('keeps Pathwise headings at or above the Thai heading leading floor', () => {
    const css = readFileSync(join(process.cwd(), 'app', 'pathwise.css'), 'utf8');
    for (const tag of ['h1', 'h2']) expect(css).toMatch(new RegExp(`\\.p ${tag}\\{[^}]*line-height:var\\(--leading-thai-heading,1\\.35\\)`));
  });

  it('shares the Open Graph image on service pages too', async () => {
    const { generateMetadata } = await import('@/app/services/[slug]/page');
    const meta = await generateMetadata({ params: Promise.resolve({ slug: pseoService.slug }) });
    // Whatever base URL this build uses (NEXT_PUBLIC_SITE_URL or the production fallback), the service page shares it.
    expect(JSON.stringify(meta.openGraph)).toContain(JSON.stringify(socialImage.url));
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image' });
  });

  it('marks English runs in Thai copy with lang="en"', () => {
    expect(renderToString(<LangText text="ลดความเสี่ยงของ cyber-physical systems ด้วยหลักฐาน" />)).toContain('<span lang="en">cyber-physical systems</span>');
    expect(renderToString(<LangText text="ภาษาไทยล้วน" />)).toBe('ภาษาไทยล้วน');
  });

  it('draws the focus ring at 3:1 or more on the page background', () => {
    // Light :root tokens in cascade order: design-floor defaults, the site theme (if any), then globals.css.
    const tokens = new Map<string, string>();
    for (const file of ['design-floor/tokens.css', 'app-theme.css', 'globals.css']) {
      const path = join(process.cwd(), 'app', file);
      if (!existsSync(path)) continue;
      const root = readFileSync(path, 'utf8').match(/:root\s*\{([^}]*)\}/)?.[1] ?? '';
      for (const [, name, value] of root.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) tokens.set(name, value.trim());
    }
    const resolve = (name: string, depth = 0): string | undefined => {
      const value = tokens.get(name);
      const ref = value?.match(/^var\(--([a-z0-9-]+)\)$/);
      return ref && depth < 8 ? resolve(ref[1], depth + 1) : value;
    };
    const fallback = readFileSync(join(process.cwd(), 'app', 'ux-floor.css'), 'utf8').match(/:focus-visible, a:focus-visible \{[^}]*var\(--focus, var\(--([a-z-]+)\)\)/)![1];
    const ring = resolve('focus') ?? resolve(fallback)!;
    const bg = resolve('bg')!;
    expect(ring).toMatch(/^#[0-9a-f]{6}$/i);
    expect(bg).toMatch(/^#[0-9a-f]{6}$/i);
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const [hi, lo] = [luminance(ring), luminance(bg)].sort((x, y) => y - x);
    expect((hi + 0.05) / (lo + 0.05)).toBeGreaterThanOrEqual(3);
  });
});
