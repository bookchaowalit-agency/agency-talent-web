import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import NotFound from '@/app/not-found';
import ServicesPage from '@/app/services/page';
import PrivacyPage from '@/app/privacy/page';
import { PseoLandingPage } from '@/components/pseo-page';
import { pseoService } from '@/lib/pseo';

// renderToString escapes text, so data copy such as "R&D" appears as "R&amp;D".
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

describe('home page', () => {
  const text = (html: string) => html.replace(/<[^>]*>/g, '');

  it('renders the Pathwise Talent brand and none of the old group brand', () => {
    const html = renderToString(<HomePage />);
    expect(text(html)).toContain('Pathwise');
    expect(text(html)).toContain('หาคนที่ใช่');
    for (const old of [/Solo Empire/i, /bookchaowalit/i, /agency hub/i]) expect(html.replace('https://crm.bookchaowalit.com/inquiry/talent', '').replace('mailto:bookchaowalit.work@gmail.com', '')).not.toMatch(old);
  });

  it('renders the approach, evidence pack, roles, pilot and contact sections', () => {
    const html = renderToString(<HomePage />);
    for (const id of ['top', 'approach', 'roles', 'pilot', 'status', 'main-content']) expect(html).toContain(`id="${id}"`);
    for (const copy of ['Scorecard ของตำแหน่ง', 'Shortlist 5–8 คน', 'แฟ้มหลักฐาน', 'Senior Backend Engineer', 'ใช้ข้อมูลผู้สมัครตามที่เจ้าตัวยินยอมเท่านั้น']) expect(text(html)).toContain(copy);
  });

  it('labels the sample visuals as samples and keeps the owner placeholders', () => {
    const html = renderToString(<HomePage />);
    expect(text(html)).toContain('ตัวอย่าง');
    expect(text(html)).toContain('ภาพประกอบเป็นตัวอย่าง ไม่ใช่ข้อมูลผู้สมัครจริง');
    // No owner placeholder text ships.
    expect(text(html)).not.toMatch(/\[(LEGAL ENTITY|CONTACT EMAIL)\]/);
  });

  it('takes companies only: one call to action leads to the intake form, the rest to the pilot terms', () => {
    const html = renderToString(<HomePage />);
    expect(text(html)).toContain('ยังไม่รับ CV หรือข้อมูลผู้สมัคร');
    expect(text(html)).not.toMatch(/คุยเรื่องตำแหน่ง|30 นาที|\[CONTACT EMAIL\]/);
    const ctas = html.match(/<a[^>]*class="btn[^"]*"[^>]*>/g) ?? [];
    expect(ctas.filter((cta) => cta.includes('href="https://crm.bookchaowalit.com/inquiry/talent"'))).toHaveLength(1);
    for (const cta of ctas) expect(cta).toMatch(/href="(#pilot|https:\/\/crm\.bookchaowalit\.com\/inquiry\/talent)"/);
    // No link that only jumps to the top of the page pretending to be a policy document.
    expect(html).not.toMatch(/href="\/?#top">(?!<)/);
  });

  it('lists the three roles once, as static text, with no scrolling copy', () => {
    const html = renderToString(<HomePage />);
    const list = html.match(/<ul class="wrap pw-role-list">([\s\S]*?)<\/ul>/)?.[1] ?? '';
    for (const role of ['Senior Backend Engineer', 'Data Engineer', 'AI / ML Engineer']) expect(list).toContain(`<li lang="en">${role}</li>`);
    expect(html).not.toContain('class="roles"');
    expect(html.match(/Senior Backend Engineer/g)).toHaveLength(1);
  });

  it('renders a visible pause button for the looping animations (WCAG 2.2.2)', () => {
    const html = renderToString(<HomePage />);
    expect(html).toMatch(/<button type="button" class="pw-motion">/);
    // The label names the action (pause or play), so the button must not also report a pressed state.
    expect(html).not.toContain('aria-pressed');
    expect(text(html)).toContain('หยุดภาพเคลื่อนไหว');
  });

  it('links once to the pre-rendered service page and collects nothing', () => {
    const html = renderToString(<HomePage />);
    // next/link adds the trailing slash (trailingSlash: true) only inside a Next build.
    expect(html.match(new RegExp(`href="/services/${pseoService.slug}/?"`, 'g'))).toHaveLength(1);
    expect(html).not.toMatch(/<form|<input|<textarea/);
    // The only mail link is the footer link for website feedback.
    expect(html.match(/href="mailto:/g)).toHaveLength(1);
    expect(html).toContain('<a href="mailto:bookchaowalit.work@gmail.com">แจ้งปัญหาเว็บไซต์</a></nav>');
  });
});

describe('service pages', () => {
  it('renders the workflow, deliverables, evidence boundary and readiness gate', () => {
    const html = renderToString(<PseoLandingPage />);
    expect(html).toContain(esc(pseoService.title));
    for (const item of [...pseoService.workflow, ...pseoService.deliverables, ...pseoService.evidence]) expect(html).toContain(esc(item));
    expect(html).toContain(esc(pseoService.readiness));
    expect(html).toContain('หน้านี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูล');
    expect(html).not.toMatch(/<form/);
  });

  it('escapes < in the JSON-LD so copy cannot close the script tag', () => {
    const html = renderToString(<PseoLandingPage service={{ ...pseoService, title: '</script><b>x' }} />);
    const json = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? '';
    expect(json).toContain('\\u003c/script>');
    expect(JSON.parse(json)[0].name).toBe('</script><b>x');
  });

  it('renders the service index and the not-found page', () => {
    expect(renderToString(<ServicesPage />)).toContain(esc(pseoService.title));
    expect(renderToString(<NotFound />)).toContain('ไม่พบหน้านี้');
    expect(renderToString(<NotFound />)).toContain('href="/"');
  });
});

describe('privacy page', () => {
  it('states what error reports carry and what lib/sentry.ts strips, with no form and no placeholder', () => {
    const html = renderToString(<PrivacyPage />);
    const text = html.replace(/<[^>]*>/g, '');
    for (const copy of ['ไม่มีฟอร์ม', 'Sentry', 'header และ cookie', 'breadcrumbs', 'query string', 'sendDefaultPii']) expect(text).toContain(copy);
    // The shared footer carries the one website-feedback mail link; the notice itself adds no other.
    expect(html.split('<a href="mailto:bookchaowalit.work@gmail.com">แจ้งปัญหาเว็บไซต์</a>')).toHaveLength(2);
    expect(html.replace('<a href="mailto:bookchaowalit.work@gmail.com">แจ้งปัญหาเว็บไซต์</a>', '')).not.toMatch(/<form|<input|href="mailto:|\[LEGAL ENTITY\]/);
  });

  it('is linked from the footer of every page', () => {
    expect(renderToString(<HomePage />)).toMatch(/href="\/privacy\/?">ความเป็นส่วนตัว<\/a>/);
    expect(renderToString(<PrivacyPage />)).toMatch(/href="\/privacy\/?">ความเป็นส่วนตัว<\/a>/);
  });
});
