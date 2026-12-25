export type AccentId = 'cyan' | 'emerald' | 'violet' | 'amber';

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
  category: 'Síťová architektura' | 'Kyberbezpečnost' | 'Automatizace & SecOps';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  mockupType: 'ztna' | 'siem' | 'audit' | 'netdevops';
  liveUrl?: string;
  repoUrl?: string;
}

// UPRAV: Osobní údaje, kontaktní e-mail a odkazy
export const PROFILE = {
  name: 'Rostislav Hrubý',
  monogram: 'RH',
  role: 'Network & Cybersecurity Engineer',
  location: 'Praha, Česká republika',
  coordinates: '50.0755° N, 14.4378° E',
  availability: 'Dostupný pro projekty a konzultace',
  email: 'rostislavhruby05@gmail.com',
  githubUrl: 'https://github.com/xiffy1',
  repoUrl: 'https://github.com/xiffy1/xajf',
  headlineLead: 'Navrhuji odolné sítě s důrazem na',
  headlineItalic: 'neprůstřelnou bezpečnost',
  headlineTail: 'a stabilní provoz.',
  bio: 'Specializuji se na návrh podnikových a cloudových sítí, Zero Trust architekturu, segmentaci provozu a aktivní obranu infrastruktury. Stavím sítě, které jsou rychlé, přehledné a odolné vůči moderním hrozbám.',
};

