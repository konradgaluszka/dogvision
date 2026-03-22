import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function OfferPage() {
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
            {text.behaviorist.hero.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted">
            {text.behaviorist.hero.lead}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <button className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-slate-800">
              {text.behaviorist.hero.primaryCta}
            </button>
            <a
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-text transition hover:border-slate-400"
              href="#services"
            >
              {text.behaviorist.hero.secondaryCta}
            </a>
          </div>
        </section>

        <section id="services" className="mt-16">
          <h2 className="text-2xl font-semibold text-text">
            {text.behaviorist.services.title}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {text.behaviorist.services.items.map((card) => (
              <div
                className="rounded-2xl border border-border/80 bg-surface p-6"
                key={card.title}
              >
                <h3 className="text-lg font-semibold text-text">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm text-muted">{card.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.about.title}
            </h2>
            <p className="mt-4 text-sm text-muted">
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
          </div>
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
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.pricing.title}
            </h2>
            <div className="mt-4 space-y-3 text-sm text-muted">
              {text.behaviorist.pricing.items.map((item) => (
                <div
                  className="flex items-center justify-between border-b border-border/80 pb-2"
                  key={item.label}
                >
                  <span>{item.label}</span>
                  <span className="font-semibold text-text">{item.value}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted">
              {text.behaviorist.pricing.note}
            </p>
          </div>
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.testimonials.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted">
              {text.behaviorist.testimonials.items.map((item) => (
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

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-surface p-6">
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.faq.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm text-muted">
              {text.behaviorist.faq.items.map((item) => (
                <div key={item.q}>
                  <p className="font-semibold text-text">{item.q}</p>
                  <p className="mt-1 text-muted">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div
            id="contact"
            className="rounded-2xl border border-border/80 bg-surface p-6"
          >
            <h2 className="text-xl font-semibold text-text">
              {text.behaviorist.contact.title}
            </h2>
            <p className="mt-4 text-sm text-muted">
              {text.behaviorist.contact.body}
            </p>
            <div className="mt-4 space-y-2 text-sm text-muted">
              <p>{text.behaviorist.contact.email}</p>
              <p>{text.behaviorist.contact.phone}</p>
            </div>
            <button className="mt-6 rounded-full bg-text px-6 py-3 text-sm font-semibold text-base transition hover:-translate-y-0.5 hover:bg-slate-800">
              {text.behaviorist.hero.primaryCta}
            </button>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-border/80 bg-surface p-6">
          <h2 className="text-xl font-semibold text-text">
            {text.behaviorist.legal.title}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {text.behaviorist.legal.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
