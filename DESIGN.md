# Talent — Editorial talent dossier

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Talent และใช้ visual world เฉพาะของ vertical นี้: paper / ink / vermilion

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Signature artifact

A working page for specialist search — not a candidate database.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ incubating / P0; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Anuphan และ Fraunces แบบ local font, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#f7efe6` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#efe2d2` | panel (`--panel`) |
| `--color-fg` | `#2b1d14` | ตัวอักษรหลัก (`--ink`) 14.31:1 บนพื้นหลัง |
| `--color-fg-muted` | `#5a4636` | ตัวอักษรรอง (`--muted`) 7.8:1 บนพื้นหลัง, 6.97:1 บน panel |
| `--color-accent` | `#a2481f` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#f7efe6` | ตัวอักษรบนพื้นสีเน้น 5.3:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#e2d3c2` | เส้น (`--line`) |
| `--color-focus` | `#a2481f` | focus ring และเส้น 5.3:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` | Anuphan (Latin) แล้วต่อด้วย Anuphan (Thai) ผ่าน `next/font/local` | |
| `--font-serif` | Fraunces แล้วต่อด้วย Anuphan | หัวข้อ display |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Anuphan (Thai) | ตัวไทยในป้าย mono ใช้ Anuphan เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#7d3818` (สีเน้นเมื่อใช้เป็นตัวอักษร) 7.53:1 บนพื้นหลัง, 6.72:1 บน panel

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: `thai-font` ถึง 2027-06-10 ตัวไทยของแบรนด์ Pathwise ใช้ Anuphan (self-hosted ผ่าน `next/font/local`) ไม่ใช่ Noto Sans/Serif Thai ตามที่ floor กำหนด เจ้าของต้องเลือกก่อนวันหมดอายุ: เปลี่ยนเป็น Noto หรือคงฟอนต์แบรนด์ไว้
