import { PseoFooter, PseoHeader } from '@/components/pseo-page';
import { pageMetadata } from '@/lib/site-config';

export const metadata = pageMetadata('ความเป็นส่วนตัว', 'เว็บนี้ไม่มีฟอร์มและไม่เก็บข้อมูลผู้สมัครหรือข้อมูลติดต่อ รายงานข้อผิดพลาดทางเทคนิคเท่านั้นที่อาจถูกส่งเพื่อแก้ไขเว็บ', '/privacy');

// Matches lib/sentry.ts (sentryOptions + scrubEvent). Change this page whenever that file changes.
export default function PrivacyPage() {
  return (
    <div className="pseo-shell">
      <PseoHeader />
      <main id="main-content" className="pseo-main">
        <section className="pseo-index-hero">
          <p className="pseo-eyebrow">PRIVACY</p>
          <h1>ความเป็นส่วนตัว</h1>
          <p>เว็บนี้เป็นหน้าเว็บแบบ static สำหรับแนะนำ Pathwise Talent ไม่มีฟอร์ม ไม่มีบัญชีผู้ใช้ และไม่เก็บข้อมูลผู้สมัคร ข้อมูลติดต่อ หรือข้อมูลอื่นที่คุณพิมพ์</p>
          <p>ปุ่มส่งโจทย์หาคนในหน้าแรกพาไปยังฟอร์มของระบบรับเรื่องที่อยู่นอกเว็บนี้ ฟอร์มนั้นมีประกาศความเป็นส่วนตัวของตัวเองให้อ่านก่อนส่ง</p>
        </section>
        <section className="pseo-section pseo-privacy" aria-labelledby="errors-title">
          <h2 id="errors-title">รายงานข้อผิดพลาด (error reporting)</h2>
          <p>เมื่อเปิดใช้การรายงานข้อผิดพลาด หากหน้าเว็บทำงานผิดพลาด เบราว์เซอร์จะส่งรายงานทางเทคนิคไปยังบริการ Sentry เพื่อใช้แก้ไขเว็บเท่านั้น</p>
          <h3>สิ่งที่รายงานอาจมี</h3>
          <ul>
            <li>ข้อมูลแพลตฟอร์ม: เบราว์เซอร์ ระบบปฏิบัติการ อุปกรณ์ และ runtime</li>
            <li>รายละเอียดข้อผิดพลาด: ชนิดและข้อความของ error และตำแหน่งในโค้ด (ชื่อไฟล์และบรรทัด)</li>
          </ul>
          <p>เมื่อเปิดใช้ ระบบยังส่งสัญญาณเซสชันแบบไม่ระบุตัวตน (เริ่มเซสชันและมีข้อผิดพลาดหรือไม่) เพื่อวัดความเสถียรของเว็บ</p>
          <h3>สิ่งที่ตัดออกก่อนส่ง</h3>
          <ul>
            <li>ข้อมูล request ทั้งหมด รวมถึง header และ cookie</li>
            <li>ข้อมูลผู้ใช้ และไม่ส่งข้อมูลระบุตัวตนโดยค่าเริ่มต้น (sendDefaultPii ปิดอยู่)</li>
            <li>breadcrumbs (ประวัติการคลิกหรือการใช้งาน) ข้อมูลเสริม (extra) และค่าตัวแปรใน stack frame</li>
            <li>query string และ #hash ของ URL ในข้อความ error ชื่อไฟล์ และ tag ส่วน tag url ถูกลบทั้งหมด</li>
          </ul>
          <p>การส่งรายงานเป็นการเชื่อมต่อเครือข่ายตามปกติ เซิร์ฟเวอร์ของ Sentry จึงเห็นการเชื่อมต่อเหมือน request เว็บทั่วไป แต่เว็บนี้ไม่ได้แนบ IP หรือข้อมูลผู้ใช้ไปกับรายงาน</p>
          <p>เว็บนี้ไม่ใช้ performance tracing, session replay หรือ trace header ที่ส่งไปกับ request อื่น</p>
        </section>
        <section className="pseo-section pseo-privacy" aria-labelledby="controller-title">
          <h2 id="controller-title">ผู้ควบคุมข้อมูลและการติดต่อ</h2>
          <p>ระยะเวลาเก็บ: รายงานข้อผิดพลาดถูกลบอัตโนมัติตามระยะเก็บข้อมูลของบัญชี Sentry (ไม่เกิน 90 วัน) อีเมลที่คุณส่งมาเก็บไว้เท่าที่จำเป็นต่อการตอบ และลบเมื่อคุณขอ</p>
          <p>เว็บไซต์นี้ดำเนินการโดยบุคคลธรรมดาในประเทศไทย ซึ่งเป็นผู้ควบคุมข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ขอดู แก้ไข ลบ หรือคัดค้านการใช้ข้อมูลของคุณได้ทางอีเมล <span className="pw-email">bookchaowalit.work@gmail.com</span> เราตอบภายใน 30 วัน</p>
        </section>
      </main>
      <PseoFooter />
    </div>
  );
}
