import Link from "next/link";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const text = copy[language];

  return (
    <header className="sticky top-0 z-10 border-b-2 border-slate-400 bg-base/90 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-5xl items-center justify-between px-6">
        <Link className="flex items-center gap-4" href="/">
          <img
            className="w-64 object-contain"
            src="/logo1.png"
            alt="Dogvision logo"
          />

        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-900">
          <Link className="transition hover:text-slate-700" href="/offer">
            {text.nav.offer}
          </Link>
          <Link className="transition hover:text-slate-700" href="/about">
            {text.nav.about}
          </Link>
          <Link className="transition hover:text-slate-700" href="/#contact">
            {text.nav.contact}
          </Link>
          <button
            className="rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted transition hover:border-slate-400 hover:text-text"
            type="button"
            onClick={toggleLanguage}
          >
            {text.nav.toggle}
          </button>
        </nav>
      </div>
    </header>
  );
}
