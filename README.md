# Portfolio: Tunggun Suanploy

## ไฟล์ในโฟลเดอร์นี้
- `content.js`: **เนื้อหาทั้งหมดของเว็บ** แก้ไฟล์นี้ไฟล์เดียวพอ
- `index.html`: โครงหน้าเว็บ (ปกติไม่ต้องแก้)
- `style.css`: สีและการจัดหน้า (ปกติไม่ต้องแก้)

## ขึ้นเว็บด้วย GitHub Pages (ไม่ต้องใช้ git command)
1. เข้า https://github.com/new
2. ตั้งชื่อ repository ว่า `Tunggun.github.io` เลือก **Public** แล้วกด Create repository
3. ในหน้า repo ใหม่ กด **uploading an existing file** (หรือ Add file > Upload files)
4. ลากไฟล์ `index.html`, `style.css`, `content.js` และ**ทั้งโฟลเดอร์** `images` (และ README.md ถ้าต้องการ) ลงไปพร้อมกัน แล้วกด **Commit changes**
5. ไปที่ Settings > Pages ตรง Source เลือก **Deploy from a branch**, branch `main`, โฟลเดอร์ `/ (root)` แล้วกด Save
6. รอ 1 ถึง 2 นาที เว็บจะอยู่ที่ https://tunggun.github.io

## แก้เนื้อหาภายหลัง (ทำบนเว็บ GitHub ได้เลย)
1. เปิดไฟล์ `content.js` ใน repo แล้วกดรูปดินสอ (Edit)
2. แก้ข้อความใน `"..."` ระวังอย่าลบเครื่องหมาย `"` `,` `[ ]` `{ }`
3. กด **Commit changes** รอ 1 นาทีแล้วรีเฟรชเว็บ

ตัวอย่างเพิ่มลิงก์ LinkedIn:
```js
links: [ { label: "LinkedIn", url: "https://www.linkedin.com/in/..." } ],
```

ตัวอย่างเพิ่มโปรเจกต์ใหม่: copy บล็อก `{ name: ..., ... }` ใน `projects` แล้ววางต่อท้าย คั่นด้วย `,`

ถ้าแก้แล้วหน้าเว็บว่าง แปลว่าเครื่องหมายใน content.js ผิดตำแหน่ง ให้ย้อนดูที่แก้ล่าสุด (GitHub เก็บประวัติไว้ใน History กดย้อนได้)

## ข้อควรจำ
- ห้ามใส่เบอร์โทรในเว็บ
- รูปที่มีหน้าคนอื่น ให้ขออนุญาตก่อน

## เพิ่มหรือเปลี่ยนรูป
1. ย่อรูปให้กว้างไม่เกิน ~1000px (ไฟล์ไม่ควรเกิน 300 KB เพื่อให้เว็บโหลดเร็ว)
2. อัปโหลดเข้าโฟลเดอร์ `images` ใน repo (เข้าโฟลเดอร์ images แล้วกด Add file > Upload files)
3. ใน `content.js` ใส่ชื่อไฟล์ เช่น `image: "images/aquaculture.jpg",`
