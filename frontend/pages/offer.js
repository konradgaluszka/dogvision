import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function OfferPage() {
  const { language } = useLanguage();
  const text = copy[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-6 py-16">
        <section className="rounded-3xl border border-slate-800/80 bg-slate-900/70 p-10 shadow-2xl shadow-slate-950/60">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            {text.hero.badge}
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-white md:text-5xl">
            {text.behaviorist.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            {text.behaviorist.lead}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {text.behaviorist.cards.map((card) => (
              <div
                className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-6"
                key={card.title}
              >
                <h2 className="text-lg font-semibold text-white">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm text-slate-300">{card.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-slate-100">
              {text.behaviorist.cta}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
