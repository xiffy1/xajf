import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { Activity, Check, Lock, ShieldCheck, Terminal } from 'lucide-react';
import { ACCENTS, type AccentId, type ProjectItem } from '../data/portfolio';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function SpotlightCard({ children, className = '', onClick }: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handleMouseLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
  }

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, var(--accent-glow), transparent 72%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/80 shadow-[0_12px_40px_-16px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-300 hover:border-zinc-300 dark:border-white/[0.09] dark:bg-white/[0.03] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_20px_50px_-24px_rgba(0,0,0,0.85)] dark:hover:border-white/[0.18] ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface NetSecConsoleProps {
  accent: AccentId;
  onChangeAccent: (id: AccentId) => void;
}

export function InteractiveNetSecConsole({ accent, onChangeAccent }: NetSecConsoleProps) {
  const [activeTab, setActiveTab] = useState<'firewall' | 'topology' | 'rules'>('firewall');
  const [zeroTrust, setZeroTrust] = useState(true);
  const [idsActive, setIdsActive] = useState(true);

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/90 shadow-inner dark:border-white/10 dark:bg-[#070a10]/95">
      <div className="flex items-center justify-between border-b border-zinc-200/80 px-3.5 py-2.5 dark:border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-zinc-200/70 p-0.5 text-[11px] font-medium dark:bg-white/[0.06]">
          {(['firewall', 'topology', 'rules'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative rounded-full px-2.5 py-1 transition-colors ${
                activeTab === tab
                  ? 'text-zinc-950 dark:text-white'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {activeTab === tab && (
                <motion.span
                  layoutId="bento-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-white shadow-sm dark:bg-white/15"
                />
              )}
              <span className="relative z-10">
                {tab === 'firewall' ? 'Firewall' : tab === 'topology' ? 'Topologie' : 'Pravidla'}
              </span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-zinc-400">secops.sh</span>
      </div>

      <div className="p-4">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Barevný profil konzole
          </span>
          <div className="flex items-center gap-2">
            {ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Přepnout akcent na ${item.label}`}
                onClick={() => onChangeAccent(item.id)}
                className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-transform hover:scale-110 ${
                  accent === item.id
                    ? 'ring-2 ring-zinc-900 ring-offset-2 ring-offset-zinc-50 dark:ring-white dark:ring-offset-[#070a10]'
                    : ''
                }`}
                style={{ background: item.swatch }}
              >
                {accent === item.id && <Check className="h-3 w-3 text-white drop-shadow" />}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'firewall' && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div
              className={`rounded-xl border p-3 transition-all duration-300 ${
                zeroTrust
                  ? 'border-white/15 bg-gradient-to-br from-[var(--accent-soft)] to-transparent shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]'
                  : 'border-zinc-200 bg-white dark:border-white/5 dark:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white">Zero Trust &amp; mTLS</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={zeroTrust}
                  aria-label="Přepnout Zero Trust mTLS"
                  onClick={() => setZeroTrust((v) => !v)}
                  className="relative h-5 w-9 rounded-full transition-colors"
                  style={{ backgroundColor: zeroTrust ? 'var(--accent-1)' : 'rgba(113,113,122,0.35)' }}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 30 }}
                    className={`block h-3.5 w-3.5 rounded-full bg-white shadow ${zeroTrust ? 'ml-[18px]' : 'ml-[3px]'}`}
                  />
                </button>
              </div>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                {zeroTrust ? 'AES-256-GCM · WireGuard vynuceno' : 'Standardní perimetrový režim'}
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 bg-white/80 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white">IDS / IPS Inspekce</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={idsActive}
                  aria-label="Přepnout IDS/IPS inspekci"
                  onClick={() => setIdsActive((v) => !v)}
                  className="relative h-5 w-9 rounded-full transition-colors"
                  style={{ backgroundColor: idsActive ? 'var(--accent-2)' : 'rgba(113,113,122,0.35)' }}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 30 }}
                    className={`block h-3.5 w-3.5 rounded-full bg-white shadow ${idsActive ? 'ml-[18px]' : 'ml-[3px]'}`}
                  />
                </button>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <motion.span
                  animate={{ scale: idsActive ? [1, 1.06, 1] : 1 }}
                  transition={{ duration: 1.9, repeat: Infinity }}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                >
                  <ShieldCheck className="h-2.5 w-2.5" /> {idsActive ? 'Štít aktivní' : 'Pozastaveno'}
                </motion.span>
                <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  {idsActive ? 'L3–L7 · 0 průniků' : 'pouze audit'}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'topology' && (
          <div className="rounded-xl border border-zinc-200/80 bg-white/80 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
              <span>ENCRYPTED PACKET FLOW</span>
              <span className="text-emerald-500">BGP + WireGuard UP</span>
            </div>
            <div className="grid grid-cols-3 items-center gap-2 text-center font-mono text-[10px]">
              <div className="rounded-lg border border-zinc-200 bg-zinc-100/80 px-2 py-2 text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                WAN Edge
              </div>
              <div
                className="rounded-lg px-2 py-2 font-semibold text-white shadow-md"
                style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
              >
                NGFW HA
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-2 text-emerald-700 dark:text-emerald-300">
                VLAN 10/20/99
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-300 dark:border-white/10">
            <div>
              <span className="text-zinc-500">chain</span>{' '}
              <span style={{ color: 'var(--accent-1)' }}>forward</span> {'{ policy drop; }'}
            </div>
            <div>
              <span className="text-emerald-400">accept</span> ct state established,related
            </div>
            <div>
              <span className="text-emerald-400">accept</span> iif &quot;wg0&quot; tcp dport {'{ 443, 22 }'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function PragueRadarVisual() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('cs-CZ', {
          timeZone: 'Europe/Prague',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('12:00:00');
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative mt-4 flex h-44 flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/90 dark:border-white/[0.08] dark:bg-[#070a10]">
      <div className="absolute left-3.5 top-2.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
        NOC / SOC NODE
      </div>
      <div className="absolute right-3.5 top-2.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
        UPTIME 99.99%
      </div>
      <svg
        viewBox="0 0 320 180"
        className="absolute inset-0 h-full w-full opacity-75"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="radar-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="94" r="76" fill="url(#radar-glow)" />
        <circle cx="160" cy="94" r="28" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
        <circle cx="160" cy="94" r="54" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="160" cy="94" r="80" fill="none" stroke="currentColor" strokeOpacity="0.08" />
        <line x1="20" y1="94" x2="300" y2="94" stroke="currentColor" strokeOpacity="0.07" />
        <line x1="160" y1="14" x2="160" y2="174" stroke="currentColor" strokeOpacity="0.07" />
      </svg>

      <div className="relative z-10 mt-3 flex flex-col items-center">
        <span className="relative flex h-4 w-4 items-center justify-center">
          <span
            className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
            style={{ backgroundColor: 'var(--accent-1)' }}
          />
          <span
            className="relative inline-flex h-2.5 w-2.5 rounded-full shadow-[0_0_16px_var(--accent-1)]"
            style={{ backgroundColor: 'var(--accent-1)' }}
          />
        </span>
        <div className="mt-3 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 font-mono text-xs font-semibold tabular-nums text-zinc-900 shadow-sm backdrop-blur dark:border-white/15 dark:bg-zinc-950/80 dark:text-white">
          PRG · {time || '--:--:--'} CET
        </div>
        <span className="mt-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
          50.0755° N · 14.4378° E
        </span>
      </div>
    </div>
  );
}

export function ThreatTelemetryVisual() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-white/[0.08] dark:bg-[#070a10]">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
          L3–L7 Inspekce · 10 Gbps Line-Rate
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          ZERO TRUST ACTIVE
        </span>
      </div>
      <svg viewBox="0 0 420 96" className="h-24 w-full" aria-hidden="true">
        <defs>
          <linearGradient id="wave-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-1)" />
            <stop offset="55%" stopColor="var(--accent-2)" />
            <stop offset="100%" stopColor="var(--accent-3)" />
          </linearGradient>
          <linearGradient id="wave-fill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 8 74 C 54 72, 74 22, 128 26 C 180 30, 202 58, 252 40 C 296 24, 336 32, 412 24 L 412 94 L 8 94 Z"
          fill="url(#wave-fill)"
        />
        <motion.path
          d="M 8 74 C 54 72, 74 22, 128 26 C 180 30, 202 58, 252 40 C 296 24, 336 32, 412 24"
          fill="none"
          stroke="url(#wave-stroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, opacity: 0.7 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle cx="128" cy="26" r="4" fill="var(--accent-1)" />
        <circle cx="252" cy="40" r="4" fill="var(--accent-2)" />
        <circle cx="412" cy="24" r="4" fill="var(--accent-3)" />
      </svg>
    </div>
  );
}

export function ProjectMockup({ type }: { type: ProjectItem['mockupType'] }) {
  if (type === 'ztna') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060910] p-4 shadow-inner">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-30 blur-3xl"
          style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
        />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-300">
            <Lock className="h-3 w-3" />
            <span>ztna-mesh.conf</span>
          </div>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            mTLS Verified
          </span>
        </div>
        <div className="mt-3.5 grid grid-cols-12 gap-2.5">
          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="font-mono text-[10px] text-zinc-400">PERIMETR HA</div>
            <div
              className="mt-2 rounded-lg px-2.5 py-2 text-center font-mono text-[11px] font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
            >
              NGFW Cluster
            </div>
            <div className="mt-2 font-mono text-[10px] text-emerald-400">● Active-Passive</div>
          </div>
          <div className="col-span-7 space-y-1.5">
            {[
              { vlan: 'VLAN 10', name: 'Core Servers', badge: 'DMZ' },
              { vlan: 'VLAN 20', name: 'Zero Trust Clients', badge: '802.1X' },
              { vlan: 'VLAN 99', name: 'Out-of-Band Mgmt', badge: 'WG VPN' },
            ].map((seg) => (
              <div
                key={seg.vlan}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px]"
              >
                <span className="text-zinc-200">
                  <span style={{ color: 'var(--accent-1)' }}>{seg.vlan}</span> · {seg.name}
                </span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] text-zinc-300">{seg.badge}</span>
              </div>
            ))}
          </div>
          <div className="col-span-12 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] text-zinc-400">
            <span>24 segmentů · BGP / OSPF failover</span>
            <span className="text-sky-300">99.99 % SLA</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'siem') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060a10] p-4 shadow-inner">
        <div className="pointer-events-none absolute -left-8 bottom-0 h-36 w-36 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">SIEM Live Telemetry</div>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-xl font-bold tabular-nums text-white">52.4k EPS</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                100% MITIGATED
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
            Suricata IPS
          </div>
        </div>
        <svg viewBox="0 0 340 82" className="mt-2 h-20 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="siem-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 68 Q 42 58, 72 48 T 142 40 T 212 18 T 278 28 T 336 10 L 336 80 L 4 80 Z"
            fill="url(#siem-area)"
          />
          <path
            d="M 4 68 Q 42 58, 72 48 T 142 40 T 212 18 T 278 28 T 336 10"
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="212" cy="18" r="3.5" fill="#fff" stroke="#06b6d4" strokeWidth="2" />
          <circle cx="336" cy="10" r="4" fill="#06b6d4" />
        </svg>
        <div className="mt-2 space-y-1 rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 font-mono text-[10px]">
          <div className="flex justify-between text-zinc-300">
            <span>
              <span className="text-emerald-400">[PASS]</span> TLS 1.3 mTLS handshake · core-gw
            </span>
            <span className="text-zinc-500">0.4ms</span>
          </div>
          <div className="flex justify-between text-zinc-300">
            <span>
              <span className="text-rose-400">[DROP]</span> Port scan 185.x.x.x → TCP/22
            </span>
            <span className="text-rose-400">BLOCKED</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'audit') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1218] via-[#080d14] to-[#06080d] p-4 shadow-inner">
        <div className="pointer-events-none absolute right-4 top-4 h-32 w-32 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          <span>hardening-audit.report</span>
          <span className="text-emerald-400">TLS 1.3 · GRADE A+</span>
        </div>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="font-mono text-[10px] text-zinc-400">CIS BENCHMARK</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-white">98 / 100</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="font-mono text-[10px] text-zinc-400">CRITICAL CVES</div>
            <div className="mt-1 text-2xl font-bold tabular-nums text-emerald-400">0 open</div>
          </div>
        </div>
        <div className="mt-3 space-y-2">
          {[
            { label: 'Perimetr & L7 WAF ochrana', pct: '99%' },
            { label: 'Linux Kernel & SSH Hardening', pct: '98%' },
            { label: 'PKI / mTLS & DNSSEC validace', pct: '100%' },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex justify-between font-mono text-[10px] text-zinc-300">
                <span>{row.label}</span>
                <span className="text-emerald-400">{row.pct}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: row.pct,
                    background: 'linear-gradient(90deg, var(--accent-1), var(--accent-3))',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#06080e] p-4 shadow-inner">
      <div
        className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-3))' }}
      />
      <div className="flex items-center gap-2 border-b border-white/10 pb-2.5 font-mono text-[10px] text-zinc-400">
        <Terminal className="h-3.5 w-3.5 text-emerald-400" />
        <span>ansible-playbook netsec-deploy.yml</span>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
          Drift: 0 ✓
        </span>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[11px] leading-relaxed">
        <div className="text-zinc-500">$ ansible-playbook -i inventory/prod site.yml</div>
        <div className="text-zinc-300">
          <span className="text-emerald-400">[OK]</span> core-rtr-01 : BGP peers &amp; ACL synced
        </div>
        <div className="text-zinc-300">
          <span className="text-emerald-400">[OK]</span> fw-edge-ha : Zero Trust ruleset applied
        </div>
        <div className="text-cyan-300">✓ Compliance check passed (0 unauthorized changes)</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {['Ansible', 'Python', 'nftables', 'GitOps'].map((pill) => (
          <span
            key={pill}
            className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}
