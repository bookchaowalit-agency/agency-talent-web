import { MotionToggle } from '@/components/motion-toggle';
import { PointerParallax } from '@/components/pointer-parallax';
import { PathwiseFooter, PathwiseHeader } from '@/components/pathwise-chrome';

// Pathwise Talent home, ported from the approved canvas design (Pathwise-Home). Styles: app/pathwise.css.
// Public-safe: sample visuals are labelled ตัวอย่าง, no candidate data, no form, no lead collection.
// Intake is closed until the readiness gate opens (lib/pseo.ts readiness), so no call to action promises a call:
// they lead to the pilot terms. No placeholder text ships.

const ROAD = 'M560 820C600 740 760 720 780 660S920 600 1000 570 1070 540 1060 520';

function HeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="lyr pl-sky fill" aria-hidden="true">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <g className="drift">
            <defs>
              <filter id="pw-sh" x="-5%" y="-20%" width="110%" height="140%">
                <feDropShadow dx="0" dy="-6" stdDeviation="6" floodColor="#5a2a12" floodOpacity=".18" />
              </filter>
            </defs>
            <rect width="1440" height="820" fill="#f7efe6" />
            <circle cx="1080" cy="480" r="110" fill="#e9c46a" />
            <circle cx="1080" cy="480" r="150" fill="none" stroke="#e9c46a" strokeWidth="2" strokeDasharray="3 12" />
            <g className="cloud cloud-a"><path d="M180 200h220a34 34 0 0 0-34-34 46 46 0 0 0-86-10 30 30 0 0 0-56 18 26 26 0 0 0-44 26z" fill="#fffaf4" filter="url(#pw-sh)" /></g>
            <g className="cloud cloud-b"><path d="M1060 150h170a28 28 0 0 0-28-28 38 38 0 0 0-70-8 24 24 0 0 0-46 14 22 22 0 0 0-26 22z" fill="#fffaf4" filter="url(#pw-sh)" /></g>
            <g className="birds"><path d="M1240 330q10-10 20 0q10-10 20 0M1300 300q8-8 16 0q8-8 16 0" fill="none" stroke="#2b1d14" strokeWidth="2.2" strokeLinecap="round" /></g>
          </g>
        </svg>
      </div>
      <div className="lyr pl-h1 fill" aria-hidden="true">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <g className="drift"><path d="M0 520C160 470 300 440 460 470S760 420 900 450 1220 400 1440 440V820H0Z" fill="#efd6bf" filter="url(#pw-sh)" /></g>
        </svg>
      </div>
      <div className="lyr pl-h2 fill" aria-hidden="true">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <g className="drift">
            <path d="M0 590C200 540 360 560 520 530S820 560 1000 520 1300 540 1440 520V820H0Z" fill="#e6b994" filter="url(#pw-sh)" />
            <path id="pw-road" d={ROAD} fill="none" stroke="#a2481f" strokeWidth="34" strokeLinecap="round" />
            <path d={ROAD} fill="none" stroke="#f7efe6" strokeWidth="2" strokeDasharray="10 12" className="road-dash" />
            <g className="walker"><circle r="9" fill="#2b1d14" /><circle r="16" fill="none" stroke="#2b1d14" strokeWidth="2" opacity=".35" /></g>
          </g>
        </svg>
      </div>
      <div className="lyr pl-h3 fill" aria-hidden="true">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <g className="drift">
            <path d="M0 660C180 620 300 640 440 610S640 650 700 690 760 820 760 820H0Z" fill="#cf8a5c" filter="url(#pw-sh)" />
            <path d="M1440 640C1280 600 1140 640 1040 620S880 660 840 700 820 820 820 820H1440Z" fill="#cf8a5c" filter="url(#pw-sh)" />
          </g>
        </svg>
      </div>
      <div className="lyr pl-h4 fill" aria-hidden="true">
        <svg viewBox="0 0 1440 820" preserveAspectRatio="xMidYMax slice">
          <g className="drift">
            <path d="M0 740C140 700 260 720 380 700S560 760 600 820H0Z" fill="#a2481f" filter="url(#pw-sh)" />
            <path d="M1440 720C1320 690 1200 720 1100 710S940 780 900 820H1440Z" fill="#8a3c19" filter="url(#pw-sh)" />
            <g fill="#2b1d14">
              <path d="M150 700l14-60 14 60z" /><rect x="161" y="698" width="6" height="18" />
              <path d="M200 708l10-44 10 44z" />
              <path d="M1260 690l16-70 16 70z" /><rect x="1273" y="688" width="6" height="20" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}

