import { useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

function Home() {
  const { language } = useLanguage();
  const text = copy[language];

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      window.location.replace("/index.html");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl px-6 py-16">
        <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-10 shadow-2xl shadow-slate-950/60">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            {text.hero.badge}
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
            {text.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300">
            {text.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100">
              {text.hero.ctaPrimary}
            </button>
            <Link
              className="rounded-full border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:border-slate-400"
              href="/offer"
            >
              {text.hero.ctaSecondary}
            </Link>
          </div>
        </section>

        <section id="offer" className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-white">
              {text.offer.title}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {text.offer.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6">
            <h2 className="text-xl font-semibold text-white">
              {text.offer.whyTitle}
            </h2>
            <p className="mt-4 text-sm text-slate-300">
              {text.offer.whyBody}
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="mt-16 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6"
        >
          <h2 className="text-xl font-semibold text-white">
            {text.contact.title}
          </h2>
          <p className="mt-4 text-sm text-slate-300">
            {text.contact.body}
          </p>
        </section>
      </main>
    </div>
  );
}

export default Home;
