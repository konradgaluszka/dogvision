import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function AboutPage() {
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
            {text.behaviorist.about.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted">
            {text.behaviorist.about.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {text.behaviorist.about.badges.map((badge) => (
              <span
                className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                key={badge}
              >
                {badge}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.process.title}
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              {text.behaviorist.process.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.legal.title}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {text.behaviorist.legal.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
