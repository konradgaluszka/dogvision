import Link from "next/link";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const text = copy[language];

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        <Link className="text-lg font-semibold tracking-wide text-white" href="/">
          {text.brand}
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-200">
          <Link className="transition hover:text-white" href="/offer">
            {text.nav.offer}
          </Link>
          <Link className="transition hover:text-white" href="/#contact">
            {text.nav.contact}
          </Link>
          <button
            className="rounded-full border border-slate-700 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-200 transition hover:border-slate-500 hover:text-white"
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
