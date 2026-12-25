export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "technical-recruitment-pilot",
  "name": "โครงการนำร่องสรรหาวิศวกรเฉพาะทาง",
  "title": "สรรหาวิศวกร senior สำหรับตำแหน่งที่พลาดไม่ได้",
  "description": "เริ่มจากเกณฑ์ของตำแหน่งและแฟ้มหลักฐาน ให้ตรวจสอบได้ว่าเลือกคนจากอะไร",
  "intent": "ต้องการหาคน backend, data หรือ AI ที่ตรงกับงานจริง โดยไม่ตัดสินจาก CV เพียงอย่างเดียว",
  "buyer": "CEO, CHRO และ hiring manager",
  "context": "เริ่มจากตำแหน่งเดียว ที่เกณฑ์ชัด ผู้สมัครยินยอม และรู้ว่าใครตัดสินใจจ้าง ไม่ใช่ตลาดหางานหรือฐานข้อมูลผู้สมัคร",
  "workflow": [
    "กำหนดเกณฑ์ของตำแหน่ง ข้อที่ต้องมี และหลักฐานที่ยอมรับ",
    "เก็บข้อมูลผู้สมัครเท่าที่เจ้าตัวยินยอม และตรวจว่าหลักฐานครบ",
    "ทำรายชื่อ 5–8 คน พร้อมจุดที่ยังขาดและคำถามสำหรับสัมภาษณ์",
    "ส่งแฟ้มหลักฐานให้หัวหน้างานตัดสินใจ แล้วบันทึกความเห็น"
  ],
  "deliverables": [
    "เกณฑ์ของตำแหน่งและแบบบันทึกหลักฐานผู้สมัคร",
    "รายชื่อผู้สมัครที่ยินยอมแล้ว พร้อมเหตุผลที่ตรวจได้",
    "เอกสารส่งต่อวันสัมภาษณ์และคำถามที่ยังค้าง",
    "รายการตรวจเรื่องความยินยอม ระยะเวลาเก็บข้อมูล และคนตรวจทาน"
  ],
  "evidence": [
    "เว็บนี้ไม่มีข้อมูลผู้สมัครจริง",
    "ไม่อ้างการจ้างสำเร็จ ผลการจ้าง หรือเครือข่ายผู้สมัครที่ยังไม่มีหลักฐาน",
    "การตัดสินใจรับคนยังเป็นของหัวหน้างาน"
  ],
  "readiness": "ต้องมีคนรับผิดชอบงานสรรหา รายละเอียดตำแหน่ง ขอบเขตความยินยอมและการเก็บข้อมูล และคนตรวจทานก่อนเริ่มงาน",
  "agencySlug": "talent",
  "agencyName": "Pathwise Talent",
  "agencyThaiName": "สรรหาวิศวกรเฉพาะทาง",
  "agencyStatus": "incubating",
  "agencyStage": "P0"
};
