import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Github,
  Mail,
  MapPin,
  Moon,
  Network,
  Search,
  Server,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import {
  ACCENTS,
  EXPERIENCE,
  HERO_METRICS,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE,
  type AccentId,
  type ProjectItem,
} from './data/portfolio';
import {
  InteractiveNetSecConsole,
  PragueRadarVisual,
  ProjectMockup,
  SpotlightCard,
  ThreatTelemetryVisual,
} from './components/Mockups';

const NAV_ITEMS = [
  { id: 'domu', label: 'Domů' },
  { id: 'bento', label: 'Infrastruktura' },
  { id: 'projekty', label: 'Projekty' },
  { id: 'proces', label: 'Metodika' },
  { id: 'kontakt', label: 'Kontakt' },
] as const;

const CATEGORIES = ['Vše', 'Síťová architektura', 'Kyberbezpečnost', 'Automatizace & SecOps'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const normalizeText = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export default function App() {
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );
  const [accent, setAccent] = useState<AccentId>('cyan');
  const [activeSection, setActiveSection] = useState<string>('domu');
  const [category, setCategory] = useState<CategoryFilter>('Vše');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [cmdIndex, setCmdIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      try {
        localStorage.setItem('rh-v2-theme', 'dark');
      } catch {}
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('rh-v2-theme', 'light');
      } catch {}
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  function showToast(message: string) {
    setToast(message);
    window.clearTimeout((showToast as unknown as { _t?: number })._t);
    (showToast as unknown as { _t?: number })._t = window.setTimeout(() => setToast(null), 2600);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    showToast(`E-mail ${PROFILE.email} zkopírován do schránky`);
    window.setTimeout(() => setCopied(false), 2000);
  }

  function handleAccentChange(next: AccentId) {
    setAccent(next);
    const found = ACCENTS.find((a) => a.id === next);
    if (found) showToast(`Barevný profil: ${found.label}`);
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const commands = useMemo(
    () => [
      { id: 'go-domu', label: 'Přejít na Úvod', hint: 'Sekce', run: () => scrollToSection('domu') },
      { id: 'go-bento', label: 'Přejít na Síťovou infrastrukturu', hint: 'Sekce', run: () => scrollToSection('bento') },
      { id: 'go-projekty', label: 'Přejít na Vybrané projekty', hint: 'Sekce', run: () => scrollToSection('projekty') },
      { id: 'go-proces', label: 'Přejít na Metodiku & Praxi', hint: 'Sekce', run: () => scrollToSection('proces') },
      { id: 'go-kontakt', label: 'Přejít na Kontakt', hint: 'Sekce', run: () => scrollToSection('kontakt') },
      { id: 'copy-email', label: `Zkopírovat e-mail (${PROFILE.email})`, hint: 'Akce', run: handleCopyEmail },
      {
        id: 'toggle-theme',
        label: dark ? 'Přepnout na světlý režim (Pearl)' : 'Přepnout na tmavý režim (Obsidian)',
        hint: 'Vzhled',
        run: () => setDark((d) => !d),
      },
      ...ACCENTS.map((a) => ({
        id: `accent-${a.id}`,
        label: `Barevný profil: ${a.label}`,
        hint: 'Paleta',
        run: () => handleAccentChange(a.id),
      })),
      {
        id: 'open-github',
        label: 'Otevřít GitHub profil (@xiffy1)',
        hint: '↗',
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener'),
      },
    ],
    [dark]
  );

  const filteredCommands = useMemo(() => {
    const q = normalizeText(cmdQuery.trim());
    if (!q) return commands;
    return commands.filter((c) => normalizeText(`${c.label} ${c.hint}`).includes(q));
  }, [cmdQuery, commands]);

  useEffect(() => {
    setCmdIndex(0);
  }, [cmdQuery, cmdOpen]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((open) => !open);
        setCmdQuery('');
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
        setSelectedProject(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(
    () => (category === 'Vše' ? PROJECTS : PROJECTS.filter((p) => p.category === category)),
    [category]
  );

  return (
    <div className="relative min-h-screen">
      {/* Ambient Background Layers */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="bg-arch-grid absolute inset-0" />
        <div
          className="animate-aurora absolute -top-44 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-[130px] dark:opacity-35"
          style={{ background: 'radial-gradient(circle, var(--accent-1) 0%, var(--accent-2) 55%, transparent 75%)' }}
        />
        <div
          className="absolute right-[-12%] top-[34%] h-[420px] w-[420px] rounded-full opacity-15 blur-[120px] dark:opacity-20"
          style={{ background: 'radial-gradient(circle, var(--accent-3), transparent 70%)' }}
        />
        <div className="noise-overlay absolute inset-0 opacity-[0.028] dark:opacity-[0.035]" />
      </div>

      {/* Floating Glass Pill Dock Navigation */}
      <header className="sticky top-4 z-40 px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full border border-zinc-200/80 bg-white/75 px-2.5 py-2 shadow-[0_12px_40px_-14px_rgba(15,23,42,0.14)] backdrop-blur-2xl dark:border-white/10 dark:bg-zinc-950/70 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_18px_50px_-16px_rgba(0,0,0,0.85)]">
          <a
            href="#domu"
            className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3 transition-opacity hover:opacity-90"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold text-white shadow-md"
              style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
            >
              {PROFILE.monogram}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-zinc-950 sm:inline dark:text-white">
              {PROFILE.name}
            </span>
          </a>

          <nav aria-label="Hlavní navigace" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-zinc-950 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full border border-zinc-200/90 bg-zinc-100/90 dark:border-white/15 dark:bg-white/10"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Otevřít příkazovou paletu"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-200/90 bg-zinc-100/80 px-3 font-mono text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              <Command className="h-3.5 w-3.5" />
              <span>{isMac ? '⌘K' : 'Ctrl K'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="Přepnout tmavý nebo světlý režim"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/90 bg-zinc-100/80 text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#kontakt"
              className="hidden h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98] sm:inline-flex"
              style={{
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                boxShadow: '0 8px 24px -6px var(--accent-glow)',
              }}
            >
              <span>Spolupráce</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pt-24">
        {/* HERO SECTION */}
        <section id="domu" className="scroll-mt-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/80 px-4 py-1.5 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>{PROFILE.availability}</span>
            <span className="text-zinc-300 dark:text-white/20">·</span>
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{PROFILE.location}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
              {PROFILE.name} — {PROFILE.role}
            </p>
            <h1 className="mx-auto mt-4 max-w-4xl text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-zinc-950 sm:text-6xl lg:text-[4.5rem] dark:text-white">
              {PROFILE.headlineLead}{' '}
              <span className="text-gradient-accent font-serif font-normal italic tracking-[-0.02em]">
                {PROFILE.headlineItalic}
              </span>{' '}
              {PROFILE.headlineTail}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
          >
            {PROFILE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#projekty"
              className="group inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                boxShadow: '0 14px 36px -8px var(--accent-glow)',
              }}
            >
              <span>Prozkoumat projekty</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-200/90 bg-white/85 px-6 text-sm font-medium text-zinc-900 shadow-sm backdrop-blur-xl transition-all hover:border-zinc-300 hover:bg-white active:scale-[0.98] dark:border-white/12 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/25 dark:hover:bg-white/[0.08]"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-zinc-400" />}
              <span>{copied ? 'Zkopírováno!' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-200/90 bg-white/75 px-5 text-sm font-medium text-zinc-700 backdrop-blur-xl transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>@xiffy1</span>
            </a>
          </motion.div>

          {/* Floating Hero Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {HERO_METRICS.map((m) => (
              <div
                key={m.value}
                className="rounded-2xl border border-zinc-200/80 bg-white/70 px-5 py-4 text-left backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.025] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
              >
                <div className="text-gradient-accent text-xl font-bold tracking-tight">{m.value}</div>
                <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{m.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Infinite Tech Marquee */}
          <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-3">
              {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 px-4 py-1.5 font-mono text-xs text-zinc-600 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-400"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-1)' }} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* BENTO NETSEC OPERATIONS GRID */}
        <section id="bento" className="mt-24 scroll-mt-28 sm:mt-32">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent-1)' }}>
                01 / NetSec Operations
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl dark:text-white">
                Architektura navržená pro{' '}
                <span className="font-serif font-normal italic text-zinc-600 dark:text-zinc-300">
                  maximální odolnost
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm text-zinc-600 dark:text-zinc-400">
              Interaktivní pohled do mého přístupu — vyzkoušej bezpečnostní konzoli, topologii, pravidla i živý dohled.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Shield className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                  <span>SecOps &amp; Firewall Konzole</span>
                </div>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Vícevrstvá obrana od perimetru po jednotlivé segmenty
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  Kombinuji striktní řízení přístupu (Zero Trust), šifrované tunely a hloubkovou inspekci paketů.
                </p>
                <InteractiveNetSecConsole accent={accent} onChangeAccent={handleAccentChange} />
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-5"
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <MapPin className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                  <span>NOC / SOC &amp; Působnost</span>
                </div>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Česká republika, vzdálený dohled odkudkoliv
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  Návrh topologií, nasazení na místě i bezpečná správa a dohled infrastruktury na dálku.
                </p>
                <PragueRadarVisual />
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="lg:col-span-5"
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Server className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                  <span>Technologický arzenál</span>
                </div>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Ověřené protokoly a bezpečnostní nástroje
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  Stavím na otevřených standardech i enterprise platformách bez zbytečných kompromisů.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {[
                    { name: 'Routing & L2/L3', sub: 'BGP · OSPF · VLAN' },
                    { name: 'NGFW & Perimetr', sub: 'Fortinet · MikroTik' },
                    { name: 'VPN & Kryptografie', sub: 'WireGuard · IPsec · PKI' },
                    { name: 'SOC & Detekce', sub: 'SIEM · Suricata · Wazuh' },
                    { name: 'Hardening & OS', sub: 'Linux · nftables · CIS' },
                    { name: 'Audit & NetDevOps', sub: 'Wireshark · Nmap · Ansible' },
                  ].map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl border border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2.5 transition-colors hover:border-zinc-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/20"
                    >
                      <div className="text-xs font-semibold text-zinc-950 dark:text-white">{tech.name}</div>
                      <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">{tech.sub}</div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="lg:col-span-7"
            >
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Activity className="h-4 w-4" style={{ color: 'var(--accent-1)' }} />
                  <span>Aktivní ochrana &amp; propustnost</span>
                </div>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  Čistý provoz na plné rychlosti linky
                </h3>
                <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                  Hardwarově akcelerované směrování, QoS prioritizace kritických služeb a okamžitá filtrace anomálií.
                </p>
                <ThreatTelemetryVisual />
              </SpotlightCard>
            </motion.div>
          </div>
        </section>

        {/* FEATURED PROJECTS SHOWCASE */}
        <section id="projekty" className="mt-28 scroll-mt-28 sm:mt-36">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent-1)' }}>
                02 / Reference &amp; Řešení
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl dark:text-white">
                Vybrané{' '}
                <span className="font-serif font-normal italic text-zinc-600 dark:text-zinc-300">
                  projekty a nasazení
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 p-1 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="project-filter"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full"
                        style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpotlightCard
                    onClick={() => setSelectedProject(project)}
                    className="h-full cursor-pointer p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                  >
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                      <ProjectMockup type={project.mockupType} />
                    </div>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>{project.index}</span>
                          <span>·</span>
                          <span>{project.category}</span>
                          <span>·</span>
                          <span>{project.year}</span>
                        </div>
                        <h3 className="mt-1.5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.summary}
                        </p>
                      </div>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition-all group-hover:border-transparent group-hover:bg-zinc-950 group-hover:text-white dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:group-hover:bg-white dark:group-hover:text-zinc-950">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-zinc-200/70 pt-4 dark:border-white/[0.08]">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-200/90 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* PROCESS & EXPERIENCE */}
        <section id="proces" className="mt-28 scroll-mt-28 sm:mt-36">
          <div className="mb-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent-1)' }}>
              03 / Metodika &amp; Praxe
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl dark:text-white">
              Od auditu topologie po{' '}
              <span className="font-serif font-normal italic text-zinc-600 dark:text-zinc-300">
                nepřetržitý dohled
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full p-5">
                  <span className="text-gradient-accent font-mono text-sm font-bold">{item.step}</span>
                  <h3 className="mt-3 text-base font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.desc}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 space-y-3.5">
            {EXPERIENCE.map((exp) => (
              <SpotlightCard key={exp.period} className="p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
                  <div className="font-mono text-xs font-medium tabular-nums text-zinc-500 sm:col-span-3 dark:text-zinc-400">
                    {exp.period}
                  </div>
                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-zinc-950 dark:text-white">{exp.role}</h3>
                      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{exp.company}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{exp.desc}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* DRAMATIC FINALE CONTACT SECTION */}
        <section id="kontakt" className="mt-28 scroll-mt-28 sm:mt-36">
          <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/90 bg-white/85 px-6 py-14 text-center shadow-2xl backdrop-blur-2xl sm:px-14 sm:py-20 dark:border-white/12 dark:bg-white/[0.03] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.16),0_30px_80px_-24px_rgba(0,0,0,0.9)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-28 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full opacity-30 blur-[100px] dark:opacity-40"
              style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2), var(--accent-3))' }}
            />
            <div className="relative z-10">
              <span className="font-mono text-xs uppercase tracking-[0.22em]" style={{ color: 'var(--accent-1)' }}>
                04 / Spojení
              </span>
              <h2 className="mx-auto mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-[-0.035em] text-zinc-950 sm:text-5xl dark:text-white">
                Potřebuješ zpevnit síť nebo{' '}
                <span className="text-gradient-accent font-serif font-normal italic">zabezpečit infrastrukturu</span>?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                Ozvi se mi e-mailem nebo přes GitHub. Rád proberu návrh podnikové sítě, bezpečnostní audit, Zero Trust VPN i dlouhodobý dohled.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
                    boxShadow: '0 14px 36px -8px var(--accent-glow)',
                  }}
                >
                  <Mail className="h-4 w-4" />
                  <span>Napsat e-mail</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/[0.12]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-zinc-400" />}
                  <span>{PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-zinc-200 bg-white/80 px-5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200/80 py-8 dark:border-white/[0.08]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-zinc-500 sm:flex-row sm:px-8 dark:text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-900 dark:text-white">{PROFILE.name}</span>
            <span>·</span>
            <span>© 2026</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1.5">
              <Network className="h-3.5 w-3.5" /> Network Architecture · Cybersecurity · Zero Trust
            </span>
            <span>·</span>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="underline decoration-zinc-400/50 underline-offset-4 hover:text-zinc-900 dark:hover:text-white"
            >
              {isMac ? '⌘K' : 'Ctrl+K'} příkazy
            </button>
          </div>
        </div>
      </footer>

      {/* Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-white/15 dark:bg-[#080b12]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs" style={{ color: 'var(--accent-1)' }}>
                    {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                  </span>
                  <h3 id="modal-project-title" className="mt-1 text-2xl font-bold text-zinc-950 dark:text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{selectedProject.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Zavřít detail projektu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectMockup type={selectedProject.mockupType} />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2.5">
                {selectedProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 text-center dark:border-white/10 dark:bg-white/[0.03]"
                  >
                    <div className="text-gradient-accent text-lg font-bold">{m.value}</div>
                    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Výzva</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.02]">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Řešení</div>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-5 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-zinc-200 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  {selectedProject.repoUrl ? (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                    >
                      <Github className="h-3.5 w-3.5" /> Zobrazit repozitář
                    </a>
                  ) : (
                    <a
                      href="#kontakt"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full px-5 text-xs font-semibold text-white"
                      style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                    >
                      Konzultovat řešení <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Raycast-Style Command Palette */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-[14vh] backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Příkazová paleta"
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white/95 shadow-2xl backdrop-blur-2xl dark:border-white/15 dark:bg-[#090d14]/95"
            >
              <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  autoFocus
                  type="search"
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (!filteredCommands.length) return;
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setCmdIndex((i) => (i + 1) % filteredCommands.length);
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setCmdIndex((i) => (i - 1 + filteredCommands.length) % filteredCommands.length);
                    } else if (e.key === 'Enter') {
                      e.preventDefault();
                      const chosen = filteredCommands[cmdIndex];
                      setCmdOpen(false);
                      chosen?.run();
                    }
                  }}
                  placeholder="Vyhledat sekci, barevný profil nebo akci…"
                  className="w-full bg-transparent text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none dark:text-white"
                />
                <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/15 dark:text-zinc-400">
                  ESC
                </kbd>
              </div>
              <ul className="max-h-72 overflow-y-auto p-2">
                {filteredCommands.length === 0 ? (
                  <li className="px-3 py-8 text-center text-sm text-zinc-500">Žádná shoda.</li>
                ) : (
                  filteredCommands.map((cmd, idx) => (
                    <li key={cmd.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setCmdIndex(idx)}
                        onClick={() => {
                          setCmdOpen(false);
                          cmd.run();
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          idx === cmdIndex
                            ? 'bg-zinc-100 text-zinc-950 dark:bg-white/10 dark:text-white'
                            : 'text-zinc-600 dark:text-zinc-300'
                        }`}
                      >
                        <span>{cmd.label}</span>
                        <span className="font-mono text-[11px] text-zinc-400">{cmd.hint}</span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
              <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400">
                <span>↑↓ pohyb · Enter spustit</span>
                <span>{PROFILE.name}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border border-zinc-200 bg-zinc-950 px-4 py-2 text-xs font-medium text-white shadow-2xl dark:border-white/15 dark:bg-white dark:text-zinc-950"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
