import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Command,
  Copy,
  Cpu,
  ExternalLink,
  FolderCode,
  Mail,
  Maximize2,
  Minimize2,
  Network,
  Palette,
  Search,
  Shield,
  Terminal,
  Wifi,
  X,
} from 'lucide-react';
import {
  AUTOCOMPLETE_COMMANDS,
  EXPERIENCE,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  QUICK_COMMANDS,
  SKILL_DOMAINS,
  TERMINAL_PROFILES,
  TOPOLOGY_NODES,
  type ProfileId,
  type TabId,
} from './data/portfolio';
import {
  ContactTerminalView,
  ProjectsExplorerView,
  SystemSpecsView,
  TopologyUtilityView,
} from './components/Mockups';

interface StreamLine {
  text: string;
  tone?: 'default' | 'prompt' | 'path' | 'muted' | 'warn' | 'danger' | 'purple';
}

interface TerminalEntry {
  id: number;
  command: string;
  timestamp: string;
  lines?: StreamLine[];
  custom?: ReactNode;
}

interface SpotlightAction {
  id: string;
  title: string;
  subtitle: string;
  group: 'Karty Terminálu' | 'Síťové příkazy (CLI)' | 'Projekty' | 'Akce & Vzhled';
  keywords: string;
  run: () => void;
}

const TABS: { id: TabId; title: string; shortTitle: string; shortcut: string }[] = [
  { id: 'terminal', title: 'zsh — terminál', shortTitle: 'zsh', shortcut: 'Alt+1' },
  { id: 'topology', title: 'netmap — topologie', shortTitle: 'topologie', shortcut: 'Alt+2' },
  { id: 'projects', title: '~/cases — projekty', shortTitle: 'projekty', shortcut: 'Alt+3' },
  { id: 'sysinfo', title: 'sysinfo — arzenál', shortTitle: 'arzenál', shortcut: 'Alt+4' },
  { id: 'contact', title: 'ssh/mail — kontakt', shortTitle: 'kontakt', shortcut: 'Alt+5' },
];

function toneClass(tone?: StreamLine['tone']): string {
  switch (tone) {
    case 'prompt':
      return 'text-[var(--term-prompt)]';
    case 'path':
      return 'text-[var(--term-path)]';
    case 'muted':
      return 'text-[var(--fg-muted)]';
    case 'warn':
      return 'text-[var(--term-warn)]';
    case 'danger':
      return 'text-[var(--term-danger)]';
    case 'purple':
      return 'text-[var(--term-purple)]';
    default:
      return 'text-[var(--fg-primary)]';
  }
}

