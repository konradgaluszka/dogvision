import Link from "next/link";
import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

function Home() {
  const { language } = useLanguage();
  const text = copy[language];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl px-6 py-16">
        <section className="rounded-none border-2 border-emerald-600 bg-white p-10">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
            {text.hero.badge}
          </p>
          <h1 className="mt-4 text-5xl font-semibold text-slate-900 md:text-6xl">
            {text.hero.title}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            {text.hero.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-md border-2 border-emerald-600 px-6 py-3 text-base font-semibold text-emerald-700 transition hover:bg-emerald-50">
              {text.hero.ctaPrimary}
            </button>
            <Link
              className="rounded-md border-2 border-slate-300 px-6 py-3 text-base font-semibold text-slate-800 transition hover:border-slate-400"
              href="/offer"
            >
              {text.hero.ctaSecondary}
            </Link>
          </div>
        </section>

        <section id="offer" className="mt-16">
          <h2 className="text-3xl font-semibold text-slate-900">
            {text.home.services.title}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {text.home.services.items.map((item) => (
              <div
                className="rounded-none border-2 border-slate-400 bg-white p-6"
                key={item.title}
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-base text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-none border-2 border-emerald-600 bg-white p-6">
            <h2 className="text-2xl font-semibold text-slate-900">
              {text.home.problems.title}
            </h2>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              {text.home.problems.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-none border-2 border-emerald-600 bg-white p-6">
            <h2 className="text-2xl font-semibold text-slate-900">
              {text.home.testimonials.title}
            </h2>
            <div className="mt-4 space-y-4 text-base text-slate-600">
              {text.home.testimonials.items.map((item) => (
                <div
                  className="rounded-none border-2 border-slate-400 bg-[#faf8f4] p-4"
                  key={item.author}
                >
                  <p>“{item.quote}”</p>
                  <p className="mt-2 text-sm text-slate-500">
                    — {item.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-none border-2 border-slate-400 bg-white p-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            {text.home.about.title}
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {text.home.about.body}
          </p>
        </section>

        <section className="mt-16 rounded-none border-2 border-emerald-600 bg-white p-10">
          <h2 className="text-3xl font-semibold text-slate-900">
            {text.home.cta.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            {text.home.cta.body}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              className="rounded-md border-2 border-emerald-600 px-6 py-3 text-base font-semibold text-emerald-700 transition hover:bg-emerald-50"
              href="/offer#contact"
            >
              {text.home.cta.button}
            </Link>
            <Link
              className="rounded-md border-2 border-slate-300 px-6 py-3 text-base font-semibold text-slate-800 transition hover:border-slate-400"
              href="/offer"
            >
              {text.hero.ctaSecondary}
            </Link>
          </div>
        </section>

        <section
          id="contact"
          className="mt-16 rounded-none border-2 border-slate-400 bg-white p-6"
        >
          <h2 className="text-2xl font-semibold text-slate-900">
            {text.contact.title}
          </h2>
          <p className="mt-4 text-base text-slate-600">
            {text.contact.body}
          </p>
        </section>
      </main>
    </div>
  );
}

export default Home;
