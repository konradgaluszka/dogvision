import Navbar from "../components/Navbar";
import { useLanguage } from "../context/language";
import { copy } from "../content/strings";

export default function OfferPage() {
  const { language } = useLanguage();
  const text = copy[language];

  const renderLineWithBoldPrice = (line) => {
    const separatorIndex = line.lastIndexOf("–");
    if (separatorIndex === -1) {
      return line;
    }

    const label = line.slice(0, separatorIndex).trimEnd();
    const price = line.slice(separatorIndex + 1).trimStart();

    return (
      <>
        {label} {"–"} <span className="font-semibold">{price}</span>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcfbf9]">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-6 py-16">

        <section id="services" className="mt-16">
          <h2 className="text-5xl font-semibold text-text">
            {text.behaviorist.offer.title}
          </h2>
          <div className="mt-6 grid gap-10 md:grid-cols-2">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
              <div className="flex flex-col gap-8">
                <div>
                  <div className="flex items-start gap-4">
                    <img
                      className="h-28 w-28 shrink-0 flex-none object-cover"
                      src="/nela1-grass.png"
                      alt="Behavioral consultation"
                    />
                    <div>
                      <h3 className="text-3xl font-semibold text-text">
                        {text.behaviorist.offer.sections[0].title}
                      </h3>
                      <p className="mt-3 text-base font-bold text-muted">
                        {text.behaviorist.offer.sections[0].subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 border-t border-slate-200" />
                  {text.behaviorist.offer.sections[0].duration ? (
                    <p className="mt-4 text-sm font-semibold text-muted">
                      {text.behaviorist.offer.sections[0].duration}
                    </p>
                  ) : null}
                  {text.behaviorist.offer.sections[0].lines ? (
                    <ul className="mt-4 space-y-2 text-base text-text">
                      {text.behaviorist.offer.sections[0].lines.map((line) => (
                        <li key={line}>{renderLineWithBoldPrice(line)}</li>
                      ))}
                    </ul>
                  ) : null}
                  {text.behaviorist.offer.sections[0].bullets ? (
                    <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                      <div className="flex items-start gap-4">
                        <img
                          className="mt-1 h-16 w-16 object-contain"
                          src="/tick.png"
                          alt=""
                          aria-hidden="true"
                        />
                        <ul className="space-y-2 text-base text-black">
                          {text.behaviorist.offer.sections[0].bullets.map(
                            (bullet) => (
                              <li key={bullet}>{bullet}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  {text.behaviorist.offer.sections[0].note ? (
                    <p className="mt-4 text-sm text-muted">
                      {text.behaviorist.offer.sections[0].note}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-auto flex justify-end pt-6">
                <button
                  className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                  type="button"
                >
                  {text.behaviorist.offer.bookButton}
                </button>
              </div>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
              <h3 className="text-3xl font-semibold text-text">
                {text.behaviorist.offer.sections[1].title}
              </h3>
              <p className="mt-4 text-base text-muted">
                {text.behaviorist.offer.sections[1].subtitle}
              </p>
              <div className="mt-5 border-t border-slate-200" />
              <div className="flex flex-col gap-8">
                <div className="grid grid-cols-[minmax(0,1fr)_7rem] items-start gap-4 sm:grid-cols-[minmax(0,1fr)_10rem] sm:gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,33.333333%)]">
                  <div className="min-w-0">
                    <p className="mt-2 text-base font-semibold text-muted">
                      {text.behaviorist.offer.sections[1].price}
                    </p>
                    {text.behaviorist.offer.sections[1].duration ? (
                      <p className="mt-1 text-sm font-semibold text-muted">
                        {text.behaviorist.offer.sections[1].duration}
                      </p>
                    ) : null}
                    {text.behaviorist.offer.sections[1].lines ? (
                      <ul className="mt-4 space-y-2 text-base text-text">
                        {text.behaviorist.offer.sections[1].lines.map((line) => (
                          <li key={line}>{renderLineWithBoldPrice(line)}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <div className="w-full md:w-full md:justify-self-end">
                    <img
                      className="w-full object-cover"
                      src="/training-phoebe-nela-maja.png"
                      alt="Behavioral consultation"
                    />
                  </div>
                </div>
                <div>
                  {text.behaviorist.offer.sections[1].bullets ? (
                    <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                      <div className="flex items-start gap-4">
                        <img
                          className="mt-1 h-16 w-16 object-contain"
                          src="/tick.png"
                          alt=""
                          aria-hidden="true"
                        />
                        <ul className="space-y-2 text-base text-black">
                          {text.behaviorist.offer.sections[1].bullets.map(
                            (bullet) => (
                              <li key={bullet}>{bullet}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  {text.behaviorist.offer.sections[1].note ? (
                    <p className="mt-4 text-sm text-muted">
                      {text.behaviorist.offer.sections[1].note}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-auto flex justify-end pt-6">
                <button
                  className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                  type="button"
                >
                  {text.behaviorist.offer.bookButton}
                </button>
              </div>
            </div>

            <div>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
                  <h3 className="text-3xl font-semibold text-text">
                    {text.behaviorist.offer.sections[2].title}
                  </h3>
                  <div className="mt-5 border-t border-slate-200" />
                  <div className="flex flex-col gap-8 md:flex-row">
                    <div className="md:w-5/12">
                      <img
                        className="w-full object-cover"
                        src="/nose.png"
                        alt="Behavioral consultation"
                      />
                    </div>
                    <div className="md:w-7/12">
                      <p className="mt-2 text-base font-semibold text-muted">
                        {text.behaviorist.offer.sections[2].price}
                      </p>
                      <p className="mt-4 text-base text-muted">
                        {text.behaviorist.offer.sections[2].subtitle}
                      </p>
                      {text.behaviorist.offer.sections[2].duration ? (
                        <p className="mt-1 text-sm font-semibold text-muted">
                          {text.behaviorist.offer.sections[2].duration}
                        </p>
                      ) : null}
                      {text.behaviorist.offer.sections[2].lines ? (
                        <ul className="mt-4 space-y-2 text-base text-text">
                          {text.behaviorist.offer.sections[2].lines.map((line) => (
                            <li key={line}>{renderLineWithBoldPrice(line)}</li>
                          ))}
                        </ul>
                      ) : null}
                      {text.behaviorist.offer.sections[2].bullets ? (
                        <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                          <div className="flex items-start gap-4">
                            <img
                              className="mt-1 h-16 w-16 object-contain"
                              src="/tick.png"
                              alt=""
                              aria-hidden="true"
                            />
                            <ul className="space-y-2 text-base text-black">
                              {text.behaviorist.offer.sections[2].bullets.map(
                                (bullet) => (
                                  <li key={bullet}>{bullet}</li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      ) : null}
                      {text.behaviorist.offer.sections[2].note ? (
                        <p className="mt-4 text-sm text-muted">
                          {text.behaviorist.offer.sections[2].note}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="mt-auto flex justify-end pt-6">
                    <button
                      className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                      type="button"
                    >
                      {text.behaviorist.offer.bookButton}
                    </button>
                  </div>
              </div>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
              <h3 className="text-3xl font-semibold text-text">
                {text.behaviorist.offer.sections[3].title}
              </h3>
              <div className="mt-5 border-t border-slate-200" />
              <div className="flex flex-col gap-8 md:flex-row-reverse">
                <div className="md:w-5/12">
                  <img
                    className="w-full object-cover"
                    src="/behavioral_consult.png"
                    alt="Behavioral consultation"
                  />
                </div>
                <div className="md:w-7/12">
                  <p className="mt-2 text-base font-semibold text-muted">
                    {text.behaviorist.offer.sections[3].price}
                  </p>
                  <p className="mt-4 text-base text-muted">
                    {text.behaviorist.offer.sections[3].subtitle}
                  </p>
                  {text.behaviorist.offer.sections[3].duration ? (
                    <p className="mt-1 text-sm font-semibold text-muted">
                      {text.behaviorist.offer.sections[3].duration}
                    </p>
                  ) : null}
                  {text.behaviorist.offer.sections[3].lines ? (
                    <ul className="mt-4 space-y-2 text-base text-text">
                      {text.behaviorist.offer.sections[3].lines.map((line) => (
                        <li key={line}>{renderLineWithBoldPrice(line)}</li>
                      ))}
                    </ul>
                  ) : null}
                  {text.behaviorist.offer.sections[3].bullets ? (
                    <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                      <div className="flex items-start gap-4">
                        <img
                          className="mt-1 h-16 w-16 object-contain"
                          src="/tick.png"
                          alt=""
                          aria-hidden="true"
                        />
                        <ul className="space-y-2 text-base text-black">
                          {text.behaviorist.offer.sections[3].bullets.map(
                            (bullet) => (
                              <li key={bullet}>{bullet}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  {text.behaviorist.offer.sections[3].note ? (
                    <p className="mt-4 text-sm text-muted">
                      {text.behaviorist.offer.sections[3].note}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-auto flex justify-end pt-6">
                <button
                  className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                  type="button"
                >
                  {text.behaviorist.offer.bookButton}
                </button>
              </div>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
              <h3 className="text-3xl font-semibold text-text">
                {text.behaviorist.offer.sections[4].title}
              </h3>
              <div className="mt-5 border-t border-slate-200" />
              <div className="flex flex-col gap-8 md:flex-row">
                <div className="md:w-5/12">
                  <img
                    className="w-full object-cover"
                    src="/behavioral_consult.png"
                    alt="Behavioral consultation"
                  />
                </div>
                <div className="md:w-7/12">
                  <p className="mt-2 text-base font-semibold text-muted">
                    {text.behaviorist.offer.sections[4].price}
                  </p>
                  <p className="mt-4 text-base text-muted">
                    {text.behaviorist.offer.sections[4].subtitle}
                  </p>
                  {text.behaviorist.offer.sections[4].duration ? (
                    <p className="mt-1 text-sm font-semibold text-muted">
                      {text.behaviorist.offer.sections[4].duration}
                    </p>
                  ) : null}
                  {text.behaviorist.offer.sections[4].lines ? (
                    <ul className="mt-4 space-y-2 text-base text-text">
                      {text.behaviorist.offer.sections[4].lines.map((line) => (
                        <li key={line}>{renderLineWithBoldPrice(line)}</li>
                      ))}
                    </ul>
                  ) : null}
                  {text.behaviorist.offer.sections[4].bullets ? (
                    <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                      <div className="flex items-start gap-4">
                        <img
                          className="mt-1 h-16 w-16 object-contain"
                          src="/tick.png"
                          alt=""
                          aria-hidden="true"
                        />
                        <ul className="space-y-2 text-base text-black">
                          {text.behaviorist.offer.sections[4].bullets.map(
                            (bullet) => (
                              <li key={bullet}>{bullet}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  {text.behaviorist.offer.sections[4].note ? (
                    <p className="mt-4 text-sm text-muted">
                      {text.behaviorist.offer.sections[4].note}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-auto flex justify-end pt-6">
                <button
                  className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                  type="button"
                >
                  {text.behaviorist.offer.bookButton}
                </button>
              </div>
            </div>

            <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/90">
              <h3 className="text-3xl font-semibold text-text">
                {text.behaviorist.offer.sections[5].title}
              </h3>
              <div className="mt-5 border-t border-slate-200" />
              <div className="flex flex-col gap-8 md:flex-row-reverse">
                <div className="md:w-5/12">
                  <img
                    className="w-full object-cover"
                    src="/behavioral_consult.png"
                    alt="Behavioral consultation"
                  />
                </div>
                <div className="md:w-7/12">
                  <p className="mt-2 text-base font-semibold text-muted">
                    {text.behaviorist.offer.sections[5].price}
                  </p>
                  <p className="mt-4 text-base text-muted">
                    {text.behaviorist.offer.sections[5].subtitle}
                  </p>
                  {text.behaviorist.offer.sections[5].duration ? (
                    <p className="mt-1 text-sm font-semibold text-muted">
                      {text.behaviorist.offer.sections[5].duration}
                    </p>
                  ) : null}
                  {text.behaviorist.offer.sections[5].lines ? (
                    <ul className="mt-4 space-y-2 text-base text-text">
                      {text.behaviorist.offer.sections[5].lines.map((line) => (
                        <li key={line}>{renderLineWithBoldPrice(line)}</li>
                      ))}
                    </ul>
                  ) : null}
                  {text.behaviorist.offer.sections[5].bullets ? (
                    <div className="mt-4 bg-emerald-100 px-3 py-3 text-black">
                      <div className="flex items-start gap-4">
                        <img
                          className="mt-1 h-16 w-16 object-contain"
                          src="/tick.png"
                          alt=""
                          aria-hidden="true"
                        />
                        <ul className="space-y-2 text-base text-black">
                          {text.behaviorist.offer.sections[5].bullets.map(
                            (bullet) => (
                              <li key={bullet}>{bullet}</li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  {text.behaviorist.offer.sections[5].note ? (
                    <p className="mt-4 text-sm text-muted">
                      {text.behaviorist.offer.sections[5].note}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className="mt-auto flex justify-end pt-6">
                <button
                  className="rounded-md bg-emerald-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-emerald-700"
                  type="button"
                >
                  {text.behaviorist.offer.bookButton}
                </button>
              </div>
            </div>
          </div>
        </section>






      </main>
    </div>
  );
}