const scoreRows = [
  { label: 'ระบบโหลดสูง', need: 'ต้องมี', width: '92%' },
  { label: 'PostgreSQL ลึก', need: 'ต้องมี', width: '80%', delay: '1.5s' },
  { label: 'ระบบเงินจริง', need: 'ต้องมี', width: '70%', delay: '1.8s' },
  { label: 'Go / Kotlin', need: 'มีก็ดี', width: '45%', delay: '2.1s', soft: true },
] as const;

const stops = [
  { title: 'Scorecard ของตำแหน่ง', text: 'นั่งคุยกับคนที่จะเป็นหัวหน้า แปลงความต้องการเป็นเกณฑ์ที่วัดได้' },
  { title: 'Shortlist 5–8 คน', text: 'ทุกคนยินยอมให้ส่งชื่อ และรู้รายละเอียดงานแล้ว' },
  { title: 'Evidence pack', text: 'หลักฐานต่อคนเทียบ scorecard พร้อมคำถามสำหรับวันสัมภาษณ์' },
] as const;

const roles = ['Senior Backend Engineer', 'Data Engineer', 'AI / ML Engineer'] as const;

const pilotTerms = [
  'หนึ่งตำแหน่งต่อหนึ่งโครงการนำร่อง',
  'อัปเดตความคืบหน้าทุกสัปดาห์',
  'ใช้ข้อมูลผู้สมัครตามที่เจ้าตัวยินยอมเท่านั้น',
  'ค่าบริการตกลงเป็นลายลักษณ์อักษรก่อนเริ่ม',
] as const;

const between = { display: 'flex', justifyContent: 'space-between' } as const;
const sectionHead = { display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 16 } as const;
const twoCol = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(440px,100%),1fr))', alignItems: 'center' } as const;

