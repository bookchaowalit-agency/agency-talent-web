import Link from 'next/link';
import { pseoService } from '@/lib/pseo';

// Header and footer shared by every page. On the home page the anchors point at its own sections; other pages
// pass home="/" so the same links lead back to the home page sections. No links to other sites or brands; the one mail link is for website feedback.
// Candidate-data and terms links come back once those documents exist; none link to nowhere.
type ChromeProps = Readonly<{ home?: '' | '/' }>;

export function PathwiseLogo() {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="17" fill="none" stroke="#2b1d14" strokeWidth="1.5" />
      <path d="M8 25C13 25 13 11 18 11S23 25 28 25" stroke="#a2481f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="28" cy="25" r="2.6" fill="#2b1d14" />
    </svg>
  );
}

export function PathwiseHeader({ home = '' }: ChromeProps) {
  return (
    <header className="wrap pw-header">
      <a href={`${home}#top`} className="pw-brand">
        <PathwiseLogo />
        <span className="serif pw-brand-name">Pathwise <i>Talent</i></span>
      </a>
      <nav aria-label="หลัก" className="pw-nav">
        <a href={`${home}#approach`}>วิธีทำงาน</a>
        <a href={`${home}#roles`}>ตำแหน่งที่รับ</a>
        <a href={`${home}#pilot`} className="btn">ดูโครงการนำร่อง</a>
      </nav>
    </header>
  );
}

export function PathwiseFooter() {
  return (
    <footer className="pw-footer">
      <div className="wrap">
        <span><strong className="serif">Pathwise Talent</strong></span>
        <nav aria-label="ท้ายหน้า">
          <Link href={`/services/${pseoService.slug}`}>บริการ</Link>
          <Link href="/privacy">ความเป็นส่วนตัว</Link>
          {/* For feedback about the website only: candidates and CVs are not accepted here. */}
          <a href="mailto:bookchaowalit.work@gmail.com">แจ้งปัญหาเว็บไซต์</a>
        </nav>
      </div>
    </footer>
  );
}
