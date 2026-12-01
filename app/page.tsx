import Link from "next/link";

export default function HomePage() {
  return (
    <main className="hero">
      <div className="hero__glow" aria-hidden />
      <div className="hero__content">
        <p className="hero__brand">Graphixia</p>
        <h2>هوية بصرية تُولد في دقائق</h2>
        <p>
          اكتب اسم علامتك، واحصل على شعارات SVG، لوحة ألوان، خطوط، معاينات تطبيق،
          ودليل استخدام جاهز للتصدير.
        </p>
        <div className="hero__cta">
          <Link href="/create" className="btn btn--primary">
            ابدأ الهوية
          </Link>
        </div>
      </div>
    </main>
  );
}
