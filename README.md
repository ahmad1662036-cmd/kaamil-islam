# کامل اسلام — ویب سائٹ کی ابتدائی فائلیں

## فائلیں
- `index.html` — ویب سائٹ کا صفحہ اول اور SEO معلومات
- `style.css` — موبائل اور کمپیوٹر کے لیے ڈیزائن
- `app.js` — سرچ، کیٹیگری فلٹر اور آڈیو کارڈز
- `data.json` — کلام، نعت، منقبت اور بیانات کی فہرست

## آڈیو شامل کرنے کا طریقہ
`data.json` میں `items` کے اندر ہر ریکارڈ اس طرح شامل کریں:

{
  "title": "کلام کا عنوان",
  "category": "کلام",
  "speaker": "شاعر یا خطیب کا نام",
  "duration": "05:20",
  "audio": "https://archive.org/download/IDENTIFIER/FILENAME.mp3",
  "description": "اختیاری تعارف"
}

`category` کی قدر ان میں سے ایک رکھیں: `کلام`, `نعت`, `منقبت`, `بیان`.

## GitHub Pages پر شائع کرنا
1. GitHub میں ایک نیا یا موجودہ repository کھولیں۔
2. ان چار فائلوں کو repository کے root میں اپ لوڈ کریں۔
3. Settings → Pages میں Deploy from a branch منتخب کریں۔
4. Branch `main` اور folder `/ (root)` منتخب کرکے Save کریں۔

## اشاعت سے پہلے ضروری تبدیلی
`index.html` میں `https://YOUR-DOMAIN.example/` کو اصل ویب سائٹ کے URL سے تبدیل کریں۔
گوگل میں شمولیت یقینی نہیں ہوتی؛ Google Search Console میں domain/property verify کرکے sitemap جمع کرائیں۔ جب تک الگ صفحات نہیں بنائے جاتے، اس ابتدائی ورژن میں تمام ریکارڈ ایک ہی لائبریری صفحے پر دکھائے جائیں گے۔
