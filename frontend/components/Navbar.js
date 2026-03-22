import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const text = copy[language];
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800/80 backdrop-blur">
      <div className="relative">
        <div className="absolute inset-0 bg-[url('/navbar.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-slate-950/70" />
        <div
          className={`relative mx-auto flex w-full max-w-5xl items-center justify-between px-6 transition-all duration-300 ${
            isScrolled ? "h-20" : "h-[500px]"
          }`}
        >
          <Link className="text-lg font-semibold tracking-wide text-white" href="/">
            {text.brand}
          </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-200">
          <Link className="transition hover:text-white" href="/offer">
            {text.nav.offer}
          </Link>
          <Link className="transition hover:text-white" href="/about">
            {text.nav.about}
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
      </div>
    </header>
  );
}
