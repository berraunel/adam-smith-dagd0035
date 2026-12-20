export interface WorkItem {
  id: string;
  index: string;
  category: 'ahlak' | 'iktisat' | 'miras';
  categoryLabel: string;
  title: string;
  originalTitle?: string;
  yearLabel: string;
  sentences: [string, string, string];
  citationRef: string;
}

export interface TimelineEntry {
  year: string;
  event: string;
  location: string;
  detail: string;
  citationRef: string;
}

export interface BibliographyEntry {
  id: number;
  authors: string;
  year: string;
  title: string;
  publication: string;
  note: string;
  url?: string;
  urlLabel?: string;
  type: 'Birincil Eser' | 'Ansiklopedi' | 'Akademik Makale';
}

export interface BiographicalFact {
  label: string;
  value: string;
}

export const ASSETS = {
  portrait: '/src/assets/images/adam_smith_watercolor_avatar_1797764866846.jpg',
  heroBanner: '/src/assets/images/adam_smith_hero_banner_1797765073410.jpg',
  monogram: '/src/assets/images/as_monogram_mark_1797765201370.jpg',
  worksIllustration: '/src/assets/images/smith_works_trade_harbor_1797765415231.jpg',
  studyDesk: '/src/assets/images/enlightenment_study_desk_1797763792126.jpg',
  leatherVolumes: '/src/assets/images/archival_leather_volumes_1797763794170.jpg',
  courtyard: '/src/assets/images/scottish_university_courtyard_1797763791854.jpg',
} as const;

export const NAV_ITEMS = [
  { id: 'ana-sayfa', label: 'Ana Sayfa' },
  { id: 'hakkinda', label: 'Hakkında' },
  { id: 'eserleri', label: 'Eserleri' },
  { id: 'zaman-cizelgesi', label: 'Zaman Çizelgesi' },
  { id: 'kaynakca', label: 'Kaynakça' },
] as const;

export const HERO_DATA = {
  kicker: 'İskoç Aydınlanması · Ahlak Felsefesi ve Siyasal İktisat',
  name: 'Adam Smith',
  lifespan: '1723–1790',
  intro: [
    'İskoç Aydınlanması’nın önde gelen düşünürlerinden Adam Smith, ahlak felsefesi ile siyasal iktisadı sistematik bir çerçevede birleştiren temel eserleriyle modern iktisat biliminin kurucu isimlerinden biri kabul edilir.',
    'Ahlaki Duygular Kuramı ve Ulusların Zenginliği aracılığıyla toplumsal iş birliği, iş bölümü ve piyasa düzeninin işleyişine dair tartışmaları günümüze kadar etkilemiştir.',
  ],
  quickFacts: [
    { label: 'Doğum', value: 'Kirkcaldy, 1723' },
    { label: 'Eğitim', value: 'Glasgow ve Oxford' },
    { label: 'Temel Eserler', value: '1759 ve 1776' },
    { label: 'Vefat', value: 'Edinburgh, 1790' },
  ],
};

export const ABOUT_DATA = {
  title: 'Hakkında',
  subtitle: 'Kirkcaldy’den Glasgow ve Edinburgh’a uzanan akademik ve entelektüel yaşam öyküsü.',
  paragraphs: [
    'Kesin doğum tarihi bilinmemekle birlikte 1723 yılında İskoçya’nın Kirkcaldy kasabasında doğan ve 5 Haziran 1723’te (Eski Takvim) vaftiz edilen Adam Smith, 1737’de Glasgow Üniversitesi’ne kaydolarak ahlak felsefecisi Francis Hutcheson’ın öğrencisi oldu. 1740’ta kazandığı Snell bursuyla Oxford’daki Balliol College’a gitti; buradaki öğretim düzeninden memnun kalmayarak 1746’ya kadar ağırlıklı olarak kendi okumalarıyla klasik ve modern literatür üzerine çalıştı.',
    '1748–1751 yılları arasında Edinburgh’da retorik ve hukuk felsefesi üzerine halka açık dersler veren Smith, 1751’de Glasgow Üniversitesi’nde Mantık Profesörü, 1752’de ise Ahlak Felsefesi Profesörü olarak atandı. David Hume gibi çağdaşlarıyla birlikte İskoç Aydınlanması’nın merkezinde yer alan Smith, akademik kariyerinin ardından Avrupa seyahatine çıktı ve 1778’den ölümüne dek Edinburgh’da İskoçya Gümrük Komiserliği görevini yürüttü.',
  ],
  facts: [
    { label: 'Doğum ve Vaftiz', value: 'Kirkcaldy, Fife, İskoçya (Vaftiz: 5 Haziran 1723, Eski Takvim)' },
    { label: 'Ölüm ve Defin', value: '17 Temmuz 1790, Edinburgh (Canongate Kilise Avlusu)' },
    { label: 'Eğitim', value: 'Glasgow Üniversitesi (1737–1740); Balliol College, Oxford (1740–1746)' },
    { label: 'Akademik Kürsüler', value: 'Mantık Profesörü (1751); Ahlak Felsefesi Profesörü (1752–1764)' },
    { label: 'Kamu Görevi', value: 'İskoçya Gümrük Komiseri, Edinburgh (1778–1790)' },
    { label: 'Dönem', value: 'İskoç Aydınlanması' },
  ] satisfies BiographicalFact[],
};

