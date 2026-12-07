"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  STYLE_LABELS,
  type BrandInput,
  type BrandPack,
} from "@/lib/brand-schema";
import { saveBrandPack } from "@/lib/session";

const initial: BrandInput = {
  name: "",
  industry: "",
  audience: "",
  style: "modern",
  keywords: "",
  colorPreference: "",
};

export function CreateWizard() {
  const router = useRouter();
  const [form, setForm] = useState<BrandInput>(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState(0);

  function update<K extends keyof BrandInput>(key: K, value: BrandInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "فشل التوليد");
      }

      saveBrandPack(data as BrandPack);
      router.push("/studio");
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع");
      setLoading(false);
    }
  }

  return (
    <form className="wizard" onSubmit={onSubmit}>
      <div className="wizard__progress" aria-hidden>
        <span className={step === 0 ? "is-active" : ""} />
        <span className={step === 1 ? "is-active" : ""} />
      </div>

      {step === 0 ? (
        <div className="wizard__panel animate-rise">
          <h1>عرّف علامتك</h1>
          <p className="lede">ابدأ بالاسم والمجال والجمهور — الباقي على Graphixia.</p>

          <label>
            اسم العلامة
            <input
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="مثال: نَبض"
            />
          </label>

          <label>
            المجال
            <input
              required
              value={form.industry}
              onChange={(e) => update("industry", e.target.value)}
              placeholder="تقنية، مقاهي، تعليم…"
            />
          </label>

          <label>
            الجمهور المستهدف
            <textarea
              required
              rows={3}
              value={form.audience}
              onChange={(e) => update("audience", e.target.value)}
              placeholder="من هم عملاؤك؟ وما الذي يهمهم؟"
            />
          </label>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setStep(1)}
            disabled={!form.name || !form.industry || !form.audience}
          >
            التالي
          </button>
        </div>
      ) : (
        <div className="wizard__panel animate-rise">
          <h1>حدد الاتجاه البصري</h1>
          <p className="lede">الأسلوب والكلمات المفتاحية توجّه توليد الشعار والألوان.</p>

          <fieldset className="style-grid">
            <legend>الأسلوب</legend>
            {(Object.keys(STYLE_LABELS) as BrandInput["style"][]).map((style) => (
              <label key={style} className={form.style === style ? "is-selected" : ""}>
                <input
                  type="radio"
                  name="style"
                  value={style}
                  checked={form.style === style}
                  onChange={() => update("style", style)}
                />
                {STYLE_LABELS[style]}
              </label>
            ))}
          </fieldset>

          <label>
            كلمات مفتاحية
            <input
              value={form.keywords}
              onChange={(e) => update("keywords", e.target.value)}
              placeholder="ثقة، سرعة، دفء…"
            />
          </label>

          <label>
            تفضيل ألوان (اختياري)
            <input
              value={form.colorPreference}
              onChange={(e) => update("colorPreference", e.target.value)}
              placeholder="أخضر زمردي، أسود مطفي…"
            />
          </label>

          {error ? <p className="form-error">{error}</p> : null}

          <div className="wizard__actions">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setStep(0)}
              disabled={loading}
            >
              رجوع
            </button>
            <button type="submit" className="btn btn--primary" disabled={loading}>
              {loading ? "جارٍ توليد الهوية…" : "ولّد الهوية"}
            </button>
          </div>

          {loading ? (
            <div className="generating" role="status">
              <div className="generating__orb" />
              <p>نرسم الشعار ونبني الألوان والخطوط والمعاينات…</p>
            </div>
          ) : null}
        </div>
      )}
    </form>
  );
}
