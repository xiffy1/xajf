export type ProfileId = 'sequoia' | 'light' | 'homebrew' | 'oceanic';

export type TabId = 'terminal' | 'topology' | 'projects' | 'sysinfo' | 'contact';

export interface TerminalProfileOption {
  id: ProfileId;
  label: string;
  shortLabel: string;
  swatch: string;
  desc: string;
}

export interface QuickCommand {
  cmd: string;
  label: string;
  category: 'portfolio' | 'netsec' | 'system';
}

export interface SkillDomain {
  id: string;
  title: string;
  level: number;
  protocols: string[];
  summary: string;
  cliCmd: string;
}

export interface TopologyNode {
  id: string;
  name: string;
  shortLabel: string;
  tier: 'perimeter' | 'core' | 'segments';
  cidr: string;
  latency: string;
  throughput: string;
  status: string;
  summary: string;
  rules: string[];
  packetSample: string;
  cliCommand: string;
}

export interface ConfigLine {
  kind: 'comment' | 'key' | 'ok' | 'drop' | 'cmd' | 'plain';
  text: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  cliFilename: string;
  title: string;
  subtitle: string;
  category: 'Síťová architektura' | 'Kyberbezpečnost' | 'Automatizace & SecOps';
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  configTitle: string;
  configLines: ConfigLine[];
  repoUrl?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  desc: string;
}

// UPRAV: Osobní údaje, kontaktní e-mail a odkazy
export const PROFILE = {
  name: 'Rostislav Hrubý',
  username: 'rostislav',
  hostname: 'prg-core-01',
  role: 'Network & Cybersecurity Engineer',
  location: 'Praha, Česká republika',
  coordinates: '50.0755° N, 14.4378° E',
  availability: 'Dostupný pro projekty a konzultace',
  email: 'rostislavhruby05@gmail.com',
  githubHandle: '@xiffy1',
  githubUrl: 'https://github.com/xiffy1',
  repoUrl: 'https://github.com/xiffy1/xajf',
  osVersion: 'NetSecOS 15.4 Sequoia (arm64 · Zero-Trust)',
  shell: 'zsh 5.9 (tmux · netops-kit)',
  uptimeSla: '99.99 % HA · < 1 ms L3–L7',
  headline: 'Navrhuji odolné podnikové a cloudové sítě s neprůstřelnou bezpečností.',
  bio: 'Specializuji se na síťovou architekturu, Zero Trust segmentaci, NGFW perimetr, šifrované WireGuard/IPsec tunely a aktivní obranu infrastruktury. Stavím sítě, které jsou rychlé, auditovatelné a připravené na moderní hrozby.',
};

export const TERMINAL_PROFILES: TerminalProfileOption[] = [
  {
    id: 'sequoia',
    label: 'Sequoia Glass',
    shortLabel: 'Sequoia',
    swatch: 'linear-gradient(135deg, #0ea5e9, #34d399)',
    desc: 'Tmavé sklo macOS Sequoia s azurovými a smaragdovými akcenty',
  },
  {
    id: 'light',
    label: 'Cupertino Frost',
    shortLabel: 'Frost',
    swatch: 'linear-gradient(135deg, #e2e8f0, #38bdf8)',
    desc: 'Světlé mléčné sklo ve stylu macOS Light Mode',
  },
  {
    id: 'homebrew',
    label: 'Homebrew Pro',
    shortLabel: 'Homebrew',
    swatch: 'linear-gradient(135deg, #16a34a, #4ade80)',
    desc: 'Klasický zelený profil Apple Terminal.app v moderním skle',
  },
  {
    id: 'oceanic',
    label: 'Oceanic NOC',
    shortLabel: 'Oceanic',
    swatch: 'linear-gradient(135deg, #1d4ed8, #38bdf8)',
    desc: 'Hluboký námořní NOC režim pro dlouhé směny a telemetrii',
  },
];

export const QUICK_COMMANDS: QuickCommand[] = [
  { cmd: 'help', label: 'help', category: 'system' },
  { cmd: 'whoami', label: 'whoami', category: 'portfolio' },
  { cmd: 'projects', label: 'projects', category: 'portfolio' },
  { cmd: 'skills', label: 'skills', category: 'portfolio' },
  { cmd: 'topology', label: 'topology', category: 'netsec' },
  { cmd: 'ping 1.1.1.1', label: 'ping 1.1.1.1', category: 'netsec' },
  { cmd: 'traceroute', label: 'traceroute', category: 'netsec' },
  { cmd: 'wg show', label: 'wg show', category: 'netsec' },
  { cmd: 'nmap --audit', label: 'nmap --audit', category: 'netsec' },
  { cmd: 'bgp summary', label: 'bgp summary', category: 'netsec' },
  { cmd: 'experience', label: 'experience', category: 'portfolio' },
  { cmd: 'contact', label: 'contact', category: 'portfolio' },
  { cmd: 'clear', label: 'clear', category: 'system' },
];

