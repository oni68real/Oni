# Graphixia

مولد شعار وهوية بصرية بالـ AI: شعارات SVG، ألوان، خطوط، كرت عمل، غلاف سوشيال، ودليل استخدام.

## التشغيل

```bash
npm install
cp .env.example .env.local
# أضف AI_GATEWAY_API_KEY (و QUIVERAI_API_KEY اختياريًا)
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

## التدفق

1. الصفحة الرئيسية → **ابدأ الهوية**
2. أدخل اسم العلامة، المجال، الجمهور، والأسلوب
3. التوليد عبر `/api/generate`
4. الاستوديو: اختيار شعار، معاينات، تصدير ZIP

## البيئة

| المتغير | الاستخدام |
| --- | --- |
| `AI_GATEWAY_API_KEY` | توليد الهوية النصية + SVG احتياطي |
| `QUIVERAI_API_KEY` | شعارات SVG عبر QuiverAI Arrow 2 |