export default function HomePage() {
  return (
    <div className="p">
      <PathwiseHeader />

      <main id="main-content">
        <section id="top" className="pw-hero">
          <HeroScene />
          <div className="wrap pw-hero-copy">
            <p className="serif" style={{ margin: 0, fontStyle: 'italic', fontSize: 20, color: '#7d3818' }}>Specialist technical search</p>
            <h1>หาคนที่ใช่<br />ก่อนตำแหน่งจะว่างนาน</h1>
            <p style={{ margin: 0, fontSize: 'clamp(17px,1.6cqi,21px)', color: '#4a3829', maxWidth: 560 }}>วิศวกร backend, data และ AI ระดับ senior ให้บริษัทซอฟต์แวร์ ทุกคนที่ส่งไปมีหลักฐานประกอบ ไม่ใช่แค่ CV</p>
            <a href="#pilot" className="btn btn-rust">ดูโครงการนำร่อง →</a>
            <MotionToggle />
            <PointerParallax root=".p" />
          </div>
          <div className="tag" aria-hidden="true"><i />ตัวอย่าง: shortlist กำลังเดินทาง</div>
          <figure className="score">
            <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10, marginBottom: 6 }}>
              <span className="serif" style={{ fontSize: 19, fontWeight: 700 }}>Role scorecard</span>
              <span style={{ fontSize: 12, background: '#e9c46a', padding: '2px 8px', borderRadius: 4 }}>ตัวอย่าง</span>
            </figcaption>
            <p style={{ margin: '0 0 12px', fontSize: 14, color: '#5a4636' }}>Senior Backend · ทีม payments</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
              {scoreRows.map((row) => (
                <div key={row.label}>
                  <div style={'soft' in row ? { ...between, color: '#5a4636' } : between}><span>{row.label}</span><span>{row.need}</span></div>
                  <div className="meter"><b style={{ width: row.width, ...('delay' in row ? { animationDelay: row.delay } : {}), ...('soft' in row ? { background: '#c9a06b' } : {}) }} /></div>
                </div>
              ))}
            </div>
          </figure>
        </section>

        <section id="approach" style={{ background: '#2b1d14', color: '#f7efe6' }}>
          <div className="wrap" style={{ paddingTop: 96, paddingBottom: 110, display: 'flex', flexDirection: 'column', gap: 64 }}>
            <div style={sectionHead}>
              <h2 style={{ maxWidth: 640 }}>จากโจทย์<br /><i style={{ fontWeight: 500, color: '#e9c46a' }}>ถึงวันสัมภาษณ์</i></h2>
              <p style={{ margin: 0, color: '#d9c8b6', maxWidth: 380 }}>สามจุดแวะบนเส้นทางเดียว ทุกจุดมีเอกสารให้คุณตรวจได้</p>
            </div>
            <div className="road">
              <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path d="M40 16C240 120 380 -20 600 30S960 110 1160 20" fill="none" stroke="#e9c46a" strokeWidth="2" /></svg>
              {stops.map((stop, index) => (
                <div className="stop" key={stop.title}>
                  <span className="pin">{index + 1}</span>
                  <h3 style={{ margin: '8px 0 0', fontSize: 24 }}>{stop.title}</h3>
                  <p style={{ margin: 0, color: '#d9c8b6' }}>{stop.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap" style={{ ...twoCol, paddingTop: 104, paddingBottom: 88, gap: 48 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p style={{ margin: 0, fontSize: 14, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#7d3818' }}>Evidence pack</p>
            <h2>ไม่ใช่กองเรซูเม่<br />แต่เป็นหลักฐาน</h2>
            <p style={{ margin: 0, color: '#5a4636' }}>ผู้สมัครแต่ละคนมาพร้อมหน้าสรุปเทียบกับเกณฑ์ที่คุณตั้ง ส่วนที่ยังไม่แน่ใจ เราเขียนบอกตรง ๆ พร้อมคำถามให้ถามต่อ</p>
            <p style={{ margin: 0, fontSize: 14, color: '#7a6452' }}>ภาพประกอบเป็นตัวอย่าง ไม่ใช่ข้อมูลผู้สมัครจริง</p>
          </div>
          <div className="deck" aria-hidden="true">
            <div className="cand c1"><div className="ava" style={{ background: 'conic-gradient(#e9c46a 0 25%,#a2481f 0 50%,#e9c46a 0 75%,#a2481f 0)' }} /><div className="ln" style={{ width: '70%' }} /><div className="ln" style={{ width: '50%' }} /><span className="chk">ระบบโหลดสูง</span><span className="chk">PostgreSQL</span></div>
            <div className="cand c2"><div className="ava" style={{ background: 'radial-gradient(circle at 30% 30%,#e9c46a,#a2481f)' }} /><div className="ln" style={{ width: '64%' }} /><div className="ln" style={{ width: '44%' }} /><span className="chk">ระบบเงินจริง</span><span className="chk">Mentor</span></div>
            <div className="cand c3"><div className="ava" style={{ background: 'repeating-linear-gradient(45deg,#2b1d14 0 6px,#e9c46a 6px 12px)' }} /><div className="ln" style={{ width: '72%' }} /><div className="ln" style={{ width: '40%' }} /><span className="chk">Data pipeline</span><span className="chk">Kotlin</span></div>
            <div className="cand c4"><div className="ava" style={{ background: 'linear-gradient(135deg,#a2481f 50%,#2b1d14 50%)' }} /><div className="serif" style={{ fontSize: 20, fontWeight: 700 }}>ผู้สมัคร D</div><div className="ln" style={{ width: '56%' }} /><span className="chk">ระบบโหลดสูง</span><span className="chk">PostgreSQL</span><span className="chk">ระบบเงินจริง</span><p style={{ margin: 'auto 0 0', fontSize: 13, color: '#5a4636' }}>ยังไม่แน่ใจ: ประสบการณ์ on-call</p></div>
          </div>
        </section>

        <section id="roles" style={{ paddingBottom: 96 }}>
          <div className="wrap" style={{ ...sectionHead, marginBottom: 28 }}>
            <h2>เราโฟกัสแคบ โดยตั้งใจ</h2>
            <p style={{ margin: 0, color: '#5a4636', maxWidth: 400 }}>เฉพาะ senior ในบริษัทซอฟต์แวร์และ AI แบบ B2B ที่การจ้างผิดคนแพงที่สุด</p>
          </div>
          {/* The roles are readable at once in this list; the marquee below is decoration only. */}
          <ul className="wrap pw-role-list">{roles.map((role) => <li key={role} lang="en">{role}</li>)}</ul>
          <div className="roles" aria-hidden="true">
            <div>{[...roles, ...roles].map((role, index) => <span key={index}>{role}</span>)}</div>
          </div>
        </section>

        <section id="pilot" style={{ background: '#efe2d2' }}>
          <p className="wrap" style={{ margin: 0, paddingTop: 40, fontWeight: 700, color: '#7d3818' }}>สถานะ: โครงการนำร่องกำลังเตรียมเปิด ยังไม่รับคำขอหรือข้อมูลผู้สมัคร</p>
          <div className="wrap" style={{ ...twoCol, paddingTop: 48, paddingBottom: 88, gap: 40 }}>
            <blockquote className="serif" style={{ margin: 0, fontSize: 'clamp(28px,3.4cqi,44px)', lineHeight: 1.35, fontStyle: 'italic' }}>“พูดตรง ๆ Pathwise ยังใหม่ สิ่งที่เราเสนอคือขอบเขตชัด เกณฑ์ชัด และรายงานผลแบบเปิดเผยทุกสัปดาห์”</blockquote>
            <ul style={{ margin: 0, padding: 28, listStyle: 'none', background: '#fffaf4', borderRadius: 10, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {pilotTerms.map((term) => <li key={term} style={{ display: 'flex', gap: 12 }}><span style={{ color: '#a2481f' }} aria-hidden="true">●</span>{term}</li>)}
            </ul>
          </div>
        </section>

        <section id="status" className="wrap" style={{ paddingTop: 110, paddingBottom: 110, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <svg width="120" height="40" viewBox="0 0 120 40" aria-hidden="true"><path d="M4 30C30 30 30 10 60 10S90 30 116 30" fill="none" stroke="#a2481f" strokeWidth="2.5" strokeLinecap="round" /><circle cx="116" cy="30" r="5" fill="#2b1d14" /></svg>
          <h2 style={{ fontSize: 'clamp(36px,5.2cqi,72px)', maxWidth: 820 }}>ตำแหน่งไหนที่ว่างนานเกินไปแล้ว?</h2>
          <p style={{ margin: 0, color: '#5a4636', maxWidth: 560 }}>โครงการนำร่องกำลังเตรียมเปิด ตอนนี้ยังไม่รับคำขอหรือข้อมูลผู้สมัคร ระหว่างนี้ดูขอบเขตและเงื่อนไขของโครงการนำร่องได้ก่อน</p>
          <a href="#pilot" className="btn btn-rust">ดูโครงการนำร่อง</a>
        </section>
      </main>

      <PathwiseFooter />
    </div>
  );
}