export const AUTOCOMPLETE_COMMANDS: string[] = [
  'help',
  'whoami',
  'about',
  'projects',
  'ls',
  'cat zero-trust-network',
  'cat aegis-soc-siem',
  'cat hardening-audit',
  'cat netsec-automation',
  'skills',
  'stack',
  'topology',
  'netmap',
  'ping 1.1.1.1',
  'ping prg-core-01',
  'traceroute',
  'wg show',
  'nmap --audit',
  'bgp summary',
  'experience',
  'contact',
  'theme sequoia',
  'theme light',
  'theme homebrew',
  'theme oceanic',
  'open topology',
  'open projects',
  'open sysinfo',
  'open contact',
  'clear',
];

// UPRAV: Síťový a bezpečnostní stack
export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'routing',
    title: 'Routing & Switching (L2/L3)',
    level: 96,
    protocols: ['BGP', 'OSPF', 'VLAN / 802.1Q', 'VXLAN', 'LACP', 'QoS'],
    summary: 'Redundantní topologie s rychlou konvergencí a čistou segmentací.',
    cliCmd: 'bgp summary',
  },
  {
    id: 'perimeter',
    title: 'NGFW & Perimetrová obrana',
    level: 95,
    protocols: ['Fortinet', 'MikroTik', 'HA Cluster', 'L7 WAF', 'DDoS Mitigation'],
    summary: 'Active-Passive clustery, hloubková inspekce paketů a striktní ACL.',
    cliCmd: 'nmap --audit',
  },
  {
    id: 'vpn',
    title: 'Zero Trust, VPN & Kryptografie',
    level: 94,
    protocols: ['WireGuard', 'IPsec IKEv2', 'ZTNA', 'PKI / mTLS', 'TLS 1.3', '802.1X'],
    summary: 'Šifrované site-to-site tunely, klientský Zero Trust a správa certifikátů.',
    cliCmd: 'wg show',
  },
  {
    id: 'soc',
    title: 'SOC, SIEM & Detekce hrozeb',
    level: 90,
    protocols: ['Suricata IDS/IPS', 'Wazuh', 'SIEM Korelace', 'DNS/TLS Analýza', 'SOAR'],
    summary: 'Centrální korelace logů v reálném čase a automatická reakce na anomálie.',
    cliCmd: 'topology',
  },
  {
    id: 'hardening',
    title: 'Linux & Server Hardening',
    level: 93,
    protocols: ['Linux Kernel', 'nftables', 'CIS Benchmark', 'SSH Hardening', 'SELinux'],
    summary: 'Minimalizace útočné plochy operačních systémů a audit konfigurací.',
    cliCmd: 'cat hardening-audit',
  },
  {
    id: 'netdevops',
    title: 'NetDevOps, Audit & Diagnostika',
    level: 91,
    protocols: ['Ansible', 'Python', 'GitOps', 'Wireshark', 'Nmap', 'Prometheus'],
    summary: 'Verzovaná infrastruktura jako kód, nulový drift a hloubková analýza PCAP.',
    cliCmd: 'cat netsec-automation',
  },
];