export const WORKS_DATA: WorkItem[] = [
  {
    id: 'ahlaki-duygular',
    index: '01',
    category: 'ahlak',
    categoryLabel: 'Ahlak Felsefesi',
    title: 'Ahlaki Duygular Kuramı (1759)',
    originalTitle: 'The Theory of Moral Sentiments',
    yearLabel: '1759',
    sentences: [
      'İlk kez 1759’da yayımlanan bu eser, insanların ahlaki yargıları nasıl oluşturduğunu “duygudaşlık” (sympathy) ve “tarafsız gözlemci” (impartial spectator) kavramları üzerinden inceler.',
      'Smith, bireyin yalnızca kendi çıkarını gözeten bir varlık olmadığını; başkalarının duygularını anlama ve onaylanma arzusunun toplumsal düzenin temelini oluşturduğunu savunur.',
      'Eserde “görünmez el” metaforu yalnızca bir kez, varlıklı toprak sahiplerinin tüketim harcamalarının niyet edilmeden toplumun geneline geçim kaynağı sağlamasını betimleyen sınırlı bir örnek olarak yer alır.',
    ],
    citationRef: '4',
  },
  {
    id: 'uluslarin-zenginligi',
    index: '02',
    category: 'iktisat',
    categoryLabel: 'Siyasal İktisat',
    title: 'Ulusların Zenginliği (1776)',
    originalTitle: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
    yearLabel: '1776',
    sentences: [
      'Tam adı Ulusların Zenginliğinin Doğası ve Nedenleri Üzerine Bir İnceleme olan eser, 9 Mart 1776’da Londra’da yayımlanmış ve merkantilist politikaları sistematik biçimde eleştirmiştir.',
      'Smith, bir ülkenin zenginliğinin değerli maden stoklarından değil, yıllık üretken emek ve sermaye birikiminin yarattığı mal ve hizmet miktarından kaynaklandığını ortaya koyar.',
      '“Görünmez el” ifadesi bu başyapıtta da yalnızca bir kez (IV. Kitap, II. Bölüm), tüccarların sermayelerini yurt dışına kıyasla yurt içindeki üretime yönlendirme eğilimini açıklayan sınırlı fakat önemli bir metafor olarak kullanılır.',
    ],
    citationRef: '3',
  },
  {
    id: 'is-bolumu-miras',
    index: '03',
    category: 'miras',
    categoryLabel: 'Kuramsal Miras',
    title: 'İş Bölümü ve Serbest Piyasa Kuramsal Mirası',
    yearLabel: 'Kuramsal Çerçeve',
    sentences: [
      'Smith, ünlü toplu iğne atölyesi örneğiyle üretim sürecinin küçük uzmanlaşmış görevlere bölünmesinin verimliliği olağanüstü ölçüde artırdığını ve bu derinleşmenin piyasanın büyüklüğüyle sınırlı olduğunu gösterir.',
      'Rekabetçi piyasalarda fiyat mekanizmasının ve gönüllü değişimin, merkezi bir yönlendirme olmadan kaynakların koordinasyonunu sağlayabildiğini kuramsallaştırmıştır.',
      'Bununla birlikte devletin rolünü tamamen reddetmemiş; dış savunma, adalet sisteminin yürütülmesi ve özel girişimin tek başına üstlenemeyeceği belirli kamu hizmetleri ile kurumların kamusal sorumluluk olduğunu vurgulamıştır.',
    ],
    citationRef: '1, 3',
  },
];

