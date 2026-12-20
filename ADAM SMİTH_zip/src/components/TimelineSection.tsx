import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TIMELINE_DATA } from '../data/adamSmithContent';

export function TimelineSection() {
  const [expandedYear, setExpandedYear] = useState<string | null>(null);

  const toggleYear = (year: string) => {
    setExpandedYear((prev) => (prev === year ? null : year));
  };

  return (
    <section
      id="zaman-cizelgesi"
      aria-labelledby="timeline-heading"
      className="scroll-mt-24 border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-wide text-brass tabular-nums">
              03 · 1723–1790 Kronolojisi
            </p>
            <h2
              id="timeline-heading"
              className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem]"
            >
              Zaman Çizelgesi
            </h2>
          </div>
          <p className="text-sm text-ink-muted">
            Ek tarihsel bağlam için satırlara tıklayabilirsiniz.
          </p>
        </div>

        <ol className="divide-y divide-hairline border-b border-hairline">
          {TIMELINE_DATA.map((item) => {
            const isExpanded = expandedYear === item.year;
            const panelId = `timeline-detail-${item.year}`;

            return (
              <li key={item.year} className="group">
                <button
                  type="button"
                  onClick={() => toggleYear(item.year)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors duration-150 hover:bg-surface/55 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-3 cursor-pointer"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-2">
                    <span className="font-mono text-xl font-medium tracking-tight text-brass tabular-nums">
                      {item.year}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ink-muted sm:hidden"
                    >
                      –
                    </span>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="text-[16px] leading-[1.65] text-ink">
                      <span className="sr-only">{item.year} – </span>
                      {item.event}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                    <span className="text-xs text-ink-muted">
                      {item.location}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div
                    id={panelId}
                    className="grid grid-cols-1 gap-3 bg-surface/55 px-4 pb-6 pt-1 sm:grid-cols-12 sm:gap-6 sm:px-3"
                  >
                    <div className="hidden sm:col-span-2 sm:block" />
                    <div className="sm:col-span-10">
                      <p className="max-w-prose text-sm leading-[1.75] text-ink-secondary">
                        {item.detail}
                        <sup className="ml-1 font-mono text-[11px] text-brick">
                          <a
                            href={`#kaynak-${item.citationRef.split(',')[0].trim()}`}
                            className="hover:underline"
                          >
                            [{item.citationRef}]
                          </a>
                        </sup>
                      </p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