export const ACCENTS: AccentOption[] = [
  { id: 'cyan', label: 'Cyber Cyan', swatch: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
  { id: 'emerald', label: 'Emerald SOC', swatch: 'linear-gradient(135deg, #10b981, #14b8a6)' },
  { id: 'violet', label: 'Violet Nebula', swatch: 'linear-gradient(135deg, #6366f1, #a855f7)' },
  { id: 'amber', label: 'Amber Threat', swatch: 'linear-gradient(135deg, #f59e0b, #f97316)' },
];

export const HERO_METRICS = [
  { value: '99.99 %', label: 'Vysoká dostupnost & HA redundance' },
  { value: 'Zero Trust', label: 'Mikrosegmentace & šifrované tunely' },
  { value: '< 1 ms', label: 'L3–L7 filtrace & detekce anomálií' },
];

export const TECH_MARQUEE = [
  'BGP & OSPF',
  'Zero Trust (ZTNA)',
  'WireGuard & IPsec',
  'Next-Gen Firewalls',
  'VLAN & VXLAN',
  'SIEM & Suricata IDS',
  'Linux Hardening',
  'PKI & TLS 1.3',
  'DDoS Mitigation',
  'Penetration Testing',
  'Ansible NetDevOps',
  'Wireshark & Nmap',
];

// UPRAV: Vybrané síťové a bezpečnostní projekty — přepiš podle vlastních referencí
export const PROJECTS: ProjectItem[] = [
  {
    id: 'zero-trust-network',
    index: '01',
    title: 'Zero Trust Enterprise Network',
    subtitle: 'Vícevrstvá podniková síť, VLAN/VXLAN segmentace a WireGuard mesh',
    category: 'Síťová architektura',
    year: '2026',
    summary:
      'Návrh a nasazení odolné podnikové topologie s izolací provozu do bezpečnostních zón, HA clusterem NGFW firewallů a šifrovaným propojením lokalit.',
    challenge:
      'Plochá síť bez jasné segmentace umožňovala laterální pohyb mezi uživatelskými stanicemi, servery a management rozhraními.',
    solution:
      'Rozdělil jsem infrastrukturu do 24+ izolovaných VLAN zón, nasadil redundantní NGFW perimetr (Active-Passive) a vynutil WireGuard + mTLS pro vzdálený přístup.',
    metrics: [
      { label: 'Zóny & VLAN', value: '24+' },
      { label: 'Dostupnost', value: '99.99 %' },
      { label: 'Latence VPN', value: '< 4 ms' },
    ],
    tags: ['Zero Trust', 'BGP / OSPF', 'WireGuard', 'HA Firewall'],
    mockupType: 'ztna',
  },
  {
    id: 'aegis-soc-siem',
    index: '02',
    title: 'Aegis SOC & SIEM Detekce hrozeb',
    subtitle: 'Centrální dohled bezpečnosti, Suricata IDS/IPS a automatizovaná reakce',
    category: 'Kyberbezpečnost',
    year: '2025',
    summary:
      'Vybudování dohledové SIEM pipeline pro korelaci síťových a systémových logů v reálném čase, analýzu DNS/TLS provozu a okamžité blokování anomálií.',
    challenge:
      'Bezpečnostní události z firewallů, switchů a Linux serverů byly roztříštěné bez centrální korelace a hrozby se odhalovaly až zpětně.',
    solution:
      'Integroval jsem centralizovaný sběr telemetrie, IDS/IPS sondy Suricata a automatizované SOAR playbooky pro okamžitou karanténu útočících IP na okraji sítě.',
    metrics: [
      { label: 'MTTD detekce', value: '< 15 s' },
      { label: 'Propustnost', value: '50k EPS' },
      { label: 'Falešné alarmy', value: '-78 %' },
    ],
    tags: ['SIEM / SOC', 'Suricata IDS', 'Threat Hunting', 'SOAR'],
    mockupType: 'siem',
  },
  {
    id: 'hardening-audit',
    index: '03',
    title: 'Bezpečnostní audit & Hardening',
    subtitle: 'Penetrační testy perimetru, CIS hardening serverů a PKI / TLS 1.3',
    category: 'Kyberbezpečnost',
    year: '2025',
    summary:
      'Hloubkový audit vnějšího i vnitřního perimetru, uzavření kritických zranitelností, nasazení WAF pravidel, interní certifikační autority a ochrany proti DDoS.',
    challenge:
      'Veřejně dostupné služby i interní Linux hosty vykazovaly zastaralé šifrovací sady, nadbytečné otevřené porty a chybějící ochranu na vrstvě L7.',
    solution:
      'Provedl jsem detailní penetrační testování, zavedl CIS Benchmark hardening, přísné nftables politiky, TLS 1.3 s mTLS a vícevrstvou DDoS/WAF mitigaci.',
    metrics: [
      { label: 'Kritické nálezy', value: '0 open' },
      { label: 'CIS Benchmark', value: '98 %' },
      { label: 'TLS / PKI', value: 'A+ (1.3)' },
    ],
    tags: ['PenTesting', 'Linux Hardening', 'WAF & DDoS', 'PKI / mTLS'],
    mockupType: 'audit',
  },
  {
    id: 'netsec-automation',
    index: '04',
    title: 'NetSec Automation & IaC',
    subtitle: 'Verzovaná konfigurace routerů, firewallových politik a monitoringu',
    category: 'Automatizace & SecOps',
    year: '2026',
    summary:
      'Automatizace nasazování síťových a firewallových konfigurací přes Ansible a GitOps, nepřetržitá detekce konfiguračního driftu a okamžitý rollback.',
    challenge:
      'Ruční zásahy přes CLI na desítkách síťových prvků přinášely riziko lidské chyby, nekonzistentních ACL pravidel a zdlouhavé obnovy po incidentu.',
    solution:
      'Převedl jsem pravidla a konfigurace do verzovaných šablon v Gitu s automatickým testováním, nasazováním přes Ansible a dohledem v Prometheus/Grafana.',
    metrics: [
      { label: 'Nasazení změn', value: '-85 % času' },
      { label: 'Auditovatelnost', value: '100 % Git' },
      { label: 'Config Drift', value: '0' },
    ],
    tags: ['Ansible', 'Python', 'NetDevOps', 'GitOps'],
    mockupType: 'netdevops',
    liveUrl: 'https://xiffy1.github.io/xajf/',
    repoUrl: 'https://github.com/xiffy1/xajf',
  },
];

// UPRAV: Metodika práce
export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Audit & Mapování',
    desc: 'Detailní analýza topologie, síťových toků, otevřených služeb, slabých míst perimetru a možných vektorů útoku.',
  },
  {
    step: '02',
    title: 'Zero Trust návrh',
    desc: 'Návrh segmentace (VLAN, DMZ, VPN), redundantních tras a principu nejmenších nutných oprávnění (least privilege).',
  },
  {
    step: '03',
    title: 'Nasazení & Hardening',
    desc: 'Konfigurace routerů, NGFW firewallů, šifrovaných tunelů a bezpečnostního zpevnění serverů bez výpadku provozu.',
  },
  {
    step: '04',
    title: 'SIEM & Aktivní dohled',
    desc: 'Nepřetržitý monitoring telemetrie, IDS/IPS detekce hrozeb, pravidelné testy odolnosti a přesná dokumentace.',
  },
];

// UPRAV: Pracovní zkušenosti
export const EXPERIENCE = [
  {
    period: '2024 — Současnost',
    role: 'Network & Cybersecurity Engineer',
    company: 'Návrh infrastruktury & bezpečnostní konzultace',
    desc: 'Navrhuji odolné podnikové a cloudové sítě, zavádím Zero Trust architekturu, spravuji NGFW firewally a provádím bezpečnostní audity i hardening.',
  },
  {
    period: '2022 — 2024',
    role: 'Network & Security Administrator',
    company: 'Podnikové sítě, perimetr & VPN infrastruktura',
    desc: 'Správa L2/L3 směrování (BGP, OSPF, VLAN), site-to-site IPsec/WireGuard tunelů, centrálního logování a ochrany koncových i serverových segmentů.',
  },
  {
    period: '2020 — 2022',
    role: 'Systems & Network Specialist',
    company: 'Infrastruktura, Linux servery & diagnostika',
    desc: 'Konfigurace aktivních síťových prvků, správa Linux serverů, hloubková diagnostika paketového provozu a příprava zálohovacích / DR scénářů.',
  },
];