// UPRAV: Interaktivní síťová topologie (záložka Topologie / Network Utility)
export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: 'wan-bgp',
    name: 'Upstream Transit & NIX.CZ',
    shortLabel: 'BGP AS65010',
    tier: 'perimeter',
    cidr: '185.x.x.0/24 · Dual-Homed',
    latency: '0.64 ms',
    throughput: '10 Gbps Line-Rate',
    status: 'BGP ESTABLISHED',
    summary:
      'Redundantní konektivita přes dva nezávislé tranzitní operátory a český uzel NIX.CZ s automatickým DDoS scrubbingem a RPKI validací.',
    rules: [
      'RPKI ROV: invalid prefixes DROP',
      'BGP Graceful Restart + BFD (150 ms failover)',
      'Anycast volumetric DDoS mitigation active',
    ],
    packetSample: 'BGP4+ UPDATE 185.x.x.0/24 via nix-cz-rs1 [VALID · RPKI OK · 0.64ms]',
    cliCommand: 'bgp summary',
  },
  {
    id: 'ngfw-ha',
    name: 'NGFW Perimetr HA Cluster',
    shortLabel: 'NGFW Active-Passive',
    tier: 'perimeter',
    cidr: '10.0.0.1/29 · VRRP / Sync',
    latency: '0.32 ms',
    throughput: '8.4 Gbps Inspected',
    status: 'HA SYNCED 100%',
    summary:
      'Dvojice Next-Gen firewallů v Active-Passive clusteru s implicitním Deny-All, inspekcí TLS 1.3 a automatickou karanténou skenerů.',
    rules: [
      'Default policy: DENY ALL inbound / strict egress allowlist',
      'TCP/22 SSH blocked on WAN -> WireGuard OOB only',
      'GeoIP + Suricata IPS inline drop on high-severity signatures',
    ],
    packetSample: '[DROP] 185.220.x.x:51422 -> wan0:22 (ET SCAN SSH BruteForce blocked)',
    cliCommand: 'nmap --audit',
  },
  {
    id: 'core-sw',
    name: 'Core L3 VXLAN / VLAN Fabric',
    shortLabel: 'Core L3 Fabric',
    tier: 'core',
    cidr: '10.64.0.0/16 · 24+ VLAN',
    latency: '0.18 ms',
    throughput: '2× 25G LACP Trunk',
    status: 'ZERO DRIFT',
    summary:
      'Páteřní přepínací a směrovací vrstva zajišťující mikrosegmentaci, izolaci broadcast domén, QoS prioritizaci a dynamické OSPF směrování.',
    rules: [
      'Inter-VLAN routing strictly enforced via L3 stateful firewall',
      '802.1X NAC + DHCP Snooping + Dynamic ARP Inspection',
      'Config managed declaratively via Ansible GitOps',
    ],
    packetSample: 'OSPFv2 area 0.0.0.0 FULL/DR core-sw-01 <-> core-sw-02 (RTT 0.18ms)',
    cliCommand: 'traceroute',
  },
  {
    id: 'vlan-servers',
    name: 'VLAN 10 — Core Servers & PKI',
    shortLabel: 'VLAN 10 · Core',
    tier: 'segments',
    cidr: '10.64.10.0/24 · DMZ / App',
    latency: '0.24 ms',
    throughput: '2.6 Gbps TLS 1.3',
    status: 'CIS 98 / 100',
    summary:
      'Izolovaný serverový segment s vynuceným mTLS, interní certifikační autoritou (PKI), CIS Benchmark hardeningem a lokálním nftables firewallem.',
    rules: [
      'mTLS client certificate mandatory for internal APIs',
      'nftables host firewall + zero unpatched critical CVEs',
      'TLS 1.3 only (ECDHE + ChaCha20/AES-256-GCM)',
    ],
    packetSample: '[PASS] TLS 1.3 mTLS handshake app-01 <-> pki-ca (CN=svc-core, 0.24ms)',
    cliCommand: 'cat hardening-audit',
  },
  {
    id: 'vlan-ztna',
    name: 'VLAN 20 — Zero Trust & WireGuard',
    shortLabel: 'VLAN 20 · ZTNA',
    tier: 'segments',
    cidr: '10.66.0.0/24 · wg0 Mesh',
    latency: '3.10 ms',
    throughput: '1.4 Gbps Encrypted',
    status: 'WG0 ACTIVE',
    summary:
      'Klientský a vzdálený přístup postavený na WireGuard mesh tunelech, identitě zařízení a principu nejmenších oprávnění (least privilege).',
    rules: [
      'WireGuard ChaCha20-Poly1305 · key rotation enforced',
      'Client-to-client lateral movement blocked by default',
      'Short-lived SSH certificates signed by internal CA',
    ],
    packetSample: 'wg0 peer rh-macbook (10.66.0.14): handshake 12s ago · 1.42 GiB rx',
    cliCommand: 'wg show',
  },
  {
    id: 'vlan-soc',
    name: 'VLAN 30/99 — Aegis SIEM & OOB',
    shortLabel: 'VLAN 30/99 · SOC',
    tier: 'segments',
    cidr: '10.64.99.0/24 · OOB Mgmt',
    latency: '0.21 ms',
    throughput: '52.4k EPS Telemetry',
    status: 'SHIELD ACTIVE',
    summary:
      'Oddělená síť pro správu infrastruktury (Out-of-Band), centrální SIEM korelaci logů, Suricata IDS sondy a automatické SOAR playbooky.',
    rules: [
      'Read-only SPAN / TAP mirror into Suricata IDS probes',
      'MTTD threat correlation < 15 seconds · SOAR auto-ban',
      'OOB management reachable exclusively over MFA + WireGuard',
    ],
    packetSample: 'SIEM[aegis] 52.4k EPS processed · 0 unmitigated alerts · drift=0',
    cliCommand: 'cat aegis-soc-siem',
  },
];