export const INVISIBLE_HAND_NOTE = {
  title: 'Kavramsal Not: “Görünmez El” Metaforu',
  text: 'Adam Smith’in bilinen metinlerinde “görünmez el” (invisible hand) ifadesi yalnızca üç kez geçer: ölümünden sonra yayımlanan Astronomi Tarihi (1795), Ahlaki Duygular Kuramı (1759, IV. Kısım, I. Bölüm) ve Ulusların Zenginliği (1776, IV. Kitap, II. Bölüm). Bu nedenle kavram, Smith’in tüm düşünce sistemini tek başına özetleyen mutlak bir kural olarak değil, belirli bağlamlarda başvurduğu sınırlı fakat önemli bir metafor olarak değerlendirilmelidir.',
  citationRef: '5',
};

export const TIMELINE_DATA: TimelineEntry[] = [
  {
    year: '1723',
    event: 'İskoçya’nın Kirkcaldy kasabasında doğdu; vaftiz kaydı 5 Haziran 1723 (Eski Takvim) tarihlidir.',
    location: 'Kirkcaldy, Fife',
    detail: 'Kesin doğum tarihi kayıtlarda yer almadığı için biyografi yazarları vaftiz tarihini temel alır. Babası da aynı adı taşıyan bir avukat ve gümrük görevlisiydi.',
    citationRef: '2',
  },
  {
    year: '1737',
    event: 'Glasgow Üniversitesi’ne kaydoldu ve burada ahlak felsefecisi Francis Hutcheson’dan dersler aldı.',
    location: 'Glasgow',
    detail: 'Dört yıl süren bu eğitim döneminde ahlak felsefesi, hukuk ve doğa felsefesiyle tanıştı. 1740’ta Snell bursuyla Oxford’daki Balliol College’a geçti.',
    citationRef: '1, 2',
  },
  {
    year: '1751',
    event: 'Glasgow Üniversitesi’nde Mantık Profesörü olarak atandı.',
    location: 'Glasgow',
    detail: 'Edinburgh’da verdiği halka açık retorik ve hukuk derslerinin ardından üniversiteye dönen Smith, ertesi yıl (1752) Ahlak Felsefesi kürsüsüne geçerek 1764’e dek ders verdi.',
    citationRef: '1, 2',
  },
  {
    year: '1759',
    event: 'İlk büyük eseri Ahlaki Duygular Kuramı (The Theory of Moral Sentiments) yayımlandı.',
    location: 'Londra / Edinburgh',
    detail: 'Yayımlandığı dönemde Avrupa’da geniş yankı uyandıran eser, Smith’in yaşamı boyunca altı kez gözden geçirilerek yeniden basıldı.',
    citationRef: '4',
  },
  {
    year: '1776',
    event: 'Modern iktisadın kurucu metinlerinden Ulusların Zenginliği (The Wealth of Nations) 9 Mart 1776’da yayımlandı.',
    location: 'Londra',
    detail: 'İki cilt halinde basılan inceleme, iş bölümü, değer, ücretler, sermaye birikimi, uluslararası ticaret ve kamu maliyesini sistematik biçimde ele aldı.',
    citationRef: '3',
  },
  {
    year: '1778',
    event: 'Edinburgh’da İskoçya Gümrük Komiserliği görevine atandı.',
    location: 'Edinburgh',
    detail: 'Ömrünün son dönemini Edinburgh’daki Panmure House’ta annesi ve kuzeniyle birlikte geçirdi; bu süreçte 1787’de Glasgow Üniversitesi Rektörü seçildi.',
    citationRef: '2',
  },
  {
    year: '1790',
    event: '17 Temmuz 1790’da Edinburgh’da hayatını kaybetti ve Canongate Kilise Avlusu’na defnedildi.',
    location: 'Edinburgh',
    detail: 'Ölümünden önce vasiyet yürütücüleri Joseph Black ve James Hutton’dan yayımlanmamış el yazmalarının büyük bölümünü yakmalarını istedi.',
    citationRef: '2',
  },
];

