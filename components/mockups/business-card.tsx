"use client";

import type { BrandIdentity } from "@/lib/brand-schema";
import { svgToDataUrl } from "@/lib/svg";

type Props = {
  identity: BrandIdentity;
  logoSvg: string;
};

export function BusinessCardMockup({ identity, logoSvg }: Props) {
  const primary =
    identity.palette.find((c) => c.role === "primary")?.hex ?? "#0F766E";
  const background =
    identity.palette.find((c) => c.role === "background")?.hex ?? "#F7F4EF";
  const accent =
    identity.palette.find((c) => c.role === "accent")?.hex ?? "#E8A838";
  const neutral =
    identity.palette.find((c) => c.role === "neutral")?.hex ?? "#1C1917";

  return (
    <div className="mockup-frame">
      <p className="mockup-frame__title">كرت عمل</p>
      <div
        className="business-card"
        style={{
          background,
          color: neutral,
          borderColor: `${primary}33`,
        }}
      >
        <div className="business-card__top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svgToDataUrl(logoSvg)} alt="" className="business-card__logo" />
          <div>
            <strong style={{ color: primary }}>{identity.name}</strong>
            <p>{identity.tagline}</p>
          </div>
        </div>
        <div className="business-card__bottom">
          <div>
            <span>اسم المسؤول</span>
            <span>مدير العلامة</span>
          </div>
          <div style={{ color: accent }}>
            <span>hello@{identity.name.replace(/\s+/g, "").toLowerCase()}.com</span>
            <span>+966 50 000 0000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
