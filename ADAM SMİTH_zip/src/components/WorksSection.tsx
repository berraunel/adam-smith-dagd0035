import { useState } from 'react';
import {
  ASSETS,
  INVISIBLE_HAND_NOTE,
  WORKS_DATA,
  type WorkItem,
} from '../data/adamSmithContent';
import { ArchivalImage } from './ArchivalImage';

type FilterKey = 'tumu' | WorkItem['category'];

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'tumu', label: 'Tümü' },
  { key: 'ahlak', label: 'Ahlak Felsefesi' },
  { key: 'iktisat', label: 'Siyasal İktisat' },
  { key: 'miras', label: 'Kuramsal Miras' },
];

export function WorksSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterKey>('tumu');

  const visibleWorks =
    selectedFilter === 'tumu'
      ? WORKS_DATA
      : WORKS_DATA.filter((item) => item.category === selectedFilter);

  return (
    <section
      id="eserleri"
      aria-labelledby="works-heading"
      className="scroll-mt-24 border-b border-hairline bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
        {/* Section header + interactive segmented filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wide text-brass tabular-nums">
              02 · Düşünce ve Yayınlar
            </p>
            <h2
              id="works-heading"
              className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem]"
            >
              Eserleri ve Başarıları
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Eser kategorisi filtresi"
            className="flex w-full flex-wrap items-center gap-1 border border-hairline bg-surface-elevated p-1 sm:inline-flex sm:w-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedFilter === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(option.key)}
                  className={`min-h-[34px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    active
                      ? 'bg-accent text-accent-contrast'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cohesive watercolor & ink symbolic centerpiece illustration */}
        <div className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <ArchivalImage
              src={ASSETS.worksIllustration}
              alt="Ticaret yollarını simgeleyen harita rulosu, ciltli iktisat kitapları ve 18. yüzyıl İskoç liman silüetini bir araya getiren sulu boya ve ince mürekkep illüstrasyonu"
              figureNumber="Resim 1"
              caption="Ticaret yolları, liman silüeti ve ciltli iktisat kitapları; sulu boya ve ince mürekkep tekniğiyle temsili olarak hazırlanmıştır."
              aspectClass="aspect-[1200/896]"
              fit="contain"
              width={1200}
              height={896}
              fallbackTitle="Ticaret Yolları ve İktisat Eserleri"
              matInDark
            />
          </div>
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wide text-ink-muted tabular-nums">
              1759 — 1776
            </p>
            <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
              Ahlak Felsefesinden Siyasal İktisada
            </h3>
            <p className="mt-3 text-[15px] leading-[1.75] text-ink-secondary">
              Smith’in çalışmaları; insanın ahlaki yargıları ile deniz aşırı ticaret, iş
              bölümü ve piyasa düzeninin kurumsal işleyişini aynı tarihsel bütünlük
              içinde ele alır.
            </p>
          </div>
        </div>

        {/* Works list: strictly Title + 3 crisp sentences per item */}
        <div className="mt-12 divide-y divide-hairline border-t border-b border-hairline">
          {visibleWorks.map((work) => (
            <article
              key={work.id}
              className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 text-xs text-ink-muted tabular-nums">
                  <span className="font-mono">{work.index}.</span>
                  <span aria-hidden="true">·</span>
                  <span>{work.categoryLabel}</span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-ink">
                  {work.title}
                </h3>
                {work.originalTitle && (
                  <p className="mt-2 font-serif text-sm italic text-ink-muted">
                    {work.originalTitle}
                  </p>
                )}
              </div>

              <div className="lg:col-span-8">
                <p className="max-w-prose text-[16px] leading-[1.82] text-ink-secondary sm:text-[17px]">
                  {work.sentences.join(' ')}
                  <sup className="ml-1 font-mono text-[11px] text-brick">
                    <a
                      href={`#kaynak-${work.citationRef.split(',')[0].trim()}`}
                      className="hover:underline"
                    >
                      [{work.citationRef}]
                    </a>
                  </sup>
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Sober conceptual note on "Görünmez El" (no thick left border) */}
        <aside
          aria-labelledby="invisible-hand-heading"
          className="mt-12 border border-hairline bg-surface-elevated px-6 py-7 sm:px-9 sm:py-8"
        >
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h3
                id="invisible-hand-heading"
                className="font-display text-2xl font-medium leading-snug text-ink"
              >
                {INVISIBLE_HAND_NOTE.title}
              </h3>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-prose text-[15px] leading-[1.8] text-ink-secondary sm:text-[16px]">
                {INVISIBLE_HAND_NOTE.text}
                <sup className="ml-1 font-mono text-[11px] text-brick">
                  <a
                    href={`#kaynak-${INVISIBLE_HAND_NOTE.citationRef}`}
                    className="hover:underline"
                  >
                    [{INVISIBLE_HAND_NOTE.citationRef}]
                  </a>
                </sup>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