export const BIBLIOGRAPHY_DATA: BibliographyEntry[] = [
  {
    id: 1,
    authors: 'Fleischacker, Samuel',
    year: '2013; günc. 2025',
    title: 'Adam Smith’s Moral and Political Philosophy',
    publication: 'The Stanford Encyclopedia of Philosophy, ed. Edward N. Zalta ve Uri Nodelman.',
    note: 'Adam Smith’in yaşam öyküsü, duygudaşlık kuramı, tarafsız gözlemci kavramı ve ahlak felsefesi ile siyasal iktisat arasındaki bağın doğrulanması için.',
    url: 'https://plato.stanford.edu/entries/smith-moral-political/',
    urlLabel: 'plato.stanford.edu',
    type: 'Ansiklopedi',
  },
  {
    id: 2,
    authors: 'Heilbroner, Robert L.',
    year: 'çevrimiçi sürüm',
    title: 'Adam Smith: Scottish Philosopher and Economist',
    publication: 'Encyclopædia Britannica.',
    note: 'Kirkcaldy vaftiz kaydı, Glasgow ve Oxford eğitimi, akademik kariyer, Gümrük Komiserliği ve Edinburgh’daki vefatına ilişkin temel tarihsel kronoloji için.',
    url: 'https://www.britannica.com/biography/Adam-Smith',
    urlLabel: 'britannica.com',
    type: 'Ansiklopedi',
  },
  {
    id: 3,
    authors: 'Smith, Adam',
    year: '1976 [1776]',
    title: 'An Inquiry into the Nature and Causes of the Wealth of Nations',
    publication: 'The Glasgow Edition of the Works and Correspondence of Adam Smith, ed. R. H. Campbell, A. S. Skinner ve W. B. Todd. Oxford: Clarendon Press.',
    note: 'İş bölümü, toplu iğne atölyesi örneği, merkantilizm eleştirisi, devletin görevleri ve IV. Kitap II. Bölüm’deki “görünmez el” pasajının birincil metin kaynağı.',
    type: 'Birincil Eser',
  },
  {
    id: 4,
    authors: 'Smith, Adam',
    year: '1976 [1759]',
    title: 'The Theory of Moral Sentiments',
    publication: 'The Glasgow Edition of the Works and Correspondence of Adam Smith, ed. D. D. Raphael ve A. L. Macfie. Oxford: Clarendon Press.',
    note: 'Duygudaşlık, tarafsız gözlemci ve IV. Kısım I. Bölüm’deki “görünmez el” metaforunun yer aldığı birincil metin kaynağı.',
    type: 'Birincil Eser',
  },
  {
    id: 5,
    authors: 'Kennedy, Gavin',
    year: '2009',
    title: 'Adam Smith and the Invisible Hand: From Metaphor to Myth',
    publication: 'Econ Journal Watch, 6(2), 239–263.',
    note: '“Görünmez el” ifadesinin Smith’in bilinen metinlerinde sınırlı ve bağlama özgü bir metafor olarak geçtiğini inceleyen hakemli akademik makale.',
    url: 'https://econjwatch.org/articles/adam-smith-and-the-invisible-hand-from-metaphor-to-myth',
    urlLabel: 'econjwatch.org',
    type: 'Akademik Makale',
  },
];

export function buildPlainTextExport(): string {
  const sections: string[] = [
    '1. ANA SAYFA',
    `${HERO_DATA.name} (${HERO_DATA.lifespan})`,
    `${HERO_DATA.intro.join(' ')}`,
    '',
    '2. HAKKINDA',
    ...ABOUT_DATA.paragraphs,
    '',
    '3. ESERLERİ VE BAŞARILARI',
    ...WORKS_DATA.map((w) => `- ${w.title}\n  ${w.sentences.join(' ')}`),
    '',
    `Kavramsal Not — “Görünmez El”: ${INVISIBLE_HAND_NOTE.text}`,
    '',
    '4. ZAMAN ÇİZELGESİ',
    ...TIMELINE_DATA.map((item) => `- ${item.year} – ${item.event}`),
    '',
    '5. KAYNAKÇA',
    ...BIBLIOGRAPHY_DATA.map(
      (b) =>
        `${b.id}. ${b.authors} (${b.year}). "${b.title}". ${b.publication}${b.url ? ` ${b.url}` : ''}`
    ),
  ];

  return sections.join('\n');
}
