# 📁 Portfolio — Muxriddin Odilov

## Papka tuzilmasi

```
portfolio-muxriddin/
│
├── index.html                  ← Asosiy fayl (brauzerda oching)
│
├── src/
│   ├── styles/
│   │   └── global.css          ← Ranglar, shriftlar, umumiy stillar
│   │
│   ├── components/             ← Har bir bo'lim alohida fayl
│   │   ├── Header.js           ← Navigatsiya paneli
│   │   ├── Hero.js             ← Bosh qism (ism, tavsif)
│   │   ├── Skills.js           ← Ko'nikmalar
│   │   ├── Projects.js         ← Loyihalar (rasm qo'shish shu yerda)
│   │   ├── Education.js        ← Ta'lim
│   │   ├── Contact.js          ← Bog'lanish va tillar
│   │   └── Footer.js           ← Pastki qism
│   │
│   ├── pages/
│   │   └── main.js             ← Komponentlarni ishga tushiradi (tegmang)
│   │
│   └── assets/
│       └── images/             ← ← ← RASMLARNI SHU YERGA QO'YING
```

---

## ✏️ Qanday tahrirlash kerak?

### Ism yoki tavsifni o'zgartirish
→ `src/components/Hero.js` faylini oching  
→ `const data = { ... }` qismini toping va o'zgartiring

### Texnologiya qo'shish / o'chirish
→ `src/components/Skills.js` faylini oching  
→ `const skills = [ ... ]` massiviga qo'shing yoki o'chiring

### Loyihaga rasm qo'shish
1. Rasmni `src/assets/images/` papkasiga qo'ying (masalan: `kino-web.png`)
2. `src/components/Projects.js` faylini oching
3. Kerakli loyihaning `image: ''` qatorini toping
4. `image: 'src/assets/images/kino-web.png'` deb yozing

### Yangi loyiha qo'shish
→ `src/components/Projects.js` faylini oching  
→ `const projects = [ ... ]` massiviga yangi `{ }` qo'shing

### Kontakt ma'lumotlarini yangilash
→ `src/components/Contact.js` faylini oching  
→ `const contactInfo = { ... }` qismini yangilang

### Ranglarni o'zgartirish
→ `src/styles/global.css` faylini oching  
→ `:root { ... }` ichidagi `--accent`, `--bg` va boshqalarni o'zgartiring

---

## 🚀 Ishga tushirish

`index.html` faylini brauzerda oching — shu shu!

---

## 🌐 Internetga joylash (Vercel / Netlify)

1. Papkani GitHub'ga yuklang
2. [vercel.com](https://vercel.com) yoki [netlify.com](https://netlify.com) da ulang
3. Avtomatik sayt tayyor bo'ladi
