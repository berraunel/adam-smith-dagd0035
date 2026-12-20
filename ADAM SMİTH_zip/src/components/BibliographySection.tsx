import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Printer } from 'lucide-react';
import { BIBLIOGRAPHY_DATA, buildPlainTextExport } from '../data/adamSmithContent';

interface BibliographySectionProps {
  onCopied: () => void;
}

export function BibliographySection({ onCopied }: BibliographySectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyText = async () => {
    const text = buildPlainTextExport();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onCopied();
    window.setTimeout(() => setCopied(false), 2400);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="kaynakca"
      aria-labelledby="bibliography-heading"
      className="scroll-mt-24 bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wide text-brass tabular-nums">
              04 · Doğrulanabilir Referanslar
            </p>
            <h2
              id="bibliography-heading"
              className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem]"
            >
              Kaynakça
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
              Bu sayfada sunulan biyografik ve kavramsal bilgiler, aşağıdaki birincil
              eserler ile güvenilir akademik ve ansiklopedik kaynaklar üzerinden
              doğrulanabilir.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex min-h-[40px] items-center gap-2 border border-hairline-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Ödev Metnini Kopyala</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[40px] items-center gap-2 border border-hairline-strong bg-surface-elevated px-4 py-2 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Yazdır / PDF</span>
            </button>
          </div>
        </div>

        <ol className="divide-y divide-hairline border-b border-hairline">
          {BIBLIOGRAPHY_DATA.map((entry) => (
            <li
              key={entry.id}
              id={`kaynak-${entry.id}`}
              className="grid scroll-mt-24 gap-4 py-7 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex items-baseline gap-3 lg:col-span-2">
                <span className="font-mono text-sm font-medium text-brick tabular-nums">
                  [{entry.id}]
                </span>
                <span className="text-xs text-ink-muted">{entry.type}</span>
              </div>

              <div className="min-w-0 break-words lg:col-span-10">
                <p className="text-[16px] leading-[1.7] text-ink">
                  <span className="font-semibold">{entry.authors}</span> ({entry.year}).{' '}
                  <cite className="italic">{entry.title}</cite>. {entry.publication}
                </p>

                <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-secondary">
                  {entry.note}
                </p>

                {entry.url && (
                  <a
                    href={entry.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover hover:underline"
                  >
                    <span>Kaynağa git ({entry.urlLabel || entry.url})</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
