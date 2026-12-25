import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { Check, Sparkles, Terminal, Zap } from 'lucide-react';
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

interface PlaygroundProps {
  accent: AccentId;
  onChangeAccent: (id: AccentId) => void;
}

export function InteractivePlaygroundMockup({ accent, onChangeAccent }: PlaygroundProps) {
  const [activeTab, setActiveTab] = useState<'ui' | 'motion' | 'tokens'>('ui');
  const [glassEnabled, setGlassEnabled] = useState(true);
  const [springBoost, setSpringBoost] = useState(true);

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/90 shadow-inner dark:border-white/10 dark:bg-[#09090f]/90">
      <div className="flex items-center justify-between border-b border-zinc-200/80 px-3.5 py-2.5 dark:border-white/[0.08]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-zinc-200/70 p-0.5 text-[11px] font-medium dark:bg-white/[0.06]">
          {(['ui', 'motion', 'tokens'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`relative rounded-full px-2.5 py-1 capitalize transition-colors ${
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
                {tab === 'ui' ? 'Vzhled' : tab === 'motion' ? 'Motion' : 'Tokeny'}
              </span>
            </button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-zinc-400">live.tsx</span>
      </div>

      <div className="p-4">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Živý barevný akcent webu
          </span>
          <div className="flex items-center gap-2">
            {ACCENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Přepnout akcent na ${item.label}`}
                onClick={() => onChangeAccent(item.id)}
                className={`relative flex h-6 w-6 items-center justify-center rounded-full transition-transform hover:scale-110 ${
                  accent === item.id ? 'ring-2 ring-zinc-900 ring-offset-2 ring-offset-zinc-50 dark:ring-white dark:ring-offset-[#09090f]' : ''
                }`}
                style={{ background: item.swatch }}
              >
                {accent === item.id && <Check className="h-3 w-3 text-white drop-shadow" />}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'ui' && (
          <div className="grid gap-2.5 sm:grid-cols-2">
            <div
              className={`rounded-xl border p-3 transition-all duration-300 ${
                glassEnabled
                  ? 'border-white/15 bg-gradient-to-br from-[var(--accent-soft)] to-transparent shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]'
                  : 'border-zinc-200 bg-white dark:border-white/5 dark:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white">Skleněná hloubka</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={glassEnabled}
                  aria-label="Přepnout skleněný efekt"
                  onClick={() => setGlassEnabled((v) => !v)}
                  className="relative h-5 w-9 rounded-full transition-colors"
                  style={{ backgroundColor: glassEnabled ? 'var(--accent-1)' : 'rgba(113,113,122,0.35)' }}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 30 }}
                    className={`block h-3.5 w-3.5 rounded-full bg-white shadow ${glassEnabled ? 'ml-[18px]' : 'ml-[3px]'}`}
                  />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                Specular horní hrana + jemná ambientní záře.
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200/80 bg-white/80 p-3 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900 dark:text-white">Pružinová odezva</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={springBoost}
                  aria-label="Přepnout pružinovou odezvu"
                  onClick={() => setSpringBoost((v) => !v)}
                  className="relative h-5 w-9 rounded-full transition-colors"
                  style={{ backgroundColor: springBoost ? 'var(--accent-2)' : 'rgba(113,113,122,0.35)' }}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 30 }}
                    className={`block h-3.5 w-3.5 rounded-full bg-white shadow ${springBoost ? 'ml-[18px]' : 'ml-[3px]'}`}
                  />
                </button>
              </div>
              <div className="mt-2 flex items-center gap-1.5">
                <motion.span
                  animate={{ scale: springBoost ? [1, 1.08, 1] : 1 }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-white"
                  style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
                >
                  <Sparkles className="h-2.5 w-2.5" /> Aktivní
                </motion.span>
                <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                  {springBoost ? 'stiffness: 420' : 'linear'}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'motion' && (
          <div className="rounded-xl border border-zinc-200/80 bg-white/80 p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>spring(420, 32)</span>
              <span className="text-emerald-500">60 / 120 fps</span>
            </div>
            <div className="relative flex h-12 items-center overflow-hidden rounded-lg bg-zinc-100 px-3 dark:bg-black/40">
              <motion.div
                animate={{ x: [0, 150, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-7 w-24 items-center justify-center rounded-md text-[11px] font-semibold text-white shadow-lg"
                style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
              >
                Motion 12
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'tokens' && (
          <div className="rounded-xl border border-zinc-200/80 bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-300 dark:border-white/10">
            <div>
              <span className="text-zinc-500">--accent-primary:</span>{' '}
              <span style={{ color: 'var(--accent-1)' }}>var(--accent-1)</span>;
            </div>
            <div>
              <span className="text-zinc-500">--surface-glass:</span> rgba(255, 255, 255, 0.035);
            </div>
            <div>
              <span className="text-zinc-500">--border-specular:</span> inset 0 1px 0 rgba(255,255,255,.12);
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
    <div className="relative mt-4 flex h-44 flex-col items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/90 dark:border-white/[0.08] dark:bg-[#08080e]">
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
        <circle cx="160" cy="90" r="78" fill="url(#radar-glow)" />
        <circle cx="160" cy="90" r="28" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
        <circle cx="160" cy="90" r="54" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="160" cy="90" r="82" fill="none" stroke="currentColor" strokeOpacity="0.08" />
        <line x1="20" y1="90" x2="300" y2="90" stroke="currentColor" strokeOpacity="0.07" />
        <line x1="160" y1="8" x2="160" y2="172" stroke="currentColor" strokeOpacity="0.07" />
      </svg>

      <div className="relative z-10 flex flex-col items-center">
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

export function SpringPhysicsVisual() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50/90 p-4 dark:border-white/[0.08] dark:bg-[#08080e]">
      <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
        <span className="inline-flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5" style={{ color: 'var(--accent-1)' }} />
          Frame Budget: 8.3 ms
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          120 FPS READY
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
          d="M 8 78 C 58 78, 72 14, 128 18 C 184 22, 198 62, 248 44 C 292 28, 326 36, 412 36 L 412 94 L 8 94 Z"
          fill="url(#wave-fill)"
        />
        <motion.path
          d="M 8 78 C 58 78, 72 14, 128 18 C 184 22, 198 62, 248 44 C 292 28, 326 36, 412 36"
          fill="none"
          stroke="url(#wave-stroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.25, opacity: 0.7 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle cx="128" cy="18" r="4" fill="var(--accent-1)" />
        <circle cx="248" cy="44" r="4" fill="var(--accent-2)" />
        <circle cx="412" cy="36" r="4" fill="var(--accent-3)" />
      </svg>
    </div>
  );
}

export function ProjectMockup({ type }: { type: ProjectItem['mockupType'] }) {
  if (type === 'lumina') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080810] p-4 shadow-inner">
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-30 blur-3xl"
          style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
        />
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">lumina.tokens.css</span>
        </div>
        <div className="mt-3.5 grid grid-cols-12 gap-2.5">
          <div className="col-span-5 rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] font-medium text-zinc-400">Paleta</div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="h-7 rounded-md bg-indigo-500 shadow-[0_0_16px_rgba(99,102,241,0.45)]" />
              <div className="h-7 rounded-md bg-purple-500" />
              <div className="h-7 rounded-md bg-sky-400" />
              <div className="h-7 rounded-md border border-white/15 bg-zinc-900" />
            </div>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
            <div>
              <span className="font-mono text-[10px] text-indigo-300">Aa / Display</span>
              <div className="mt-1 text-base font-bold tracking-tight text-white">Lumina UI 4.0</div>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <span
                className="rounded-lg px-2.5 py-1 text-[10px] font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))' }}
              >
                Primary CTA
              </span>
              <span className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300">
                Ghost
              </span>
            </div>
          </div>
          <div className="col-span-12 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="font-mono text-[10px] text-zinc-400">42 komponent · WCAG AAA</span>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
              v4.2 stable
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pulse') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#070a10] p-4 shadow-inner">
        <div className="pointer-events-none absolute -left-8 bottom-0 h-36 w-36 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">Live Telemetry</div>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-xl font-bold tabular-nums text-white">98.4%</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-400">
                +14.2%
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-zinc-300">
            ⌘K Search
          </div>
        </div>
        <svg viewBox="0 0 340 105" className="mt-3 h-28 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pulse-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 4 86 Q 42 74, 72 62 T 142 52 T 212 30 T 278 36 T 336 12 L 336 102 L 4 102 Z"
            fill="url(#pulse-area)"
          />
          <path
            d="M 4 86 Q 42 74, 72 62 T 142 52 T 212 30 T 278 36 T 336 12"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="212" cy="30" r="4" fill="#fff" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="336" cy="12" r="4.5" fill="#38bdf8" />
        </svg>
        <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span className="text-sky-400">NYNÍ</span>
        </div>
      </div>
    );
  }

  if (type === 'atelier') {
    return (
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#141118] via-[#0c0a10] to-[#08080c] p-5 shadow-inner">
        <div className="pointer-events-none absolute right-4 top-4 h-32 w-32 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
          <span>ISSUE 09</span>
          <span>ATELIER PRG</span>
        </div>
        <div className="mt-5">
          <div className="font-serif text-3xl italic leading-none text-white">Forma &amp; Světlo</div>
          <p className="mt-2 max-w-[230px] text-[11px] leading-relaxed text-zinc-400">
            Redakční digitální prostor pro architekturu, typografii a moderní vizuální kulturu.
          </p>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="h-12 rounded-lg border border-white/10 bg-gradient-to-tr from-amber-500/25 to-rose-500/10" />
          <div className="h-12 rounded-lg border border-white/10 bg-white/[0.05]" />
          <div className="h-12 rounded-lg border border-white/10 bg-gradient-to-tr from-indigo-500/20 to-white/5" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07070c] p-4 shadow-inner">
      <div
        className="pointer-events-none absolute -bottom-10 right-0 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-3))' }}
      />
      <div className="flex items-center gap-2 border-b border-white/10 pb-2.5 font-mono text-[10px] text-zinc-400">
        <Terminal className="h-3.5 w-3.5 text-emerald-400" />
        <span>xiffy1/xajf — main</span>
        <span className="ml-auto rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
          Deployed ✓
        </span>
      </div>
      <div className="mt-3 space-y-1.5 font-mono text-[11px] leading-relaxed">
        <div className="text-zinc-500">$ npm run build</div>
        <div className="text-zinc-300">
          <span className="text-indigo-400">vite v6</span> building for production...
        </div>
        <div className="text-zinc-300">
          ✓ React 19 + Tailwind CSS v4 + Motion
        </div>
        <div className="text-emerald-400">✓ Published → xiffy1.github.io/xajf</div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {['React 19', 'TypeScript', 'Tailwind v4', 'Actions'].map((pill) => (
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
