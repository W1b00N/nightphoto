# NightPhoto

React + TypeScript + Vite + Tailwind v4. Deploy อัตโนมัติไป GitHub Pages ด้วย GitHub Actions

## รันในเครื่อง
    npm install
    npm run dev

## Deploy
1. สร้าง repo ชื่อ `nightphoto` แล้ว push ขึ้น branch `main`
2. Settings → Pages → Source: **GitHub Actions**
3. เว็บจะอยู่ที่ `https://USERNAME.github.io/nightphoto/`

ถ้าเปลี่ยนชื่อ repo ให้แก้ `base` ใน `vite.config.ts` ให้ตรงกัน

## โครงสร้าง
- `src/data.ts` data layer (ตอนนี้เป็นข้อมูลตัวอย่าง เฟส 2 จะเปลี่ยนเป็น Google Apps Script)
- `src/pages/` Home, Gallery, AlbumPage (QR + lightbox)
