import { z } from "zod";

export const brandInputSchema = z.object({
  name: z.string().min(1).max(80),
  industry: z.string().min(1).max(80),
  audience: z.string().min(1).max(200),
  style: z.enum([
    "modern",
    "classic",
    "bold",
    "minimal",
    "playful",
    "luxury",
  ]),
  keywords: z.string().max(200).optional().default(""),
  colorPreference: z.string().max(120).optional().default(""),
});

export type BrandInput = z.infer<typeof brandInputSchema>;

export const paletteColorSchema = z.object({
  hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  role: z.enum(["primary", "secondary", "accent", "neutral", "background"]),
  name: z.string(),
});

export const brandIdentitySchema = z.object({
  name: z.string(),
  tagline: z.string(),
  voice: z.string(),
  palette: z.array(paletteColorSchema).min(4).max(6),
  typography: z.object({
    display: z.string(),
    body: z.string(),
    rationale: z.string(),
  }),
  logoBrief: z.string(),
  logoVariants: z
    .array(
      z.object({
        label: z.string(),
        prompt: z.string(),
      }),
    )
    .min(3)
    .max(4),
  guidelines: z.object({
    do: z.array(z.string()).min(3).max(6),
    dont: z.array(z.string()).min(3).max(6),
    usage: z.string(),
  }),
});

export type BrandIdentity = z.infer<typeof brandIdentitySchema>;

export type GeneratedLogo = {
  id: string;
  label: string;
  svg: string;
};

export type BrandPack = {
  input: BrandInput;
  identity: BrandIdentity;
  logos: GeneratedLogo[];
  createdAt: string;
};

export const STYLE_LABELS: Record<BrandInput["style"], string> = {
  modern: "حديث",
  classic: "كلاسيكي",
  bold: "جريء",
  minimal: "بسيط",
  playful: "مرح",
  luxury: "فاخر",
};
