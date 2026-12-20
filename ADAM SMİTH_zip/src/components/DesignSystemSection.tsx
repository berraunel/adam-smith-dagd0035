import { useState } from 'react';
import { Check, Copy, Monitor, Smartphone } from 'lucide-react';

interface ColorTokenRow {
  role: string;
  name: string;
  lightHex: string;
  darkHex: string;
  contrastNote: string;
  usage: string;
}

const COLOR_TOKENS: ColorTokenRow[] = [
  {
    role: 'Ana Zemin (%60)',
    name: 'Parşömen Kremi / Mürekkep Gecesi',
    lightHex: '#F5EFE6',
    darkHex: '#141C26',
    contrastNote: 'AA+ / AAA temel zemin',
    usage: 'Sayfa arka planı, açık temada geniş okuma alanı; koyu temada görsel paspartusu',
  },
  {
    role: 'Yapısal Yüzey (%30)',
    name: 'Açık Taş / Mürekkep Laciverti',
    lightHex: '#ECE4D7',
    darkHex: '#1E2A38',
    contrastNote: '13.0:1 (krem metinle)',
    usage: 'Özet künye, alt yüzey şeritleri, koyu temada ana blok yüzeyleri',
  },
  {
    role: 'Birincil Metin',
    name: 'Mürekkep Laciverti / Parşömen Kremi',
    lightHex: '#1E2A38',
    darkHex: '#F5EFE6',
    contrastNote: '13.0:1 – 14.9:1 (AAA)',
    usage: 'Başlıklar, ana paragraflar ve yüksek öncelikli navigasyon öğeleri',
  },
  {
    role: 'Birincil Vurgu (%10)',
    name: 'Bordo Kiremit',
    lightHex: '#8C3B2B',
    darkHex: '#D17460',
    contrastNote: '6.1:1 / 5.1:1 (AA+)',
    usage: 'Ana eylem düğmeleri, aktif sekme/bölüm vurgusu, dipnot numaraları ve baş harf',
  },
  {
    role: 'İkincil Vurgu',
    name: 'Eskitme Pirinç',
    lightHex: '#B58E4A',
    darkHex: '#B58E4A',
    contrastNote: '5.6:1 koyu zeminde (AA+)',
    usage: 'İnce ayırıcı çizgiler, tarih vurguları, koyu temada aktif düğme ve çerçeve hatları',
  },
  {
    role: 'Pirinç Metin',
    name: 'Koyu Pirinç / Parlak Pirinç',
    lightHex: '#8A6A30',
    darkHex: '#CFA962',
    contrastNote: '4.5:1 / 7.4:1 (AA/AAA)',
    usage: 'Resim numaraları, zaman çizelgesi yılları ve küçük bölüm indeksleri',
  },
];

const TYPE_SPECIMENS = [
  {
    family: 'Cormorant Garamond',
    role: 'Başlık ve Gösterim (Display Serif)',
    weights: '400 · 500 · 600 · 700 · İtalik',
    scale: 'H1: 54px · H2: 44px · H3: 28px',
    sampleClass: 'font-display text-3xl sm:text-4xl font-medium tracking-tight text-ink',
    sampleText: 'Ahlaki Duygular Kuramı ve Ulusların Zenginliği',
    note: 'Türkçe diakritik (Ç, Ğ, İ, Ö, Ş, Ü) destekli yüksek kontrastlı Aydınlanma dönemi serif ailesi.',
  },
  {
    family: 'Source Serif 4',
    role: 'Gövde Metni ve Uzun Okuma',
    weights: '400 · 600 · İtalik',
    scale: '16–17px · Satır aralığı 1.75–1.82 · Genişlik 65–75ch',
    sampleClass: 'font-serif text-[16px] leading-[1.75] text-ink-secondary',
    sampleText: 'İş bölümü, uzmanlaşma ve değişim ilişkileri; toplumsal iş birliğini ve üretim verimliliğini belirleyen temel unsurlar arasındadır.',
    note: 'Akademik metinlerde göz yormayan kitap okuma ritmi sunar.',
  },
  {
    family: 'IBM Plex Mono',
    role: 'Tarihler, İndeks ve Teknik Değerler',
    weights: '400 · 500 (tabular-nums)',
    scale: '12–20px · Eşit genişlikli rakamlar',
    sampleClass: 'font-mono text-base text-brass tabular-nums',
    sampleText: '1723 · 1737 · 1751 · 1759 · 1776 · 1778 · 1790',
    note: 'Zaman çizelgesi, dipnotlar ve renk kodu tablolarında dikey hizalamayı korur.',
  },
];