function formatCzechClock(date: Date): string {
  return new Intl.DateTimeFormat('cs-CZ', {
    weekday: 'short',
    day: 'numeric',
    month: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

function formatTimeShort(date: Date): string {
  return new Intl.DateTimeFormat('cs-CZ', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(date);
}

export default function App() {
  const [profile, setProfile] = useState<ProfileId>(() => {
    try {
      const saved = localStorage.getItem('rh-cmd-profile') as ProfileId | null;
      if (
        saved === 'sequoia' ||
        saved === 'light' ||
        saved === 'homebrew' ||
        saved === 'oceanic'
      ) {
        return saved;
      }
    } catch {
      // ignore storage failures
    }
    return 'sequoia';
  });

  const [activeTab, setActiveTab] = useState<TabId>('terminal');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>(
    undefined
  );
  const [isMaximized, setIsMaximized] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showBootCard, setShowBootCard] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Terminal state
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  // Spotlight state
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState('');
  const [spotlightSelected, setSpotlightSelected] = useState(0);

  const entryIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const spotlightInputRef = useRef<HTMLInputElement | null>(null);

  // Sync terminal profile with DOM & localStorage
  useEffect(() => {
    document.documentElement.dataset.profile = profile;
    try {
      localStorage.setItem('rh-cmd-profile', profile);
    } catch {
      // ignore
    }
  }, [profile]);

  // Live clock
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  // Cleanup streaming timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Auto-scroll terminal when entries update
  useEffect(() => {
    if (activeTab === 'terminal' && scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [entries, activeTab]);

  const copyEmail = useCallback(() => {
    const finish = () => {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    };
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(finish).catch(finish);
    } else {
      finish();
    }
  }, []);

  const cycleProfile = useCallback(() => {
    const order: ProfileId[] = ['sequoia', 'light', 'homebrew', 'oceanic'];
    setProfile((curr) => order[(order.indexOf(curr) + 1) % order.length]);
  }, []);

  const openProjectInExplorer = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    setIsMinimized(false);
    setActiveTab('projects');
  }, []);

  const appendEntry = useCallback((entry: Omit<TerminalEntry, 'id' | 'timestamp'>) => {
    const id = entryIdRef.current++;
    const timestamp = formatTimeShort(new Date());
    setEntries((prev) => [...prev, { ...entry, id, timestamp }]);
    return id;
  }, []);

  const streamLines = useCallback((command: string, lines: StreamLine[], stepMs = 70) => {
    const id = entryIdRef.current++;
    const timestamp = formatTimeShort(new Date());
    setEntries((prev) => [...prev, { id, command, timestamp, lines: [lines[0]] }]);

    lines.slice(1).forEach((line, idx) => {
      const tid = window.setTimeout(() => {
        setEntries((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, lines: [...(item.lines ?? []), line] }
              : item
          )
        );
      }, (idx + 1) * stepMs);
      timersRef.current.push(tid);
    });
  }, []);

  const executeCommand = useCallback(
    (rawInput: string) => {
      const trimmed = rawInput.trim();
      if (!trimmed) return;

      setIsMinimized(false);
      setActiveTab('terminal');
      setCmdHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
      setHistoryIndex(-1);
      setInputValue('');

      const lower = trimmed.toLowerCase();
      const parts = trimmed.split(/\s+/);
      const base = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ');

      if (base === 'clear' || base === 'cls') {
        timersRef.current.forEach((id) => window.clearTimeout(id));
        timersRef.current = [];
        setEntries([]);
        setShowBootCard(false);
        return;
      }

      if (base === 'reset' || base === 'neofetch' || base === 'fastfetch') {
        setShowBootCard(true);
        appendEntry({
          command: trimmed,
          lines: [
            {
              text: '[OK] Systémový přehled NetSecOS obnoven v hlavičce terminálu.',
              tone: 'prompt',
            },
          ],
        });
        return;
      }

      if (base === 'help' || base === '?') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2.5 text-xs">
              <p className="text-[var(--term-path)] font-semibold">
                MAN(1) — DOSTUPNÉ PŘÍKAZY · ROSTISLAV HRUBÝ NETSEC SHELL
              </p>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {[
                  ['whoami', 'Profil, specializace a dostupnost'],
                  ['projects / ls', 'Přehled 4 síťových a bezpečnostních projektů'],
                  ['cat <projekt>', 'Detailní výpis konfigurace vybraného projektu'],
                  ['skills', '6 oblastí síťového & bezpečnostního stacku'],
                  ['topology', 'Souhrn Zero Trust VLAN topologie'],
                  ['ping 1.1.1.1', 'ICMP test latence přes NIX.CZ / NGFW'],
                  ['traceroute', 'Trasování paketů síťovou architekturou'],
                  ['wg show', 'Stav šifrovaného WireGuard tunelu wg0'],
                  ['nmap --audit', 'Výsledek bezpečnostního auditu perimetru'],
                  ['bgp summary', 'Tabulka BGP sousedů AS65010'],
                  ['experience', 'Profesní praxe (2020–současnost) a metodika'],
                  ['contact', 'Přímý kontakt, kopírování e-mailu a GitHub'],
                  ['theme <profil>', 'sequoia | light | homebrew | oceanic'],
                  ['clear', 'Vyčistit výpis terminálu (nebo Ctrl+L)'],
                ].map(([cmd, desc]) => (
                  <div
                    key={cmd}
                    className="flex items-baseline justify-between gap-2 rounded-lg border px-2.5 py-1.5"
                    style={{
                      background: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        executeCommand(
                          cmd.includes('<') ? 'theme light' : cmd.split(' / ')[0]
                        )
                      }
                      className="font-semibold text-[var(--term-prompt)] hover:underline"
                    >
                      {cmd}
                    </button>
                    <span className="text-right text-[var(--fg-secondary)]">
                      {desc}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[var(--fg-muted)]">
                Tip: Použij <kbd className="rounded border border-[var(--border-strong)] px-1">Tab</kbd> pro doplnění,{' '}
                <kbd className="rounded border border-[var(--border-strong)] px-1">↑</kbd>/
                <kbd className="rounded border border-[var(--border-strong)] px-1">↓</kbd> pro historii nebo{' '}
                <kbd className="rounded border border-[var(--border-strong)] px-1">Ctrl+K</kbd> pro Apple Spotlight.
              </p>
            </div>
          ),
        });
        return;
      }

      if (base === 'whoami' || base === 'about') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2 text-xs leading-relaxed">
              <p className="font-semibold text-[var(--term-prompt)]">
                {PROFILE.name} — {PROFILE.role}
              </p>
              <p className="text-[var(--fg-primary)]">{PROFILE.bio}</p>
              <div className="flex flex-wrap gap-3 pt-1 text-[var(--fg-secondary)]">
                <span>Lokalita: {PROFILE.location}</span>
                <span>·</span>
                <span className="text-[var(--term-path)]">{PROFILE.uptimeSla}</span>
                <span>·</span>
                <span className="text-[var(--term-prompt)]">● {PROFILE.availability}</span>
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'projects' || base === 'ls') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2 text-xs">
              <p className="text-[var(--fg-muted)]">
                total {PROJECTS.length} · ~/cases (klikni na projekt pro otevření v inspektoru)
              </p>
              <div className="space-y-1.5">
                {PROJECTS.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2"
                    style={{
                      background: 'var(--surface-card)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="min-w-0">
                      <span className="mr-2 text-[var(--term-prompt)]">
                        -rw-r--r--
                      </span>
                      <button
                        type="button"
                        onClick={() => openProjectInExplorer(p.id)}
                        className="font-semibold text-[var(--term-path)] hover:underline"
                      >
                        {p.cliFilename}
                      </button>
                      <span className="ml-2 text-[var(--fg-primary)]">
                        — {p.title}
                      </span>
                      <p className="mt-0.5 text-[var(--fg-secondary)]">
                        {p.summary}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {p.metrics.slice(0, 2).map((m) => (
                        <span
                          key={m.label}
                          className="rounded border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] text-[var(--term-prompt)]"
                        >
                          {m.value}
                        </span>
                      ))}
                      <button
                        type="button"
                        onClick={() => openProjectInExplorer(p.id)}
                        className="rounded border border-[var(--term-path)] px-2 py-0.5 text-[11px] text-[var(--fg-primary)] hover:bg-[var(--term-accent-soft)]"
                      >
                        Otevřít →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'cat') {
        const needle = arg.toLowerCase();
        const found = PROJECTS.find(
          (p) =>
            p.id.includes(needle) ||
            p.cliFilename.toLowerCase().includes(needle) ||
            p.index === needle
        );
        if (!found) {
          appendEntry({
            command: trimmed,
            lines: [
              {
                text: `cat: ${arg || '<chybí název>'}: Soubor nenalezen. Zkus např. "cat zero-trust-network" nebo "projects".`,
                tone: 'danger',
              },
            ],
          });
          return;
        }
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--term-path)]">
                  {found.configTitle} — {found.title} ({found.year})
                </span>
                <button
                  type="button"
                  onClick={() => openProjectInExplorer(found.id)}
                  className="text-[var(--term-prompt)] hover:underline"
                >
                  Otevřít plný detail v ~/cases →
                </button>
              </div>
              <div
                className="space-y-1 rounded-lg border p-3"
                style={{
                  background: 'var(--surface-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                {found.configLines.map((l, idx) => (
                  <div
                    key={idx}
                    className={
                      l.kind === 'ok'
                        ? 'text-[var(--term-prompt)]'
                        : l.kind === 'drop'
                          ? 'text-[var(--term-danger)]'
                          : l.kind === 'cmd'
                            ? 'text-[var(--term-path)]'
                            : l.kind === 'comment'
                              ? 'text-[var(--fg-muted)]'
                              : 'text-[var(--fg-primary)]'
                    }
                  >
                    {l.text}
                  </div>
                ))}
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'skills' || base === 'stack') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2 text-xs">
              <p className="font-semibold text-[var(--term-path)]">
                NETSEC CAPABILITY MATRIX · 6 SPECIALIZACÍ
              </p>
              <div className="space-y-1.5">
                {SKILL_DOMAINS.map((s) => {
                  const filled = Math.round(s.level / 10);
                  const bar = '█'.repeat(filled) + '░'.repeat(10 - filled);
                  return (
                    <div
                      key={s.id}
                      className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span className="font-medium text-[var(--fg-primary)]">
                        {s.title}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-[var(--term-prompt)]">
                          [{bar}] {s.level}%
                        </span>
                        <span className="hidden text-[var(--fg-muted)] md:inline">
                          {s.protocols.slice(0, 3).join(' · ')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'topology' || base === 'netmap') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--term-path)]">
                  ZERO TRUST TOPOLOGY SUMMARY ({TOPOLOGY_NODES.length} aktivních uzlů)
                </span>
                <button
                  type="button"
                  onClick={() => setActiveTab('topology')}
                  className="rounded border border-[var(--term-path)] px-2 py-0.5 text-[var(--fg-primary)] hover:bg-[var(--term-accent-soft)]"
                >
                  Otevřít grafickou mapu →
                </button>
              </div>
              <div className="space-y-1">
                {TOPOLOGY_NODES.map((n) => (
                  <div
                    key={n.id}
                    className="flex flex-wrap items-center justify-between gap-2"
                  >
                    <span>
                      <span className="text-[var(--term-prompt)]">●</span>{' '}
                      <span className="font-semibold text-[var(--fg-primary)]">
                        {n.shortLabel.padEnd(20, ' ')}
                      </span>{' '}
                      <span className="text-[var(--fg-secondary)]">{n.cidr}</span>
                    </span>
                    <span className="text-[var(--term-path)]">
                      {n.status} · {n.latency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'ping') {
        const target = arg || '1.1.1.1';
        streamLines(trimmed, [
          {
            text: `PING ${target} (${target === '1.1.1.1' ? '1.1.1.1' : '10.64.0.1'}): 56 data bytes via wg0/nix.cz`,
            tone: 'path',
          },
          { text: `64 bytes from ${target}: icmp_seq=0 ttl=58 time=0.61 ms`, tone: 'prompt' },
          { text: `64 bytes from ${target}: icmp_seq=1 ttl=58 time=0.64 ms`, tone: 'prompt' },
          { text: `64 bytes from ${target}: icmp_seq=2 ttl=58 time=0.59 ms`, tone: 'prompt' },
          { text: `64 bytes from ${target}: icmp_seq=3 ttl=58 time=0.63 ms`, tone: 'prompt' },
          {
            text: `--- ${target} ping statistics --- 4 packets transmitted, 4 received, 0.0% packet loss`,
            tone: 'muted',
          },
          {
            text: 'round-trip min/avg/max/stddev = 0.59/0.62/0.64/0.02 ms [HA PATH OPTIMAL]',
            tone: 'default',
          },
        ]);
        return;
      }

      if (base === 'traceroute' || base === 'mtr') {
        streamLines(trimmed, [
          {
            text: 'traceroute to nix.cz (194.50.100.10), 30 hops max, 60 byte packets',
            tone: 'path',
          },
          { text: ' 1  wg0-client.netsec.cz (10.66.0.1)           0.24 ms  0.22 ms  0.21 ms', tone: 'prompt' },
          { text: ' 2  core-sw-01.prg.internal (10.64.0.1)        0.39 ms  0.37 ms  0.38 ms', tone: 'prompt' },
          { text: ' 3  fw-edge-ha.prg.netsec (10.0.0.1) [mTLS]    0.52 ms  0.50 ms  0.51 ms', tone: 'default' },
          { text: ' 4  ae0.nix4.prg.cz (91.210.16.1) [RPKI OK]    0.64 ms  0.62 ms  0.65 ms', tone: 'path' },
          { text: '[OK] Cesta ověřena bez ztráty paketů a bez BGP hijack anomálií.', tone: 'prompt' },
        ]);
        return;
      }

      if (base === 'wg' || base === 'vpn') {
        streamLines(trimmed, [
          { text: 'interface: wg0 (Zero Trust Management Mesh)', tone: 'path' },
          { text: '  public key: 9hK3xP8mT2vR7wQ4nL6bC1zF5yJ0dS8uA3eM2xV9pXg=', tone: 'default' },
          { text: '  listening port: 51820 · cipher: ChaCha20-Poly1305', tone: 'muted' },
          { text: 'peer: prg-ngfw-ha-01 (185.x.x.12:51820)', tone: 'prompt' },
          { text: '  allowed ips: 10.64.0.0/16, 10.66.0.0/24', tone: 'default' },
          { text: '  latest handshake: 11 seconds ago · transfer: 1.48 GiB rx, 412 MiB tx', tone: 'prompt' },
        ]);
        return;
      }

      if (base === 'nmap' || base === 'audit') {
        streamLines(trimmed, [
          { text: 'Starting Defensive Perimeter Audit (Nmap 7.95 + CIS Benchmark)...', tone: 'path' },
          { text: 'PORT      STATE    SERVICE      HARDENING NOTE', tone: 'muted' },
          { text: '22/tcp    filtered ssh          Restricted to WireGuard OOB VLAN 99', tone: 'prompt' },
          { text: '443/tcp   open     https        TLS 1.3 + HSTS + L7 WAF Grade A+', tone: 'prompt' },
          { text: '51820/udp open     wireguard    Stealth drop on unauthenticated packets', tone: 'prompt' },
          { text: '[OK] CIS Server Compliance: 98/100 · Critical CVEs: 0 open', tone: 'prompt' },
        ]);
        return;
      }

      if (base === 'bgp') {
        streamLines(trimmed, [
          { text: 'BGP router identifier 10.64.0.1, local AS number 65010 (RPKI ROV enabled)', tone: 'path' },
          { text: 'Neighbor        AS      MsgRcvd  Up/Down   State/PfxRcd', tone: 'muted' },
          { text: '91.210.16.1     47200   418920   142d08h   Established (184,210)', tone: 'prompt' },
          { text: '91.210.16.2     47200   418874   142d08h   Established (184,210)', tone: 'prompt' },
          { text: '10.64.0.2       65010   912044   210d14h   Established (iBGP HA)', tone: 'prompt' },
        ]);
        return;
      }

      if (base === 'experience' || base === 'history') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <p className="font-semibold text-[var(--term-path)]">
                  PROFESNÍ PRAXE
                </p>
                {EXPERIENCE.map((e) => (
                  <div key={e.period}>
                    <span className="text-[var(--term-prompt)]">{e.period}</span>{' '}
                    <span className="font-semibold text-[var(--fg-primary)]">
                      {e.role}
                    </span>{' '}
                    <span className="text-[var(--fg-muted)]">({e.company})</span>
                    <p className="text-[var(--fg-secondary)]">{e.desc}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[var(--term-path)]">
                  METODIKA (4 FÁZE)
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROCESS_STEPS.map((s) => (
                    <span
                      key={s.step}
                      className="rounded border border-[var(--border-subtle)] px-2 py-0.5 text-[var(--fg-secondary)]"
                    >
                      {s.step} {s.title}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'contact' || base === 'email' || base === 'mail') {
        appendEntry({
          command: trimmed,
          custom: (
            <div className="space-y-2.5 text-xs">
              <p className="font-semibold text-[var(--term-prompt)]">
                PŘÍMÉ SPOJENÍ · {PROFILE.name}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-lg border border-[var(--term-path)] px-3 py-1.5 font-semibold text-[var(--fg-primary)] hover:bg-[var(--term-accent-soft)]"
                >
                  mailto:{PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-[var(--term-prompt)] hover:bg-[var(--surface-card-hover)]"
                >
                  Kopírovat e-mail
                </button>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                >
                  GitHub {PROFILE.githubHandle} ↗
                </a>
              </div>
            </div>
          ),
        });
        return;
      }

      if (base === 'theme' || base === 'profile') {
        const requested = arg.toLowerCase() as ProfileId;
        if (
          requested === 'sequoia' ||
          requested === 'light' ||
          requested === 'homebrew' ||
          requested === 'oceanic'
        ) {
          setProfile(requested);
          appendEntry({
            command: trimmed,
            lines: [
              {
                text: `[OK] Aktivní Apple Terminal profil přepnut na "${requested}".`,
                tone: 'prompt',
              },
            ],
          });
        } else {
          appendEntry({
            command: trimmed,
            lines: [
              {
                text: 'Použití: theme <sequoia | light | homebrew | oceanic>',
                tone: 'warn',
              },
            ],
          });
        }
        return;
      }

      if (base === 'open') {
        const map: Record<string, TabId> = {
          terminal: 'terminal',
          zsh: 'terminal',
          topology: 'topology',
          netmap: 'topology',
          projects: 'projects',
          cases: 'projects',
          sysinfo: 'sysinfo',
          skills: 'sysinfo',
          contact: 'contact',
          mail: 'contact',
        };
        const targetTab = map[arg.toLowerCase()];
        if (targetTab) {
          setActiveTab(targetTab);
          appendEntry({
            command: trimmed,
            lines: [{ text: `[OK] Otevírám kartu "${targetTab}".`, tone: 'prompt' }],
          });
          return;
        }
      }

      if (base === 'sudo' || lower.startsWith('rm ')) {
        appendEntry({
          command: trimmed,
          lines: [
            {
              text: '[ZERO TRUST POLICY] Přístup zamítnut — událost zalogována v Aegis Suricata SIEM.',
              tone: 'danger',
            },
            {
              text: `Pro reálnou spolupráci na sítích raději napiš na ${PROFILE.email}`,
              tone: 'path',
            },
          ],
        });
        return;
      }

      appendEntry({
        command: trimmed,
        lines: [
          {
            text: `zsh: command not found: ${base}. Zadej "help" pro seznam příkazů nebo použij rychlá tlačítka níže.`,
            tone: 'warn',
          },
        ],
      });
    },
    [appendEntry, copyEmail, openProjectInExplorer, streamLines]
  );

  // Global keyboard shortcuts (Cmd/Ctrl+K Spotlight, Alt+1..5 Tabs)
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((open) => !open);
        setSpotlightQuery('');
        setSpotlightSelected(0);
        return;
      }
      if (e.key === 'Escape' && spotlightOpen) {
        setSpotlightOpen(false);
        return;
      }
      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < TABS.length) {
          e.preventDefault();
          setIsMinimized(false);
          setActiveTab(TABS[idx].id);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen]);

  // Focus Spotlight input when opened
  useEffect(() => {
    if (spotlightOpen) {
      window.setTimeout(() => spotlightInputRef.current?.focus(), 20);
    }
  }, [spotlightOpen]);

  const handlePromptSubmit = (e: FormEvent) => {
    e.preventDefault();
    executeCommand(inputValue);
  };

  const handlePromptKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next);
      setInputValue(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInputValue(cmdHistory[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = inputValue.trim().toLowerCase();
      if (!q) return;
      const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInputValue(match);
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
      e.preventDefault();
      executeCommand('clear');
    }
  };

  // Spotlight searchable actions
  const spotlightActions: SpotlightAction[] = useMemo(
    () => [
      ...TABS.map((t) => ({
        id: `tab-${t.id}`,
        title: `Otevřít kartu: ${t.title}`,
        subtitle: `Klávesová zkratka ${t.shortcut}`,
        group: 'Karty Terminálu' as const,
        keywords: `${t.title} ${t.shortTitle} tab karta`,
        run: () => {
          setIsMinimized(false);
          setActiveTab(t.id);
        },
      })),
      ...[
        ['ping 1.1.1.1', 'ICMP test latence k NIX.CZ / Cloudflare'],
        ['traceroute', 'Trasování paketů přes WireGuard a NGFW'],
        ['wg show', 'Stav šifrovaného WireGuard tunelu wg0'],
        ['nmap --audit', 'Bezpečnostní audit perimetru & CIS 98 %'],
        ['bgp summary', 'Přehled BGP sousedů AS65010'],
        ['help', 'Zobrazit kompletní nápovědu CLI příkazů'],
      ].map(([cmd, subtitle]) => ({
        id: `cmd-${cmd}`,
        title: `$ ${cmd}`,
        subtitle,
        group: 'Síťové příkazy (CLI)' as const,
        keywords: `${cmd} ${subtitle} cli terminal`,
        run: () => executeCommand(cmd),
      })),
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        title: p.title,
        subtitle: `${p.category} · ${p.cliFilename}`,
        group: 'Projekty' as const,
        keywords: `${p.title} ${p.tags.join(' ')} ${p.category}`,
        run: () => openProjectInExplorer(p.id),
      })),
      {
        id: 'copy-email',
        title: `Kopírovat e-mail: ${PROFILE.email}`,
        subtitle: 'Zkopíruje přímý kontakt do schránky',
        group: 'Akce & Vzhled',
        keywords: `email mail kontakt copy ${PROFILE.email}`,
        run: copyEmail,
      },
      ...TERMINAL_PROFILES.map((tp) => ({
        id: `profile-${tp.id}`,
        title: `Profil Terminálu: ${tp.label}`,
        subtitle: tp.desc,
        group: 'Akce & Vzhled' as const,
        keywords: `theme profil vzhled barva ${tp.label} ${tp.id}`,
        run: () => setProfile(tp.id),
      })),
    ],
    [copyEmail, executeCommand, openProjectInExplorer]
  );

  const filteredSpotlight = useMemo(() => {
    const q = spotlightQuery.trim().toLowerCase();
    if (!q) return spotlightActions.slice(0, 10);
    return spotlightActions
      .filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.subtitle.toLowerCase().includes(q) ||
          a.keywords.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [spotlightActions, spotlightQuery]);

  const activeProfileMeta =
    TERMINAL_PROFILES.find((p) => p.id === profile) ?? TERMINAL_PROFILES[0];

  const tabCompletionHint = useMemo(() => {
    const q = inputValue.trim().toLowerCase();
    if (!q) return '';
    const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(q) && c !== q);
    return match ?? '';
  }, [inputValue]);

  return (
    <div className="macos-wallpaper relative flex min-h-screen flex-col justify-between text-[var(--fg-primary)]">
      {/* ====================================================================
          TOP macOS MENU BAR
          ==================================================================== */}
      <header className="macos-menubar sticky top-0 z-40 flex h-9 items-center justify-between px-3 text-xs sm:px-5">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setIsMinimized(false);
              setActiveTab('terminal');
            }}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-semibold tracking-tight text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
          >
            <Shield className="h-3.5 w-3.5 text-[var(--term-path)]" />
            <span>rh-netsec</span>
          </button>

          <nav aria-label="Hlavní menu" className="hidden items-center gap-0.5 md:flex">
            {[
              { id: 'terminal' as TabId, label: 'Terminál' },
              { id: 'topology' as TabId, label: 'Topologie' },
              { id: 'projects' as TabId, label: 'Projekty' },
              { id: 'sysinfo' as TabId, label: 'Arzenál' },
              { id: 'contact' as TabId, label: 'Kontakt' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsMinimized(false);
                  setActiveTab(item.id);
                }}
                className="rounded-md px-2.5 py-1 text-xs font-medium transition hover:bg-[var(--surface-card-hover)]"
                style={{
                  color:
                    activeTab === item.id
                      ? 'var(--fg-primary)'
                      : 'var(--fg-secondary)',
                  background:
                    activeTab === item.id ? 'var(--surface-card)' : 'transparent',
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right macOS Control Center Status */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => executeCommand('wg show')}
            className="hidden items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-[var(--term-prompt)] transition hover:bg-[var(--surface-card-hover)] lg:inline-flex"
          >
            <Wifi className="h-3 w-3" />
            <span>wg0 · 10.66.0.1</span>
          </button>

          <button
            type="button"
            onClick={cycleProfile}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-[var(--fg-secondary)] transition hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full border border-white/30"
              style={{ background: activeProfileMeta.swatch }}
            />
            <span className="hidden sm:inline">{activeProfileMeta.shortLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSpotlightOpen(true);
              setSpotlightQuery('');
              setSpotlightSelected(0);
            }}
            className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)] transition hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Search className="h-3 w-3" />
            <span className="hidden sm:inline">Spotlight</span>
            <kbd className="text-[10px] text-[var(--fg-muted)]">⌘K</kbd>
          </button>

          <span className="hidden font-mono text-[11px] text-[var(--fg-secondary)] sm:inline">
            {formatCzechClock(now)}
          </span>
        </div>
      </header>

      {/* ====================================================================
          MAIN DESKTOP STAGE — GIANT macOS TERMINAL WINDOW
          ==================================================================== */}
      <main
        className={`flex flex-1 flex-col items-center justify-center transition-all duration-300 ${
          isMaximized ? 'p-1.5 sm:p-2' : 'px-2.5 py-4 sm:px-6 sm:py-6'
        }`}
      >
        {isMinimized ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="macos-glass flex max-w-md flex-col items-center gap-4 rounded-3xl p-8 text-center"
          >
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                background: 'var(--term-accent-soft)',
                borderColor: 'var(--term-path)',
                color: 'var(--term-path)',
              }}
            >
              <Terminal className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[var(--fg-primary)]">
                Terminál je minimalizován
              </h1>
              <p className="mt-1 text-sm text-[var(--fg-secondary)]">
                Relace `rostislav@prg-core-01` stále běží na pozadí. Kliknutím okno
                okamžitě obnovíš.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsMinimized(false)}
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
              style={{
                background:
                  'linear-gradient(135deg, var(--term-accent), var(--term-prompt))',
              }}
            >
              Obnovit okno Terminálu
            </button>
          </motion.div>
        ) : (
          <motion.section
            layout
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            aria-label="macOS Terminál — Rostislav Hrubý"
            className={`macos-glass flex w-full flex-col overflow-hidden transition-all ${
              isMaximized
                ? 'h-[calc(100vh-116px)] max-w-none rounded-xl'
                : 'h-[calc(100vh-146px)] min-h-[580px] max-w-[1360px] rounded-2xl sm:rounded-[22px]'
            }`}
          >
            {/* WINDOW TITLE BAR */}
            <div
              className="flex shrink-0 items-center justify-between gap-3 border-b px-3.5 py-2.5 sm:px-4"
              style={{
                background: 'var(--titlebar-bg)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {/* macOS Traffic Light Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Vyčistit a resetovat terminál"
                  title="Resetovat výpis terminálu"
                  onClick={() => {
                    setEntries([]);
                    setShowBootCard(true);
                    setActiveTab('terminal');
                  }}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff5f57] shadow-inner transition hover:brightness-110"
                >
                  <span className="text-[9px] font-bold leading-none text-black/65 opacity-0 transition group-hover:opacity-100">
                    ×
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Minimalizovat okno terminálu"
                  title="Minimalizovat do Docku"
                  onClick={() => setIsMinimized(true)}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#febc2e] shadow-inner transition hover:brightness-110"
                >
                  <span className="text-[10px] font-bold leading-none text-black/65 opacity-0 transition group-hover:opacity-100">
                    −
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={
                    isMaximized
                      ? 'Ukončit režim celé obrazovky'
                      : 'Zvětšit okno terminálu na celou obrazovku'
                  }
                  title={isMaximized ? 'Standardní velikost' : 'Celá obrazovka'}
                  onClick={() => setIsMaximized((v) => !v)}
                  className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28c840] shadow-inner transition hover:brightness-110"
                >
                  <span className="text-[9px] font-bold leading-none text-black/65 opacity-0 transition group-hover:opacity-100">
                    {isMaximized ? '↙' : '+'}
                  </span>
                </button>
              </div>

              {/* Center Authentic macOS Window Title */}
              <div className="flex min-w-0 items-center gap-2 truncate font-mono text-xs text-[var(--fg-secondary)]">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--term-path)]" />
                <span className="truncate font-medium text-[var(--fg-primary)]">
                  {PROFILE.username}@{PROFILE.hostname}: ~/netsec-portfolio
                </span>
                <span className="hidden text-[var(--fg-muted)] md:inline">
                  — -zsh — 142×44
                </span>
              </div>

              {/* Right Titlebar Controls: Profile Swatches + Direct Email Copy */}
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1.5 rounded-full border px-2 py-1 sm:flex"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {TERMINAL_PROFILES.map((tp) => {
                    const active = tp.id === profile;
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        aria-label={`Přepnout profil na ${tp.label}`}
                        title={tp.label}
                        onClick={() => setProfile(tp.id)}
                        className={`h-3 w-3 rounded-full transition-transform ${
                          active
                            ? 'scale-125 ring-2 ring-[var(--fg-primary)] ring-offset-1 ring-offset-transparent'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        style={{ background: tp.swatch }}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="hidden items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)] lg:inline-flex"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {copiedEmail ? (
                    <Check className="h-3 w-3 text-[var(--term-prompt)]" />
                  ) : (
                    <Copy className="h-3 w-3 text-[var(--term-path)]" />
                  )}
                  <span>{copiedEmail ? 'Zkopírováno ✓' : PROFILE.email}</span>
                </button>

                <button
                  type="button"
                  aria-label={isMaximized ? 'Zmenšit okno' : 'Maximalizovat okno'}
                  onClick={() => setIsMaximized((v) => !v)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--fg-secondary)] transition hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)] sm:hidden"
                >
                  {isMaximized ? (
                    <Minimize2 className="h-3.5 w-3.5" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* macOS TERMINAL TAB BAR */}
            <div
              role="tablist"
              aria-label="Karty terminálu"
              className="no-scrollbar flex shrink-0 items-center gap-1 overflow-x-auto border-b px-2 py-1.5"
              style={{
                background: 'var(--tabbar-bg)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {TABS.map((tab, index) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition"
                    style={{
                      background: active ? 'var(--tab-active-bg)' : 'transparent',
                      borderColor: active
                        ? 'var(--border-strong)'
                        : 'transparent',
                      color: active
                        ? 'var(--fg-primary)'
                        : 'var(--fg-secondary)',
                    }}
                  >
                    <span className="text-[10px] text-[var(--term-path)]">
                      {index + 1}:
                    </span>
                    <span className="hidden sm:inline">{tab.title}</span>
                    <span className="sm:hidden">{tab.shortTitle}</span>
                  </button>
                );
              })}
            </div>

            {/* ==============================================================
                ACTIVE TAB BODY
                ============================================================== */}
            <div className="terminal-surface flex min-h-0 flex-1 flex-col">
              {activeTab === 'terminal' && (
                <>
                  {/* Scrollback Stream */}
                  <div
                    ref={scrollRef}
                    onClick={() => {
                      if (window.getSelection()?.toString()) return;
                      inputRef.current?.focus();
                    }}
                    className="terminal-scroll flex-1 overflow-y-auto px-4 py-4 font-mono text-xs leading-relaxed sm:px-6 sm:py-5 sm:text-[13px]"
                  >
                    {/* Login banner */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--fg-muted)]">
                      <span>
                        Last login: {formatCzechClock(now)} on ttys001 (Zero Trust SSH · mTLS verified)
                      </span>
                      <span className="text-[var(--term-prompt)]">
                        ● ENCRYPTED SESSION
                      </span>
                    </div>

                    {/* Apple Fastfetch / Neofetch Giant Hero Card */}
                    {showBootCard && (
                      <div
                        className="mb-6 rounded-2xl border p-4 sm:p-6"
                        style={{
                          background: 'var(--surface-card)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                          {/* Left: Apple-Terminal NetSec Crest + ANSI Palette */}
                          <div className="flex flex-col items-start gap-4 lg:col-span-4">
                            <div
                              className="w-full rounded-xl border p-4"
                              style={{
                                background: 'var(--terminal-bg)',
                                borderColor: 'var(--border-subtle)',
                              }}
                            >
                              <pre
                                aria-hidden="true"
                                className="overflow-x-auto text-[11px] leading-tight text-[var(--term-path)] sm:text-xs"
                              >{`  ╭────────────────────────╮
  │  ▄▄▄  ▄  ▄  NETSEC OS  │
  │  █▄▀  █▄▄█  [ZERO-T]   │
  │  █ ▀▄ █  █  PRG-CORE   │
  ╰────────────────────────╯
    ▸ BGP · OSPF · VLAN
    ▸ WireGuard · NGFW HA
    ▸ SIEM · Suricata IPS`}</pre>
                              <div className="mt-3 flex items-center gap-1.5">
                                {[
                                  '#ff5f57',
                                  '#febc2e',
                                  '#28c840',
                                  '#38bdf8',
                                  '#818cf8',
                                  '#a78bfa',
                                  '#34d399',
                                  '#f8fafc',
                                ].map((c) => (
                                  <span
                                    key={c}
                                    className="h-3 flex-1 rounded-sm"
                                    style={{ background: c }}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Right: Fastfetch Key-Value Engineer Summary */}
                          <div className="space-y-3 lg:col-span-8">
                            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-2.5"
                              style={{ borderColor: 'var(--border-subtle)' }}
                            >
                              <div>
                                <p className="text-xs font-semibold text-[var(--term-prompt)]">
                                  {PROFILE.username}@{PROFILE.hostname}
                                </p>
                                <h1 className="mt-0.5 font-sans text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
                                  {PROFILE.name}
                                </h1>
                              </div>
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] text-[var(--term-prompt)]"
                                style={{
                                  background: 'var(--term-emerald-soft)',
                                  borderColor: 'var(--border-subtle)',
                                }}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                {PROFILE.availability}
                              </span>
                            </div>

                            <p className="font-sans text-sm leading-relaxed text-[var(--fg-secondary)]">
                              {PROFILE.bio}
                            </p>

                            <dl className="grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
                              <div className="flex gap-2">
                                <dt className="shrink-0 font-semibold text-[var(--term-path)]">
                                  Role:
                                </dt>
                                <dd className="text-[var(--fg-primary)]">
                                  {PROFILE.role}
                                </dd>
                              </div>
                              <div className="flex gap-2">
                                <dt className="shrink-0 font-semibold text-[var(--term-path)]">
                                  OS:
                                </dt>
                                <dd className="text-[var(--fg-primary)]">
                                  {PROFILE.osVersion}
                                </dd>
                              </div>
                              <div className="flex gap-2">
                                <dt className="shrink-0 font-semibold text-[var(--term-path)]">
                                  SLA:
                                </dt>
                                <dd className="text-[var(--term-prompt)]">
                                  {PROFILE.uptimeSla}
                                </dd>
                              </div>
                              <div className="flex gap-2">
                                <dt className="shrink-0 font-semibold text-[var(--term-path)]">
                                  Node:
                                </dt>
                                <dd className="text-[var(--fg-primary)]">
                                  {PROFILE.location}
                                </dd>
                              </div>
                              <div className="flex gap-2 sm:col-span-2">
                                <dt className="shrink-0 font-semibold text-[var(--term-path)]">
                                  Stack:
                                </dt>
                                <dd className="text-[var(--fg-secondary)]">
                                  BGP/OSPF · Zero Trust · WireGuard · Fortinet/MikroTik · Suricata SIEM · Linux Hardening · Ansible
                                </dd>
                              </div>
                            </dl>

                            {/* Direct Action Pills inside Hero */}
                            <div className="flex flex-wrap items-center gap-2 pt-1 font-sans">
                              <button
                                type="button"
                                onClick={() => setActiveTab('projects')}
                                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-95"
                                style={{
                                  background:
                                    'linear-gradient(135deg, var(--term-accent), var(--term-prompt))',
                                }}
                              >
                                <FolderCode className="h-3.5 w-3.5" />
                                Prozkoumat projekty
                              </button>

                              <button
                                type="button"
                                onClick={() => setActiveTab('topology')}
                                className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
                                style={{ borderColor: 'var(--border-strong)' }}
                              >
                                <Network className="h-3.5 w-3.5 text-[var(--term-path)]" />
                                Živá topologie sítě
                              </button>

                              <button
                                type="button"
                                onClick={copyEmail}
                                className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
                                style={{
                                  background: 'var(--terminal-bg)',
                                  borderColor: 'var(--border-subtle)',
                                }}
                              >
                                {copiedEmail ? (
                                  <Check className="h-3.5 w-3.5 text-[var(--term-prompt)]" />
                                ) : (
                                  <Copy className="h-3.5 w-3.5 text-[var(--term-path)]" />
                                )}
                                {copiedEmail ? 'Zkopírováno ✓' : PROFILE.email}
                              </button>

                              <a
                                href={PROFILE.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-xs text-[var(--fg-secondary)] transition hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)]"
                                style={{ borderColor: 'var(--border-subtle)' }}
                              >
                                {PROFILE.githubHandle}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Command History Output Stream */}
                    <div className="space-y-4">
                      {entries.map((entry) => (
                        <div key={entry.id} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-[var(--term-prompt)]">
                                {PROFILE.username}@{PROFILE.hostname}
                              </span>
                              <span className="text-[var(--term-path)]">
                                ~/portfolio
                              </span>
                              <span className="text-[var(--term-purple)]">
                                git:(main)
                              </span>
                              <span className="text-[var(--fg-muted)]">%</span>
                              <span className="font-semibold text-[var(--fg-primary)]">
                                {entry.command}
                              </span>
                            </div>
                            <span className="text-[10px] text-[var(--fg-muted)]">
                              {entry.timestamp}
                            </span>
                          </div>

                          {entry.lines && (
                            <div className="space-y-0.5 pl-3 border-l-2 border-[var(--border-subtle)]">
                              {entry.lines.map((line, i) => (
                                <div
                                  key={i}
                                  className={`whitespace-pre-wrap break-words ${toneClass(
                                    line.tone
                                  )}`}
                                >
                                  {line.text}
                                </div>
                              ))}
                            </div>
                          )}

                          {entry.custom && (
                            <div className="pl-3 border-l-2 border-[var(--border-subtle)]">
                              {entry.custom}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pinned Quick-Run Command Bar + Interactive Prompt */}
                  <div
                    className="shrink-0 border-t px-3.5 py-2.5 sm:px-5 sm:py-3"
                    style={{
                      background: 'var(--titlebar-bg)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {/* Clickable Quick Command Chips */}
                    <div className="no-scrollbar mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                        Rychlé příkazy:
                      </span>
                      {QUICK_COMMANDS.map((item) => (
                        <button
                          key={item.cmd}
                          type="button"
                          onClick={() => executeCommand(item.cmd)}
                          className="shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)] transition hover:border-[var(--term-path)] hover:bg-[var(--term-accent-soft)] hover:text-[var(--fg-primary)]"
                          style={{
                            background: 'var(--terminal-bg)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    {/* Interactive ZSH Input Line */}
                    <form
                      onSubmit={handlePromptSubmit}
                      className="flex items-center gap-2 font-mono text-xs sm:text-sm"
                    >
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-semibold text-[var(--term-prompt)]">
                          {PROFILE.username}@{PROFILE.hostname}
                        </span>
                        <span className="hidden text-[var(--term-path)] sm:inline">
                          ~/portfolio
                        </span>
                        <span className="hidden text-[var(--term-purple)] md:inline">
                          git:(main)
                        </span>
                        <span className="font-bold text-[var(--fg-muted)]">%</span>
                      </div>

                      <div className="relative flex flex-1 items-center">
                        <label htmlFor="rh-terminal-input" className="sr-only">
                          Zadat příkaz do terminálu
                        </label>
                        <input
                          id="rh-terminal-input"
                          ref={inputRef}
                          type="text"
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          onKeyDown={handlePromptKeyDown}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          placeholder='Napiš příkaz (např. "help", "ping 1.1.1.1", "wg show", "projects")...'
                          className="w-full bg-transparent text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
                        />
                        {tabCompletionHint && (
                          <span className="pointer-events-none hidden shrink-0 rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--fg-muted)] sm:inline">
                            Tab → {tabCompletionHint}
                          </span>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold text-[var(--fg-primary)] transition hover:bg-[var(--term-accent-soft)]"
                        style={{
                          background: 'var(--surface-card)',
                          borderColor: 'var(--border-strong)',
                        }}
                      >
                        Spustit ↵
                      </button>
                    </form>
                  </div>
                </>
              )}

              {activeTab === 'topology' && (
                <div className="terminal-scroll flex-1 overflow-y-auto">
                  <TopologyUtilityView onRunCommand={executeCommand} />
                </div>
              )}

              {activeTab === 'projects' && (
                <div className="terminal-scroll flex-1 overflow-y-auto">
                  <ProjectsExplorerView
                    initialProjectId={selectedProjectId}
                    onRunCommand={executeCommand}
                  />
                </div>
              )}

              {activeTab === 'sysinfo' && (
                <div className="terminal-scroll flex-1 overflow-y-auto">
                  <SystemSpecsView
                    onRunCommand={executeCommand}
                    onSwitchTab={(tab) => setActiveTab(tab)}
                  />
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="terminal-scroll flex-1 overflow-y-auto">
                  <ContactTerminalView
                    copiedEmail={copiedEmail}
                    onCopyEmail={copyEmail}
                    onRunCommand={executeCommand}
                  />
                </div>
              )}
            </div>
          </motion.section>
        )}
      </main>

      {/* ====================================================================
          BOTTOM FLOATING macOS DOCK
          ==================================================================== */}
      <footer className="z-30 flex justify-center px-3 pb-3 pt-1">
        <nav
          aria-label="macOS Dock"
          className="macos-dock flex items-center gap-1.5 rounded-2xl px-2.5 py-2 sm:gap-2 sm:px-3"
        >
          {[
            {
              id: 'terminal' as TabId,
              label: 'Terminál (zsh)',
              icon: Terminal,
              accent: 'from-emerald-500/25 to-sky-500/25 text-[var(--term-prompt)]',
            },
            {
              id: 'topology' as TabId,
              label: 'Síťová topologie',
              icon: Network,
              accent: 'from-sky-500/25 to-indigo-500/25 text-[var(--term-path)]',
            },
            {
              id: 'projects' as TabId,
              label: 'Projekty (~/cases)',
              icon: FolderCode,
              accent: 'from-violet-500/25 to-sky-500/25 text-[var(--term-purple)]',
            },
            {
              id: 'sysinfo' as TabId,
              label: 'Arzenál & Praxe',
              icon: Cpu,
              accent: 'from-amber-500/25 to-emerald-500/25 text-[var(--term-warn)]',
            },
            {
              id: 'contact' as TabId,
              label: 'Kontakt & E-mail',
              icon: Mail,
              accent: 'from-emerald-500/25 to-teal-500/25 text-[var(--term-prompt)]',
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = !isMinimized && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                title={item.label}
                onClick={() => {
                  setIsMinimized(false);
                  setActiveTab(item.id);
                }}
                className={`group relative flex h-10 w-10 items-center justify-center rounded-xl border bg-gradient-to-br transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 sm:h-11 sm:w-11 ${item.accent}`}
                style={{
                  borderColor: active
                    ? 'var(--term-path)'
                    : 'var(--border-subtle)',
                }}
              >
                <Icon className="h-5 w-5" />
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-[var(--term-path)]"
                  />
                )}
              </button>
            );
          })}

          <span
            aria-hidden="true"
            className="mx-1 h-7 w-px bg-[var(--border-strong)]"
          />

          <button
            type="button"
            aria-label="Otevřít Spotlight vyhledávání"
            title="Spotlight (Ctrl+K / ⌘K)"
            onClick={() => {
              setSpotlightOpen(true);
              setSpotlightQuery('');
              setSpotlightSelected(0);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border text-[var(--fg-secondary)] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 hover:text-[var(--fg-primary)] sm:h-11 sm:w-11"
            style={{
              background: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Command className="h-4 w-4" />
          </button>

          <button
            type="button"
            aria-label="Přepnout profil vzhledu Terminálu"
            title={`Profil: ${activeProfileMeta.label} (klikni pro změnu)`}
            onClick={cycleProfile}
            className="flex h-10 w-10 items-center justify-center rounded-xl border text-[var(--fg-secondary)] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 hover:text-[var(--fg-primary)] sm:h-11 sm:w-11"
            style={{
              background: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <Palette className="h-4 w-4" />
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profil @xiffy1"
            title="GitHub @xiffy1"
            className="flex h-10 w-10 items-center justify-center rounded-xl border text-[var(--fg-secondary)] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-110 hover:text-[var(--fg-primary)] sm:h-11 sm:w-11"
            style={{
              background: 'var(--surface-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </nav>
      </footer>

      {/* ====================================================================
          APPLE SPOTLIGHT OVERLAY (⌘K / Ctrl+K)
          ==================================================================== */}
      <AnimatePresence>
        {spotlightOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpotlightOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-sm sm:pt-28"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Spotlight vyhledávání"
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="macos-glass w-full max-w-xl overflow-hidden rounded-2xl"
            >
              <div
                className="flex items-center gap-3 border-b px-4 py-3.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <Search className="h-4 w-4 shrink-0 text-[var(--term-path)]" />
                <label htmlFor="rh-spotlight-input" className="sr-only">
                  Hledat příkaz, projekt nebo kartu
                </label>
                <input
                  id="rh-spotlight-input"
                  ref={spotlightInputRef}
                  type="text"
                  value={spotlightQuery}
                  onChange={(e) => {
                    setSpotlightQuery(e.target.value);
                    setSpotlightSelected(0);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setSpotlightSelected((s) =>
                        filteredSpotlight.length
                          ? (s + 1) % filteredSpotlight.length
                          : 0
                      );
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setSpotlightSelected((s) =>
                        filteredSpotlight.length
                          ? (s - 1 + filteredSpotlight.length) %
                            filteredSpotlight.length
                          : 0
                      );
                    } else if (e.key === 'Enter' && filteredSpotlight[spotlightSelected]) {
                      e.preventDefault();
                      filteredSpotlight[spotlightSelected].run();
                      setSpotlightOpen(false);
                    }
                  }}
                  placeholder="Spotlight — hledat příkaz, projekt, topologii nebo motiv..."
                  className="w-full bg-transparent text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Zavřít Spotlight"
                  onClick={() => setSpotlightOpen(false)}
                  className="rounded-md p-1 text-[var(--fg-muted)] hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="terminal-scroll max-h-80 overflow-y-auto p-2">
                {filteredSpotlight.length === 0 ? (
                  <p className="px-4 py-8 text-center text-xs text-[var(--fg-muted)]">
                    Nic nenalezeno. Zkus třeba „ping“, „wireguard“, „projekty“ nebo „frost“.
                  </p>
                ) : (
                  filteredSpotlight.map((action, idx) => {
                    const active = idx === spotlightSelected;
                    return (
                      <button
                        key={action.id}
                        type="button"
                        onMouseEnter={() => setSpotlightSelected(idx)}
                        onClick={() => {
                          action.run();
                          setSpotlightOpen(false);
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition"
                        style={{
                          background: active
                            ? 'var(--term-accent-soft)'
                            : 'transparent',
                        }}
                      >
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-semibold text-[var(--fg-primary)]">
                            {action.title}
                          </p>
                          <p className="truncate text-[11px] text-[var(--fg-secondary)]">
                            {action.subtitle}
                          </p>
                        </div>
                        <span className="shrink-0 rounded border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] text-[var(--fg-muted)]">
                          {action.group}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
