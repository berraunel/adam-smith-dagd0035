import { useEffect, useRef, useState } from 'react';
import { ArrowDown, BookOpen } from 'lucide-react';
import { ASSETS, HERO_DATA } from '../data/adamSmithContent';

export function HeroSection() {
  const [bannerError, setBannerError] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const bannerRef = useRef<HTMLImageElement>(null);
  const avatarRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (bannerRef.current && bannerRef.current.complete && bannerRef.current.naturalWidth === 0) {
      setBannerError(true);
    }
    if (avatarRef.current && avatarRef.current.complete && avatarRef.current.naturalWidth === 0) {
      setAvatarError(true);
    }
  }, []);

  return (
    <section
      id="ana-sayfa"
      aria-labelledby="hero-heading"
      className="scroll-mt-24 border-b border-hairline bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 pt-8 pb-10 lg:px-10 lg:pt-10 lg:pb-12">
        {/* Hero Cover Composition: overlays safely on xl over warm cream paper; stacks cleanly below xl */}
        <div className="relative overflow-hidden border border-hairline bg-paper dark:border-[#b58e4a]/45 dark:bg-[#f5efe6]">
          {/* Editorial text + watercolor portrait avatar */}
          <div className="relative z-10 bg-paper px-6 pt-8 pb-6 sm:px-9 sm:pt-10 xl:absolute xl:top-0 xl:left-0 xl:max-w-[500px] xl:bg-transparent xl:px-9 xl:pt-8 xl:pb-0">
            <p className="text-xs tracking-wide text-ink-muted xl:text-[#555c65]">
              {HERO_DATA.kicker}
            </p>

            <div className="mt-4 flex items-center gap-5">
              <div className="aspect-square h-24 w-24 shrink-0 overflow-hidden border border-hairline bg-[#f5efe6] sm:h-28 sm:w-28 xl:h-24 xl:w-24 xl:border-[#d7ccb9]">
                {avatarError ? (
                  <div
                    role="img"
                    aria-label="Adam Smith portre illüstrasyonu"
                    className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[#ece4d7] text-[#8c3b2b]"
                  >
                    <BookOpen className="h-5 w-5 stroke-[1.25]" aria-hidden="true" />
                    <span className="font-display text-xs font-semibold text-[#1e2a38]">
                      AS
                    </span>
                  </div>
                ) : (
                  <img
                    ref={avatarRef}
                    src={ASSETS.portrait}
                    alt="Adam Smith sulu boya ve ince koyu mürekkep profil illüstrasyonu"
                    width={1024}
                    height={1024}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="block h-full w-full object-contain object-center"
                  />
                )}
              </div>

              <div className="min-w-0">
                <h1
                  id="hero-heading"
                  className="font-display text-4xl font-medium leading-[1.04] tracking-tight text-ink sm:text-5xl xl:text-[3.25rem] xl:text-[#1e2a38]"
                >
                  {HERO_DATA.name}
                </h1>
                <p className="mt-2 font-mono text-sm tracking-wide text-brick tabular-nums sm:text-base xl:text-[#8c3b2b]">
                  {HERO_DATA.lifespan}
                </p>
              </div>
            </div>

            <div className="mt-5 max-w-[460px] space-y-2 text-[15px] leading-[1.68] text-ink-secondary sm:text-[16px] xl:text-[14.5px] xl:leading-[1.62] xl:text-[#334152]">
              {HERO_DATA.intro.map((sentence, idx) => (
                <p key={idx}>{sentence}</p>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#hakkinda"
                className="inline-flex min-h-[40px] items-center gap-2 border-b border-accent pb-0.5 text-sm font-medium text-accent transition-colors hover:border-ink hover:text-ink whitespace-nowrap xl:border-[#8c3b2b] xl:text-[#8c3b2b] xl:hover:border-[#1e2a38] xl:hover:text-[#1e2a38]"
              >
                <span>Yaşam Öyküsünü Oku</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#eserleri"
                className="inline-flex min-h-[40px] items-center border-b border-transparent pb-0.5 text-sm text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink whitespace-nowrap xl:text-[#334152] xl:hover:border-[#b58e4a] xl:hover:text-[#1e2a38]"
              >
                Eserleri ve Mirası
              </a>
            </div>
          </div>

          {/* 1376x768 Watercolor & Ink Study Desk Hero Banner */}
          <figure className="w-full bg-[#f5efe6] dark:border-t dark:border-[#b58e4a]/35 xl:dark:border-t-0">
            <div className="aspect-[1376/768] w-full overflow-hidden bg-[#f5efe6]">
              {bannerError ? (
                <div
                  role="img"
                  aria-label="18. Yüzyıl Çalışma Masası İllüstrasyonu"
                  className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#ece4d7] px-6 text-center text-[#555c65]"
                >
                  <BookOpen className="h-8 w-8 stroke-[1.25] text-[#8c3b2b]" aria-hidden="true" />
                  <span className="font-display text-xl text-[#1e2a38]">
                    18. Yüzyıl Çalışma Masası İllüstrasyonu
                  </span>
                </div>
              ) : (
                <img
                  ref={bannerRef}
                  src={ASSETS.heroBanner}
                  alt="18. yüzyıl İskoçya'sından esinlenen, pencereden ışık alan sakin çalışma masası ve açık ciltli kitapları betimleyen sıcak krem tonlarında sulu boya ve ince mürekkep kapak illüstrasyonu"
                  width={1376}
                  height={768}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="block h-full w-full object-contain object-center"
                />
              )}
            </div>
          </figure>
        </div>

        <p className="mt-2.5 flex flex-wrap items-baseline gap-x-2 text-xs leading-relaxed text-ink-muted">
          <span className="font-mono text-[11px] tracking-wide text-brass tabular-nums">
            Kapak İllüstrasyonu
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-serif italic">
            18. yüzyıl İskoç çalışma masası ve pencere ışığı; sulu boya ve ince mürekkep tekniğiyle temsili olarak hazırlanmıştır.
          </span>
        </p>

        {/* Full-width quiet archival metadata strip */}
        <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-hairline pt-7 sm:grid-cols-4">
          {HERO_DATA.quickFacts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs text-ink-muted">{fact.label}</dt>
              <dd className="mt-1 font-display text-xl font-medium text-ink tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
