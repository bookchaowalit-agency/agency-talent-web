import Link from 'next/link';
import { PseoFooter, PseoHeader } from '@/components/pseo-page';

export default function NotFound() {
  return <div className="pseo-shell"><PseoHeader /><main id="main-content" className="pseo-main"><section className="pseo-index-hero"><h1>ไม่พบหน้านี้</h1><p>กลับไปที่หน้าแรกของ Pathwise Talent เพื่อดูวิธีทำงานและตำแหน่งที่รับ</p><p><Link className="pseo-button" href="/">กลับไปหน้าแรก</Link></p></section></main><PseoFooter /></div>;
}
