import { generateImage, generateText, Output } from "ai";
import { quiverai } from "@ai-sdk/quiverai";
import {
  brandIdentitySchema,
  brandInputSchema,
  type GeneratedLogo,
} from "@/lib/brand-schema";
import {
  buildIdentitySystemPrompt,
  buildIdentityUserPrompt,
  buildSvgFallbackPrompt,
} from "@/lib/prompts";
import { extractSvg, ensureSvgNamespace } from "@/lib/svg";

export const maxDuration = 120;

async function generateLogoSvg(args: {
  brandName: string;
  label: string;
  prompt: string;
  primary: string;
  secondary: string;
}): Promise<string> {
  if (process.env.QUIVERAI_API_KEY) {
    try {
      const { image } = await generateImage({
        model: quiverai.image("arrow-2"),
        prompt: `Brand logo for "${args.brandName}". ${args.prompt}. Flat SVG logo, clean geometry, professional, scalable.`,
        providerOptions: {
          quiverai: {
            instructions:
              "Create a single clean SVG logo on transparent background. Prefer flat shapes, limited colors, and clear silhouette.",
            attributes: {
              viewBox: { minX: 0, minY: 0, width: 512, height: 512 },
            },
            maxOutputTokens: 4096,
          },
        },
      });

      const svg = new TextDecoder().decode(image.uint8Array);
      return ensureSvgNamespace(extractSvg(svg));
    } catch (error) {
      console.warn("QuiverAI failed, falling back to text SVG:", error);
    }
  }

  const { text } = await generateText({
    model: "openai/gpt-4.1-mini",
    prompt: buildSvgFallbackPrompt(args),
  });

  return ensureSvgNamespace(extractSvg(text));
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = brandInputSchema.parse(body);

    const { output: identity } = await generateText({
      model: "openai/gpt-4.1-mini",
      system: buildIdentitySystemPrompt(),
      prompt: buildIdentityUserPrompt(input),
      output: Output.object({ schema: brandIdentitySchema }),
    });

    if (!identity) {
      return Response.json(
        { error: "تعذر توليد الهوية البصرية" },
        { status: 500 },
      );
    }

    const primary =
      identity.palette.find((c) => c.role === "primary")?.hex ?? "#0F766E";
    const secondary =
      identity.palette.find((c) => c.role === "accent")?.hex ??
      identity.palette.find((c) => c.role === "secondary")?.hex ??
      "#F4C95F";

    const logos: GeneratedLogo[] = [];
    for (const [index, variant] of identity.logoVariants.entries()) {
      const svg = await generateLogoSvg({
        brandName: identity.name,
        label: variant.label,
        prompt: `${identity.logoBrief}. ${variant.prompt}`,
        primary,
        secondary,
      });
      logos.push({
        id: `logo-${index + 1}`,
        label: variant.label,
        svg,
      });
    }

    return Response.json({
      input,
      identity,
      logos,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error(error);
    const message =
      error instanceof Error ? error.message : "حدث خطأ أثناء التوليد";
    return Response.json({ error: message }, { status: 500 });
  }
}