const WIREFRAME_SECTIONS = [
  {
    num: '00',
    name: 'Üst Menü (Sabit)',
    desktop: '3 bölge: AS Monogram + Başlık | 5 bağlantı | Tema + Kopyala',
    mobile: 'Monogram + Başlık | Tema + Kopyala + Menü',
    visual: 'AS Monogram (1:1)',
  },
  {
    num: '01',
    name: 'Ana Sayfa (Hero)',
    desktop: '16:9 kapak üzerinde sol üstte portre (1:1), başlık, 2 cümle ve 4 özet veri',
    mobile: 'Portre + başlık + 2 cümle üstte, 16:9 kapak altta, 2×2 özet şerit',
    visual: 'Portre (1:1) + Kapak (16:9)',
  },
  {
    num: '02',
    name: 'Hakkında',
    desktop: '7/5 asimetrik sütun: 2 kısa paragraf + sağda özet künye + alıntı şeridi',
    mobile: 'Tek sütun: 2 paragraf → Özet künye → Birincil eser alıntısı',
    visual: 'Tipografik Alıntı',
  },
  {
    num: '03',
    name: 'Eserler ve Başarılar',
    desktop: 'Kategori sekmeleri + 8/4 görsel satırı + 3 eser (3 cümle) + Görünmez El notu',
    mobile: 'Sekme çubuğu → 4:3 illüstrasyon → Alt alta 3 eser satırı → Kavramsal not',
    visual: 'Eser İllüstrasyonu (4:3)',
  },
  {
    num: '04',
    name: 'Zaman Çizelgesi',
    desktop: '12 sütunlu tablo: Yıl (2) | Olay (7) | Yer + açılır detay (3)',
    mobile: 'Yıl üstte, olay metni altında, dokununca açılan bağlam notu',
    visual: 'Yalnızca Tipografi',
  },
  {
    num: '05',
    name: 'Kaynakça & Altbilgi',
    desktop: 'Kopyala / PDF düğmeleri + 5 akademik kaynak + sade DAGD0035 altbilgi',
    mobile: 'Alt alta kaynak kartları ve tam genişlikli yazdırma/kopyalama düğmeleri',
    visual: 'Yalnızca Tipografi',
  },
];

