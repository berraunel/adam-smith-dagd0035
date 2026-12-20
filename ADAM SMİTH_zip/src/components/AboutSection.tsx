import { ABOUT_DATA } from '../data/adamSmithContent';

export function AboutSection() {
  return (
    <section
      id="hakkinda"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left narrative column (approx. 65-75ch reading measure) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wide text-brass tabular-nums">
              01 · Biyografik Çerçeve
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem]"
            >
              {ABOUT_DATA.title}
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              {ABOUT_DATA.subtitle}
            </p>

            <div className="mt-8 space-y-6 max-w-prose text-[16px] leading-[1.82] text-ink-secondary sm:text-[17px]">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'drop-cap' : undefined}>
                  {paragraph}
                  <sup className="ml-1 font-mono text-[11px] text-brick">
                    <a href="#kaynak-2" className="hover:underline">
                      [2]
                    </a>
                  </sup>
                </p>
              ))}
            </div>
          </div>

          {/* Right archival accession ledger */}
          <aside className="lg:col-span-5 lg:pt-12">
            <div className="border-t border-b border-hairline-strong/60 bg-surface px-6 py-7 sm:px-7">
              <h3 className="font-display text-2xl font-medium text-ink">
                Özet Künye
              </h3>
              <dl className="mt-5 divide-y divide-hairline">
                {ABOUT_DATA.facts.map((fact) => (
                  <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs text-ink-muted">{fact.label}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        {/* Cohesive typographic Enlightenment pull-quote band (replaces mismatched photo) */}
        <figure className="mt-16 border-t border-b border-hairline-strong/50 py-12 text-center lg:mt-20">
          <blockquote className="mx-auto max-w-3xl font-display text-2xl font-normal italic leading-[1.45] text-ink sm:text-3xl">
            “İnsan ne kadar bencil varsayılırsa varsayılsın, doğasında başkalarının
            yazgısıyla ilgilenmesini ve onların mutluluğunu kendisi için gerekli
            kılmasını sağlayan açık ilkeler vardır.”
          </blockquote>
          <figcaption className="mt-5 font-mono text-xs tracking-wide text-brass tabular-nums">
            Adam Smith · Ahlaki Duygular Kuramı (1759), I. Kısım, I. Bölüm, I. Fasıl
            <sup className="ml-1 text-brick">
              <a href="#kaynak-4" className="hover:underline">
                [4]
              </a>
            </sup>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
