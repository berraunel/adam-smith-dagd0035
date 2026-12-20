import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Check, Copy, Menu, Moon, Sun, X } from 'lucide-react';
import { ASSETS, NAV_ITEMS, buildPlainTextExport } from '../data/adamSmithContent';

interface HeaderProps {
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string, headerOffset: number) => void;
  onCopied: () => void;
}

export function Header({
  activeSection,
  isDark,
  onToggleTheme,
  onNavigate,
  onCopied,
}: HeaderProps) {
  const topBarRef = useRef<HTMLDivElement>(null);
  const monogramImgRef = useRef<HTMLImageElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [monogramError, setMonogramError] = useState(false);

  useEffect(() => {
    const img = monogramImgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setMonogramError(true);
    }
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyAll = async () => {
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
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2400);
  };

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    const barHeight = (topBarRef.current?.offsetHeight ?? 64) + 2;
    setMobileMenuOpen(false);
    onNavigate(sectionId, barHeight);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline bg-paper/95 backdrop-blur-sm dark:bg-surface/95">
      <div
        ref={topBarRef}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3.5 sm:gap-4 sm:px-6 lg:gap-8 lg:px-10"
      >
        {/* Zone 1: Single-line Brand mark with AS monogram */}
        <a
          href="#ana-sayfa"
          onClick={(e) => handleLinkClick(e, 'ana-sayfa')}
          className="flex min-w-0 items-center gap-2 whitespace-nowrap shrink-0 text-ink transition-colors hover:text-accent sm:gap-2.5"
        >
          {monogramError ? (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#b58e4a] bg-[#f5efe6] font-display text-sm font-semibold tracking-tight text-[#1e2a38] sm:h-10 sm:w-10"
            >
              AS
            </span>
          ) : (
            <span className="relative isolate flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#d7ccb9] bg-[#f5efe6] sm:h-10 sm:w-10 dark:border-[#b58e4a]/60">
              <img
                ref={monogramImgRef}
                src={ASSETS.monogram}
                alt="AS monogramı"
                width={1024}
                height={1024}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setMonogramError(true)}
                className="block h-full w-full object-contain object-center scale-[1.82] mix-blend-multiply"
              />
            </span>
          )}
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Adam Smith
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links (shown at lg+ so 768px tablet never crowds) */}
        <nav
          aria-label="Ana gezinme"
          className="hidden lg:flex items-center gap-6 text-[13px] text-ink-secondary"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-accent'
                    : 'hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary copy action + mobile menu button */}
        <div className="flex items-center gap-1.5 shrink-0 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Açık temaya geç' : 'Koyu temaya geç'}
            title={isDark ? 'Açık tema' : 'Koyu tema'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface-elevated text-ink transition-colors hover:border-hairline-strong hover:text-accent sm:h-[38px] sm:w-[38px] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyAll}
            aria-label={copied ? 'Kopyalandı' : 'Metni Kopyala'}
            title={copied ? 'Kopyalandı' : 'Metni Kopyala'}
            className="inline-flex h-9 min-w-[36px] items-center justify-center gap-2 border border-accent bg-accent px-2.5 py-1.5 text-xs font-medium tracking-wide text-accent-contrast whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-accent-hover sm:h-[38px] sm:px-4 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Kopyalandı</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Metni Kopyala</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline text-ink sm:h-[38px] sm:w-[38px] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobil gezinme"
          className="border-t border-hairline bg-paper px-5 py-4 dark:bg-surface lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-hairline/70">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`block py-3 text-sm transition-colors ${
                    activeSection === item.id
                      ? 'font-semibold text-accent'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent"
      >
        <div
          className="h-full bg-brass-rule transition-[transform] duration-150 ease-out origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
    </header>
  );
}
