export function extractSvg(text: string): string {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:svg)?\s*([\s\S]*?)```/i);
  const candidate = (fenced?.[1] ?? trimmed).trim();
  const start = candidate.indexOf("<svg");
  const end = candidate.lastIndexOf("</svg>");
  if (start === -1 || end === -1) {
    throw new Error("لم يتم العثور على SVG صالح");
  }
  return candidate.slice(start, end + "</svg>".length);
}

export function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function ensureSvgNamespace(svg: string): string {
  if (/xmlns=/.test(svg)) return svg;
  return svg.replace(
    "<svg",
    '<svg xmlns="http://www.w3.org/2000/svg"',
  );
}
