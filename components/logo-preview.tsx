"use client";

import { svgToDataUrl } from "@/lib/svg";

type Props = {
  svg: string;
  label?: string;
  selected?: boolean;
  onSelect?: () => void;
};

export function LogoPreview({ svg, label, selected, onSelect }: Props) {
  const content = (
    <>
      <div className="logo-preview__canvas">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={svgToDataUrl(svg)} alt={label ?? "شعار"} />
      </div>
      {label ? <p className="logo-preview__label">{label}</p> : null}
    </>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        className={`logo-preview ${selected ? "is-selected" : ""}`}
        onClick={onSelect}
      >
        {content}
      </button>
    );
  }

  return <div className="logo-preview">{content}</div>;
}
