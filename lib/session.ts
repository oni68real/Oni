import type { BrandPack } from "./brand-schema";

const STORAGE_KEY = "graphixia-brand-pack";

export function saveBrandPack(pack: BrandPack) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pack));
}

export function loadBrandPack(): BrandPack | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as BrandPack;
  } catch {
    return null;
  }
}

export function clearBrandPack() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}
