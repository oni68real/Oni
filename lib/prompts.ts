import { BrandInput, STYLE_LABELS } from "./brand-schema";

export function buildIdentitySystemPrompt() {
  return `أنت مدير هوية بصرية محترف. مهمتك تصميم نظام هوية متكامل لعلامة تجارية.

القواعد:
- اكتب الأسماء والوصف والصوت والإرشادات بالعربية الفصحى الواضحة، مع الإبقاء على أسماء الخطوط بالإنجليزية الشائعة للويب (مثل Inter, Space Grotesk, IBM Plex Sans Arabic, Cairo, Tajawal).
- لوحة الألوان: 5 ألوان بهكس صحيح #RRGGBB وأدوار واضحة.
- logoBrief: وصف إنجليزي مختصر لشعار أيقوني نظيف، مسطح، مناسب لـ SVG، بدون تدرجات معقدة أو صور فوتوغرافية.
- logoVariants: 3 إلى 4 تنويعات أسلوبية مختلفة لنفس العلامة (كلمة + أيقونة، أيقونة فقط، مونوغرام، إلخ) مع prompt إنجليزي لكل واحدة جاهز لمولد SVG.
- اجعل الهوية متماسكة وقابلة للتطبيق على كرت عمل وغلاف سوشيال.`;
}

export function buildIdentityUserPrompt(input: BrandInput) {
  return `صمّم هوية بصرية للعلامة التالية:

الاسم: ${input.name}
المجال: ${input.industry}
الجمهور: ${input.audience}
الأسلوب: ${STYLE_LABELS[input.style]} (${input.style})
كلمات مفتاحية: ${input.keywords || "غير محددة"}
تفضيل ألوان: ${input.colorPreference || "حرّ"}

أرجع كائن الهوية الكامل حسب المخطط.`;
}

export function buildSvgFallbackPrompt(args: {
  brandName: string;
  label: string;
  prompt: string;
  primary: string;
  secondary: string;
}) {
  return `Generate a clean, professional logo as a single SVG document for the brand "${args.brandName}".
Variant: ${args.label}
Brief: ${args.prompt}
Prefer colors ${args.primary} and ${args.secondary}, but keep it simple and scalable.
Requirements:
- Return ONLY valid SVG markup (no markdown fences)
- viewBox="0 0 512 512"
- flat vector shapes, no external images, no scripts
- works on transparent background
- include the brand name as text when it fits the variant`;
}
