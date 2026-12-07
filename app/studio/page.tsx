"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { BrandPack } from "@/lib/brand-schema";
import { loadBrandPack } from "@/lib/session";
import { BrandStudio } from "@/components/brand-studio";

export default function StudioPage() {
  const [pack, setPack] = useState<BrandPack | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setPack(loadBrandPack());
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <main className="page">
        <div className="empty-state">
          <p>جارٍ تحميل الاستوديو…</p>
        </div>
      </main>
    );
  }

  if (!pack) {
    return (
      <main className="page">
        <div className="empty-state">
          <h1>لا توجد هوية بعد</h1>
          <p className="lede">ابدأ من المعالج لتوليد شعار وهوية بصرية.</p>
          <Link href="/create" className="btn btn--primary">
            ابدأ الهوية
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <BrandStudio pack={pack} />
    </main>
  );
}
