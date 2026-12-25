export type AccentId = 'violet' | 'cyan' | 'emerald' | 'amber';

export interface AccentOption {
  id: AccentId;
  label: string;
  swatch: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Produkt & UI' | 'Web & Motion' | 'Open Source';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  mockupType: 'lumina' | 'pulse' | 'atelier' | 'xajf';
  liveUrl?: string;
  repoUrl?: string;
}

// UPRAV: Osobní údaje, kontaktní e-mail a odkazy
export const PROFILE = {
  name: 'Rostislav Hrubý',
  monogram: 'RH',
  role: 'Design Engineer & Digital Product Creator',
  location: 'Praha, Česká republika',
  coordinates: '50.0755° N, 14.4378° E',
  availability: 'Dostupný pro vybrané projekty',
  email: 'rostislav.hruby@email.cz',
  githubUrl: 'https://github.com/xiffy1',
  repoUrl: 'https://github.com/xiffy1/xajf',
  headlineLead: 'Tvořím digitální produkty s důrazem na',
  headlineItalic: 'výjimečný vzhled',
  headlineTail: 'a moderní inženýrství.',
  bio: 'Spojuji precizní vizuální design, plynulý motion a nejmodernější webový stack do rozhraní, která si lidé zapamatují na první pohled i první kliknutí.',
};

