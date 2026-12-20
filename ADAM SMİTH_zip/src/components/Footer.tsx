import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS } from '../data/adamSmithContent';

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="font-display text-xl font-medium text-ink">
            Adam Smith (1723–1790)
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">
            DAGD0035 final ödevi için hazırlanmıştır; kişisel veri içermez.
            Sulu boya ve mürekkep görselleri dönem üslubunda temsili olarak oluşturulmuştur.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-ink-secondary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#tasarim-sistemi"
            className="whitespace-nowrap transition-colors hover:text-accent"
          >
            Tasarım Sistemi
          </a>
          <a
            href="#ana-sayfa"
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <span>Başa Dön</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
