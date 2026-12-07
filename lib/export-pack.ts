import JSZip from "jszip";
import { saveAs } from "file-saver";
import type { BrandPack } from "./brand-schema";
import { ensureSvgNamespace } from "./svg";

function guidelinesMarkdown(pack: BrandPack): string {
  const { identity } = pack;
  const palette = identity.palette
    .map((c) => `- **${c.name}** (${c.role}): \`${c.hex}\``)
    .join("\n");

  return `# دليل الهوية البصرية — ${identity.name}

## الشعار
${identity.tagline}

## الصوت
${identity.voice}

## الألوان
${palette}

## الخطوط
- عرض: ${identity.typography.display}
- نص: ${identity.typography.body}
- السبب: ${identity.typography.rationale}

## افعل
${identity.guidelines.do.map((item) => `- ${item}`).join("\n")}

## لا تفعل
${identity.guidelines.dont.map((item) => `- ${item}`).join("\n")}

## الاستخدام
${identity.guidelines.usage}
`;
}

function colorsCss(pack: BrandPack): string {
  return `:root {\n${pack.identity.palette
    .map((c) => `  --color-${c.role}: ${c.hex}; /* ${c.name} */`)
    .join("\n")}\n}\n`;
}

export async function downloadBrandZip(
  pack: BrandPack,
  selectedLogoId: string,
) {
  const zip = new JSZip();
  const folder = zip.folder(pack.identity.name.replace(/\s+/g, "-"))!;
  const selected =
    pack.logos.find((l) => l.id === selectedLogoId) ?? pack.logos[0];

  folder.file(
    "guidelines.md",
    guidelinesMarkdown(pack),
  );
  folder.file("colors.css", colorsCss(pack));
  folder.file("brand.json", JSON.stringify(pack.identity, null, 2));

  const logos = folder.folder("logos")!;
  for (const logo of pack.logos) {
    logos.file(
      `${logo.label.replace(/\s+/g, "-").toLowerCase()}.svg`,
      ensureSvgNamespace(logo.svg),
    );
  }

  if (selected) {
    folder.file("logo-selected.svg", ensureSvgNamespace(selected.svg));
  }

  const blob = await zip.generateAsync({ type: "blob" });
  saveAs(blob, `${pack.identity.name.replace(/\s+/g, "-")}-brand-kit.zip`);
}