export const ACCENTS: AccentOption[] = [
  { id: 'violet', label: 'Violet Nebula', swatch: 'linear-gradient(135deg, #6366f1, #a855f7)' },
  { id: 'cyan', label: 'Ocean Cyan', swatch: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
  { id: 'emerald', label: 'Emerald Cyber', swatch: 'linear-gradient(135deg, #10b981, #14b8a6)' },
  { id: 'amber', label: 'Amber Gold', swatch: 'linear-gradient(135deg, #f59e0b, #f97316)' },
];

export const HERO_METRICS = [
  { value: '120 FPS', label: 'Plynulý motion & spring fyzika' },
  { value: 'React 19', label: 'TypeScript + Tailwind v4 stack' },
  { value: 'Pixel-first', label: 'Vizuální detail & typografie' },
];

export const TECH_MARQUEE = [
  'React 19',
  'TypeScript 5',
  'Tailwind CSS v4',
  'Motion / Framer',
  'Vite 6',
  'Design Systems',
  'Micro-Interactions',
  'Figma to Code',
  'Web Performance',
  'GitHub Actions',
];

// UPRAV: Vybrané projekty — přepiš názvy, popisy, metriky a odkazy podle vlastních referencí
export const PROJECTS: ProjectItem[] = [
  {
    id: 'lumina-ui',
    index: '01',
    title: 'Lumina Design System',
    subtitle: 'Architektura komponent & vizuálních tokenů nové generace',
    category: 'Produkt & UI',
    year: '2026',
    summary:
      'Kompletní systém skleněných komponent, barevných tokenů a adaptivních motivů navržený pro rychlé produktové týmy.',
    challenge:
      'Produktové rozhraní rostlo napříč několika týmy bez jednotného vizuálního jazyka, což zpomalovalo vývoj i konzistenci UI.',
    solution:
      'Navrhl jsem systém sémantických tokenů v Tailwind CSS v4, sadu 40+ přístupných React komponent a interaktivní katalog stavů.',
    metrics: [
      { label: 'Komponenty', value: '42+' },
      { label: 'Úspora vývoje', value: '3×' },
      { label: 'Kontrast', value: 'WCAG AAA' },
    ],
    tags: ['React 19', 'Tailwind v4', 'Design Tokens', 'Figma'],
    mockupType: 'lumina',
  },
  {
    id: 'pulse-studio',
    index: '02',
    title: 'Pulse Analytics Studio',
    subtitle: 'Real-time datové rozhraní s okamžitou odezvou a příkazovou paletou',
    category: 'Produkt & UI',
    year: '2025',
    summary:
      'Tmavý analytický workspace pro sledování produktových metrik, konverzí a výkonnosti v reálném čase bez vizuálního chaosu.',
    challenge:
      'Složité datové přehledy působily zahlceně a pomalu, uživatelé ztráceli orientaci při přepínání mezi reporty.',
    solution:
      'Vytvořil jsem klidnou hierarchii karet se specular okraji, plynulé SVG grafy a klávesovou navigaci inspirovanou Linear a Raycast.',
    metrics: [
      { label: 'Odezva UI', value: '< 16 ms' },
      { label: 'Spokojenost UX', value: '98 %' },
      { label: 'Zrychlení práce', value: '2.4×' },
    ],
    tags: ['TypeScript', 'Motion', 'SVG Charts', 'UX Architecture'],
    mockupType: 'pulse',
  },
  {
    id: 'atelier-editorial',
    index: '03',
    title: 'Atelier Editorial Web',
    subtitle: 'Prémiová brand prezentace s redakční typografií a scroll choreografií',
    category: 'Web & Motion',
    year: '2025',
    summary:
      'Vizuálně výrazná digitální prezentace propojující moderní bezpatkovou typografii, kurzívní serif a jemné hloubkové přechody.',
    challenge:
      'Značka potřebovala web, který okamžitě působí prémiově a odliší se od generických šablon, aniž by obětoval rychlost.',
    solution:
      'Postavil jsem editorial layout na míru s vrstveným osvětlením, interaktivní galerií a plynulými pružinovými animacemi.',
    metrics: [
      { label: 'Konverze poptávek', value: '+64 %' },
      { label: 'Doba na webu', value: '3m 40s' },
      { label: 'Lighthouse', value: '99+' },
    ],
    tags: ['Editorial UI', 'Typography', 'Spring Motion', 'Vite'],
    mockupType: 'atelier',
  },
  {
    id: 'xajf-engine',
    index: '04',
    title: 'Portfolio Engine (xajf)',
    subtitle: 'Otevřený zdrojový kód tohoto portfolia s CI/CD na GitHub Pages',
    category: 'Open Source',
    year: '2026',
    summary:
      'Moderní osobní web postavený na React 19, TypeScriptu, Tailwind CSS v4 a Motion s automatickým buildem přes GitHub Actions.',
    challenge:
      'Spojit špičkový vizuální vzhled (kurzorové spotlighty, přepínatelné akcenty, interaktivní mockupy) s maximální jednoduchostí úprav.',
    solution:
      'Veškerý obsah je oddělen do typovaného souboru portfolio.ts — každá změna na GitHubu automaticky spustí build a nasazení.',
    metrics: [
      { label: 'Stack', value: 'React 19' },
      { label: 'Nasazení', value: 'CI/CD' },
      { label: 'Licence', value: 'Open' },
    ],
    tags: ['React 19', 'Vite 6', 'Tailwind v4', 'GitHub Actions'],
    mockupType: 'xajf',
    liveUrl: 'https://xiffy1.github.io/xajf/',
    repoUrl: 'https://github.com/xiffy1/xajf',
  },
];

// UPRAV: Proces tvorby
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Vize & UX strategie',
    desc: 'Rozklad cílů, struktura obsahu a návrh uživatelského průchodu tak, aby byl produkt srozumitelný během vteřiny.',
  },
  {
    step: '02',
    title: 'Vizuální systém',
    desc: 'Typografie, světelné vrstvy, barevná hierarchie a komponenty s jasným charakterem místo šedého průměru.',
  },
  {
    step: '03',
    title: 'Moderní kód',
    desc: 'Čistý TypeScript, React 19 a Tailwind CSS v4 s důrazem na udržitelnost, přístupnost a okamžitou odezvu.',
  },
  {
    step: '04',
    title: 'Motion & dotažení',
    desc: 'Pružinové mikro-interakce, otestování na reálných zařízeních a automatizované nasazení do produkce.',
  },
];

// UPRAV: Pracovní zkušenosti
export const EXPERIENCE = [
  {
    period: '2024 — Současnost',
    role: 'Independent Design Engineer',
    company: 'Vlastní studio & produktové spolupráce',
    desc: 'Navrhuji a programuji prémiové webové aplikace, design systémy a prezentační weby pro technologické týmy i jednotlivce.',
  },
  {
    period: '2022 — 2024',
    role: 'Frontend & UI/UX Developer',
    company: 'Digitální produkty & SaaS platformy',
    desc: 'Tvorba komplexních klientských rozhraní, sjednocování vizuálních knihoven a ladění interakcí i rychlosti.',
  },
  {
    period: '2020 — 2022',
    role: 'Web Developer & Visual Designer',
    company: 'Zakázkový vývoj & prototypování',
    desc: 'Stavba moderních webů od prvního návrhu až po produkční provoz se zaměřením na čistou estetiku a detail.',
  },
];