// UPRAV: Vybrané síťové a bezpečnostní projekty
export const PROJECTS: ProjectItem[] = [
  {
    id: 'zero-trust-network',
    index: '01',
    cliFilename: '01-zero-trust-enterprise.conf',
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
    configTitle: '/etc/netsec/ztna-mesh.conf',
    configLines: [
      { kind: 'comment', text: '# Zero Trust Perimeter & VLAN Micro-Segmentation' },
      { kind: 'key', text: 'cluster.ngfw        = active-passive (vrrp_sync=150ms)' },
      { kind: 'key', text: 'segments.vlans      = 24 isolated zones [802.1Q / VXLAN]' },
      { kind: 'key', text: 'vpn.transport       = wireguard (ChaCha20-Poly1305 + mTLS)' },
      { kind: 'ok', text: '[PASS] lateral_movement_policy -> DENY BY DEFAULT' },
      { kind: 'ok', text: '[OK]   bgp_failover_test -> 0 dropped packets (99.99% SLA)' },
    ],
  },
  {
    id: 'aegis-soc-siem',
    index: '02',
    cliFilename: '02-aegis-soc-siem.log',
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
    configTitle: 'journalctl -u aegis-suricata -n 6',
    configLines: [
      { kind: 'cmd', text: '$ tail -f /var/log/suricata/eve-correlated.log' },
      { kind: 'ok', text: '[PASS] TLS 1.3 mTLS handshake · core-gw -> pki (0.4ms)' },
      { kind: 'drop', text: '[DROP] Port scan 185.220.x.x -> TCP/22 [SOAR AUTO-BAN]' },
      { kind: 'drop', text: '[DROP] DNS tunneling anomaly blocked on VLAN 20' },
      { kind: 'key', text: 'telemetry.rate      = 52,400 events/sec · MTTD 11.2s' },
      { kind: 'ok', text: '[OK]   active_incidents = 0 · false_positives -78%' },
    ],
  },
  {
    id: 'hardening-audit',
    index: '03',
    cliFilename: '03-cis-hardening-audit.report',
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
    configTitle: 'lynis-cis-audit --summary',
    configLines: [
      { kind: 'comment', text: '# Perimeter & Linux Host Hardening Scorecard' },
      { kind: 'ok', text: '[A+ ] TLS 1.3 + HSTS + OCSP Stapling + DNSSEC verified' },
      { kind: 'ok', text: '[98%] CIS Level 2 Server Benchmark compliance' },
      { kind: 'key', text: 'nftables.policy     = input DROP · ssh=wireguard-only' },
      { kind: 'key', text: 'open_critical_cves  = 0 (all services patched)' },
      { kind: 'ok', text: '[OK]  L7 WAF & volumetric DDoS protection active' },
    ],
  },
  {
    id: 'netsec-automation',
    index: '04',
    cliFilename: '04-ansible-netdevops.yml',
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
    configTitle: 'ansible-playbook -i inventory/prod netsec.yml',
    configLines: [
      { kind: 'cmd', text: '$ ansible-playbook -i inventory/prod netsec-deploy.yml' },
      { kind: 'ok', text: '[OK] core-rtr-01  : BGP peers, RPKI & ACLs synchronized' },
      { kind: 'ok', text: '[OK] fw-edge-ha   : Zero Trust ruleset verified & applied' },
      { kind: 'ok', text: '[OK] sw-fabric-02 : 24 VLANs & 802.1X ports reconciled' },
      { kind: 'key', text: 'config.drift      = 0 unauthorized changes detected' },
      { kind: 'ok', text: 'PLAY RECAP: ok=18  changed=3  failed=0  rollback=ready' },
    ],
    repoUrl: 'https://github.com/xiffy1/xajf',
  },
];

// UPRAV: Metodika práce
export const PROCESS_STEPS: ProcessStep[] = [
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
export const EXPERIENCE: ExperienceItem[] = [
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
