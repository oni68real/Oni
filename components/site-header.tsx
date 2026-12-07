import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand-mark">
        <span className="brand-mark__glyph" aria-hidden>
          G
        </span>
        <span className="brand-mark__text">Graphixia</span>
      </Link>
      <nav className="site-nav">
        <Link href="/create">ابدأ الهوية</Link>
      </nav>
    </header>
  );
}
