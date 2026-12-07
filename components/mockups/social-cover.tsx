"use client";

import type { BrandIdentity } from "@/lib/brand-schema";
import { svgToDataUrl } from "@/lib/svg";

type Props = {
  identity: BrandIdentity;
  logoSvg: string;
};

export function SocialCoverMockup({ identity, logoSvg }: Props) {
  const primary =
    identity.palette.find((c) => c.role === "primary")?.hex ?? "#0F766E";
  const secondary =
    identity.palette.find((c) => c.role === "secondary")?.hex ?? "#134E4A";
  const accent =
    identity.palette.find((c) => c.role === "accent")?.hex ?? "#E8A838";
  const background =
    identity.palette.find((c) => c.role === "background")?.hex ?? "#F7F4EF";

  return (
    <div className="mockup-frame">
      <p className="mockup-frame__title">غلاف سوشيال</p>
      <div
        className="social-cover"
        style={{
          background: `linear-gradient(135deg, ${primary} 0%, ${secondary} 55%, ${accent} 140%)`,
          color: background,
        }}
      >
        <div className="social-cover__content">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={svgToDataUrl(logoSvg)} alt="" className="social-cover__logo" />
          <div>
            <h3>{identity.name}</h3>
            <p>{identity.tagline}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