export function DesignSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isOpen, setIsOpen] = useState(true);

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = hex;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section
      id="tasarim-sistemi"
      aria-labelledby="design-system-heading"
      className="no-print scroll-mt-24 border-t border-hairline bg-paper"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-wide text-brass tabular-nums">
              DAGD0035 · Arayüz ve Tasarım Sistemi
            </p>
            <h2
              id="design-system-heading"
              className="mt-3 font-display text-4xl font-medium tracking-tight text-ink sm:text-[2.5rem]"
            >
              Renk, Tipografi ve Sayfa Taslağı
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Sulu boya ve mürekkep illüstrasyonlarıyla uyumlu açık ve koyu tema
              tokenları, Google Fonts hiyerarşisi ve beş ana bölümün duyarlı yerleşim
              şeması.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="inline-flex min-h-[38px] self-start items-center border border-hairline-strong bg-surface-elevated px-4 py-1.5 text-xs font-medium text-ink whitespace-nowrap transition-colors hover:border-accent hover:text-accent md:self-auto cursor-pointer"
          >
            {isOpen ? 'Taslak Rehberini Gizle' : 'Taslak Rehberini Göster'}
          </button>
        </div>

        {isOpen && (
          <div className="mt-12 space-y-16">
            {/* 1. Color Palette Table */}
            <div>
              <h3 className="font-display text-2xl font-medium text-ink">
                01. Renk Tablosu ve Tema Karşılıkları
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                Açık ve koyu temada WCAG AA/AAA okunabilirliğini koruyan dört ana renk
                (#F5EFE6, #1E2A38, #8C3B2B, #B58E4A) ve yardımcı yüzey karşılıkları.
              </p>

              <div className="mt-6 max-w-full min-w-0 overflow-x-auto border border-hairline">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead className="border-b border-hairline bg-surface">
                    <tr>
                      <th className="px-4 py-3 font-mono text-xs font-medium text-ink-secondary">
                        Rol
                      </th>
                      <th className="px-4 py-3 font-mono text-xs font-medium text-ink-secondary">
                        Açık Tema
                      </th>
                      <th className="px-4 py-3 font-mono text-xs font-medium text-ink-secondary">
                        Koyu Tema
                      </th>
                      <th className="px-4 py-3 font-mono text-xs font-medium text-ink-secondary">
                        Kontrast
                      </th>
                      <th className="px-4 py-3 font-mono text-xs font-medium text-ink-secondary">
                        Kullanım Alanı
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-surface-elevated">
                    {COLOR_TOKENS.map((row) => (
                      <tr key={row.role}>
                        <td className="px-4 py-3.5 align-top">
                          <div className="font-medium text-ink">{row.role}</div>
                          <div className="mt-0.5 text-xs text-ink-muted">{row.name}</div>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <button
                            type="button"
                            onClick={() => handleCopyHex(row.lightHex)}
                            title="HEX kodunu kopyala"
                            className="inline-flex items-center gap-2 font-mono text-xs text-ink transition-colors hover:text-accent cursor-pointer tabular-nums"
                          >
                            <span
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 border border-ink/20"
                              style={{ backgroundColor: row.lightHex }}
                            />
                            <span>{row.lightHex}</span>
                            {copiedHex === row.lightHex ? (
                              <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-50" aria-hidden="true" />
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <button
                            type="button"
                            onClick={() => handleCopyHex(row.darkHex)}
                            title="HEX kodunu kopyala"
                            className="inline-flex items-center gap-2 font-mono text-xs text-ink transition-colors hover:text-accent cursor-pointer tabular-nums"
                          >
                            <span
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 border border-ink/20"
                              style={{ backgroundColor: row.darkHex }}
                            />
                            <span>{row.darkHex}</span>
                            {copiedHex === row.darkHex ? (
                              <Check className="h-3 w-3 text-accent" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3 w-3 opacity-50" aria-hidden="true" />
                            )}
                          </button>
                        </td>
                        <td className="px-4 py-3.5 align-top font-mono text-xs text-ink-secondary tabular-nums">
                          {row.contrastNote}
                        </td>
                        <td className="px-4 py-3.5 align-top text-xs leading-relaxed text-ink-secondary">
                          {row.usage}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. Typography Specimens */}
            <div>
              <h3 className="font-display text-2xl font-medium text-ink">
                02. Google Fonts Yazı Tipleri
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                2+1 yazı tipi kuralına göre seçilen, Türkçe karakter desteği tam üç font ailesi.
              </p>

              <div className="mt-6 divide-y divide-hairline border-t border-b border-hairline">
                {TYPE_SPECIMENS.map((spec) => (
                  <div
                    key={spec.family}
                    className="grid gap-6 py-7 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-4">
                      <p className="font-mono text-xs text-brass">{spec.role}</p>
                      <h4 className="mt-1.5 font-display text-2xl font-semibold text-ink">
                        {spec.family}
                      </h4>
                      <p className="mt-1 text-xs text-ink-muted tabular-nums">
                        {spec.weights}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted tabular-nums">
                        {spec.scale}
                      </p>
                    </div>
                    <div className="lg:col-span-8">
                      <p className={spec.sampleClass}>{spec.sampleText}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                        {spec.note}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Interactive Wireframe / Layout Blueprint */}
            <div>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    03. Görsel Yerleşim Taslağı (Mockup)
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    Beş zorunlu bölümün masaüstü ve mobil kırılımlardaki yerleşim akışı.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Yerleşim görünüm seçici"
                  className="inline-flex items-center gap-1 border border-hairline bg-surface p-1 self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'desktop'}
                    onClick={() => setPreviewMode('desktop')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      previewMode === 'desktop'
                        ? 'bg-accent text-accent-contrast'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Masaüstü (1440px)</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'mobile'}
                    onClick={() => setPreviewMode('mobile')}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      previewMode === 'mobile'
                        ? 'bg-accent text-accent-contrast'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mobil (390px)</span>
                  </button>
                </div>
              </div>

              <div
                className={`mt-6 border border-hairline bg-surface/60 p-5 sm:p-7 ${
                  previewMode === 'mobile' ? 'mx-auto max-w-md' : 'w-full'
                }`}
              >
                <div className="mb-4 flex items-center justify-between border-b border-hairline pb-3 text-xs text-ink-muted font-mono tabular-nums">
                  <span>
                    {previewMode === 'desktop'
                      ? 'Masaüstü Izgara · 12 Sütun · Maks. 1152px'
                      : 'Mobil Izgara · Tek Sütun · Akışkan Genişlik'}
                  </span>
                  <span>
                    {previewMode === 'desktop' ? '1440px' : '390px'}
                  </span>
                </div>

                <div className="space-y-3">
                  {WIREFRAME_SECTIONS.map((sec) => (
                    <div
                      key={sec.num}
                      className={`grid gap-3 border border-hairline bg-surface-elevated px-4 py-3.5 ${
                        previewMode === 'desktop'
                          ? 'sm:grid-cols-12 sm:items-center'
                          : 'grid-cols-1'
                      }`}
                    >
                      <div className={previewMode === 'desktop' ? 'sm:col-span-3' : ''}>
                        <span className="font-mono text-[11px] text-brass tabular-nums">
                          {sec.num} ·{' '}
                        </span>
                        <span className="font-display text-lg font-medium text-ink">
                          {sec.name}
                        </span>
                      </div>
                      <div
                        className={`text-xs leading-relaxed text-ink-secondary ${
                          previewMode === 'desktop' ? 'sm:col-span-6' : ''
                        }`}
                      >
                        {previewMode === 'desktop' ? sec.desktop : sec.mobile}
                      </div>
                      <div
                        className={`font-mono text-[11px] text-ink-muted ${
                          previewMode === 'desktop' ? 'sm:col-span-3 sm:text-right' : ''
                        }`}
                      >
                        {sec.visual}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
