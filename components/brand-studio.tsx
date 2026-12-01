"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { BrandPack } from "@/lib/brand-schema";
import { downloadBrandZip } from "@/lib/export-pack";
import { LogoPreview } from "@/components/logo-preview";
import { BusinessCardMockup } from "@/components/mockups/business-card";
import { SocialCoverMockup } from "@/components/mockups/social-cover";

type Props = {
  pack: BrandPack;
};

export function BrandStudio({ pack }: Props) {
  const [selectedLogoId, setSelectedLogoId] = useState(pack.logos[0]?.id ?? "");
  const [exporting, setExporting] = useState(false);

  const selectedLogo = useMemo(
    () => pack.logos.find((logo) => logo.id === selectedLogoId) ?? pack.logos[0],
    [pack.logos, selectedLogoId],
  );

  async function handleExport() {
    if (!selectedLogo) return;
    setExporting(true);
    try {
      await downloadBrandZip(pack, selectedLogo.id);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="studio">
      <div className="studio__hero">
        <div>
          <p className="eyebrow">هوية جاهزة</p>
          <h1>{pack.identity.name}</h1>
          <p className="lede">{pack.identity.tagline}</p>
          <p className="voice">{pack.identity.voice}</p>
        </div>
        <div className="studio__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={handleExport}
            disabled={exporting || !selectedLogo}
          >
            {exporting ? "جارٍ التصدير…" : "تحميل الحزمة ZIP"}
          </button>
          <Link href="/create" className="btn btn--ghost">
            توليد جديد
          </Link>
        </div>
      </div>

      <section className="studio-section">
        <div className="section-head">
          <h2>اختر الشعار</h2>
          <p>اختر أحد المقترحات ليظهر على المعاينات والتصدير.</p>
        </div>
        <div className="logo-grid">
          {pack.logos.map((logo) => (
            <LogoPreview
              key={logo.id}
              svg={logo.svg}
              label={logo.label}
              selected={logo.id === selectedLogo?.id}
              onSelect={() => setSelectedLogoId(logo.id)}
            />
          ))}
        </div>
      </section>

      <section className="studio-section studio-section--split">
        <div>
          <div className="section-head">
            <h2>لوحة الألوان</h2>
            <p>ألوان متماسكة جاهزة للتطبيق على اللمس الرقمية والمطبوعة.</p>
          </div>
          <div className="palette">
            {pack.identity.palette.map((color) => (
              <div key={`${color.role}-${color.hex}`} className="palette__swatch">
                <div
                  className="palette__chip"
                  style={{ background: color.hex }}
                />
                <div>
                  <strong>{color.name}</strong>
                  <span>{color.role}</span>
                  <code>{color.hex}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-head">
            <h2>الخطوط</h2>
            <p>{pack.identity.typography.rationale}</p>
          </div>
          <div className="type-card">
            <div>
              <span>عرض</span>
              <strong style={{ fontFamily: pack.identity.typography.display }}>
                {pack.identity.typography.display}
              </strong>
            </div>
            <div>
              <span>نص</span>
              <strong style={{ fontFamily: pack.identity.typography.body }}>
                {pack.identity.typography.body}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="studio-section">
        <div className="section-head">
          <h2>معاينات التطبيق</h2>
          <p>كيف تبدو الهوية على كرت عمل وغلاف سوشيال.</p>
        </div>
        <div className="mockup-grid">
          {selectedLogo ? (
            <>
              <BusinessCardMockup
                identity={pack.identity}
                logoSvg={selectedLogo.svg}
              />
              <SocialCoverMockup
                identity={pack.identity}
                logoSvg={selectedLogo.svg}
              />
            </>
          ) : null}
        </div>
      </section>

      <section className="studio-section">
        <div className="section-head">
          <h2>إرشادات الاستخدام</h2>
          <p>{pack.identity.guidelines.usage}</p>
        </div>
        <div className="guidelines">
          <div>
            <h3>افعل</h3>
            <ul>
              {pack.identity.guidelines.do.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>لا تفعل</h3>
            <ul>
              {pack.identity.guidelines.dont.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
