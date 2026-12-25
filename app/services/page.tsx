import Link from 'next/link';
import { PseoFooter, PseoHeader } from '@/components/pseo-page';
import { site } from '@/lib/site';
import { pseoService } from '@/lib/pseo';
import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata('บริการของ ' + site.name, pseoService.description, '/services');

export default function ServicesPage() {
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main"><section className="pseo-index-hero"><h1>บริการ<br />ที่วางแผนไว้</h1><p>อ่านได้ว่าบริการแรกทำอะไร เริ่มอย่างไร และจะได้อะไร เว็บนี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูลลูกค้าหรือผู้สมัคร</p></section><section className="pseo-section"><Link className="pseo-index-card" href={`/services/${pseoService.slug}`}><div><p className="pseo-eyebrow">{pseoService.name}</p><h2>{pseoService.title}</h2><p>{pseoService.intent}</p></div><span aria-hidden="true">↗</span></Link></section><p className="pseo-footer"><span>{site.name}</span><span>เว็บนี้ไม่มีแบบฟอร์มและไม่เก็บข้อมูลลูกค้าหรือผู้สมัคร</span></p></main><PseoFooter /></div>;
}
