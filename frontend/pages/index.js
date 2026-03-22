import Link from "next/link";
import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

function Home() {
  const { language } = useLanguage();
  const text = copy[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-base via-surface to-surface-2">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl px-6 py-16">
        <section className="rounded-3xl border border-border/80 bg-surface p-10 shadow-2xl shadow-slate-200/60">
          <p className="text-xs uppercase tracking-[0.4em] text-muted">
            {text.hero.badge}
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-text md:text-5xl">
            {text.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted">
            {text.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-slate-800">
              {text.hero.ctaPrimary}
            </button>
            <Link
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition hover:border-slate-400"
              href="/offer"
            >
              {text.hero.ctaSecondary}
            </Link>
          </div>
          <div className="mt-10 grid gap-6 border-t border-border/80 pt-8 sm:grid-cols-3">
            {text.home.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-text">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="offer" className="mt-16">
          <h2 className="text-2xl font-semibold text-text">
            {text.home.services.title}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {text.home.services.items.map((item) => (
              <div
                className="rounded-2xl border border-border/80 bg-surface p-6"
                key={item.title}
              >
                <h3 className="text-lg font-semibold text-text">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.home.process.title}
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              {text.home.process.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.home.testimonials.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted">
              {text.home.testimonials.items.map((item) => (
                <div
                  className="rounded-xl border border-border/80 bg-surface-2 p-4"
                  key={item.author}
                >
                  <p>“{item.quote}”</p>
                  <p className="mt-2 text-xs text-muted">
                    — {item.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mt-16 rounded-2xl border border-border/80 bg-surface p-6"
        >
          <h2 className="text-xl font-semibold text-text">
            {text.contact.title}
          </h2>
          <p className="mt-4 text-sm text-muted">
            {text.contact.body}
          </p>
        </section>

        <section className="mt-16 rounded-3xl border border-border/80 bg-gradient-to-r from-surface to-surface-2 p-10">
          <h2 className="text-2xl font-semibold text-text">
            {text.home.cta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            {text.home.cta.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-slate-800"
              href="/offer#contact"
            >
              {text.home.cta.button}
            </Link>
            <Link
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition hover:border-slate-400"
              href="/offer"
            >
              {text.hero.ctaSecondary}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
