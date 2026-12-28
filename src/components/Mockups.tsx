import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  FolderCode,
  Globe,
  Lock,
  Mail,
  Network,
  Radio,
  Send,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import {
  EXPERIENCE,
  PROCESS_STEPS,
  PROFILE,
  PROJECTS,
  SKILL_DOMAINS,
  TOPOLOGY_NODES,
  type ConfigLine,
  type ProjectItem,
  type TabId,
} from '../data/portfolio';

function lineColor(kind: ConfigLine['kind']): string {
  switch (kind) {
    case 'ok':
      return 'text-[var(--term-prompt)]';
    case 'drop':
      return 'text-[var(--term-danger)]';
    case 'cmd':
      return 'text-[var(--term-path)]';
    case 'key':
      return 'text-[var(--fg-primary)]';
    case 'comment':
      return 'text-[var(--fg-muted)]';
    default:
      return 'text-[var(--fg-secondary)]';
  }
}

/* ==========================================================================
   TAB 2: Apple Network Utility & Interactive Zero Trust Topology
   ========================================================================== */
export function TopologyUtilityView({
  onRunCommand,
}: {
  onRunCommand: (cmd: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(TOPOLOGY_NODES[1].id);
  const [mtlsEnabled, setMtlsEnabled] = useState(true);
  const [idsEnabled, setIdsEnabled] = useState(true);
  const [ddosEnabled, setDdosEnabled] = useState(true);

  const selectedNode =
    TOPOLOGY_NODES.find((node) => node.id === selectedId) ?? TOPOLOGY_NODES[0];

  const perimeterNodes = TOPOLOGY_NODES.filter((n) => n.tier === 'perimeter');
  const coreNodes = TOPOLOGY_NODES.filter((n) => n.tier === 'core');
  const segmentNodes = TOPOLOGY_NODES.filter((n) => n.tier === 'segments');

  const protectionScore =
    70 + (mtlsEnabled ? 10 : 0) + (idsEnabled ? 10 : 0) + (ddosEnabled ? 10 : 0);

  return (
    <div className="flex h-full flex-col gap-5 p-4 sm:p-6">
      {/* Apple Network Utility Top Telemetry Strip */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 lg:col-span-7"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border"
              style={{
                background: 'var(--term-accent-soft)',
                borderColor: 'var(--border-strong)',
                color: 'var(--term-path)',
              }}
            >
              <Network className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[var(--fg-muted)]">
                Network Utility · Live Topologie
              </p>
              <h2 className="text-sm font-semibold text-[var(--fg-primary)] sm:text-base">
                Zero Trust Enterprise Architecture · Praha
              </h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1"
              style={{
                background: 'var(--term-emerald-soft)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--term-prompt)',
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Ochrana {protectionScore} %
            </span>
            <span
              className="rounded-full border px-2.5 py-1 text-[var(--fg-secondary)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              24+ VLAN
            </span>
            <span
              className="rounded-full border px-2.5 py-1 text-[var(--fg-secondary)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              99.99 % SLA
            </span>
          </div>
        </div>

        {/* Authentic macOS Capsule Switches */}
        <div
          className="grid grid-cols-3 gap-2 rounded-2xl border p-2.5 lg:col-span-5"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {[
            {
              id: 'mtls',
              label: 'Zero Trust mTLS',
              short: 'mTLS',
              checked: mtlsEnabled,
              toggle: () => setMtlsEnabled((v) => !v),
            },
            {
              id: 'ids',
              label: 'Suricata IDS/IPS',
              short: 'IDS/IPS',
              checked: idsEnabled,
              toggle: () => setIdsEnabled((v) => !v),
            },
            {
              id: 'ddos',
              label: 'DDoS Scrubbing',
              short: 'DDoS',
              checked: ddosEnabled,
              toggle: () => setDdosEnabled((v) => !v),
            },
          ].map((sw) => (
            <button
              key={sw.id}
              type="button"
              role="switch"
              aria-checked={sw.checked}
              onClick={sw.toggle}
              className="flex flex-col items-start justify-between gap-2 rounded-xl border px-3 py-2 text-left transition hover:bg-[var(--surface-card-hover)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span className="font-mono text-[11px] font-semibold text-[var(--fg-primary)]">
                  {sw.short}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors"
                  style={{
                    background: sw.checked
                      ? 'var(--term-prompt)'
                      : 'var(--border-strong)',
                  }}
                >
                  <span
                    className={`h-3 w-3 rounded-full bg-white shadow transition-transform ${
                      sw.checked ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  />
                </span>
              </div>
              <span className="text-[11px] text-[var(--fg-muted)]">
                {sw.checked ? 'Aktivní' : 'Bypass'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Topology Graph + Apple Inspector */}
      <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Interactive Tiered Network Diagram */}
        <div
          className="terminal-grid-bg flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:p-5 lg:col-span-7"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {/* Tier 1: Perimeter */}
          <div>
            <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
              <span>01 / Perimetr &amp; Upstream</span>
              <span className="text-[var(--term-prompt)]">
                {ddosEnabled ? 'DDoS Scrubbing ON' : 'DDoS Monitor Only'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {perimeterNodes.map((node) => {
                const active = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className="group flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition"
                    style={{
                      background: active
                        ? 'var(--term-accent-soft)'
                        : 'var(--surface-elevated)',
                      borderColor: active
                        ? 'var(--term-path)'
                        : 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--fg-primary)]">
                        {node.id === 'wan-bgp' ? (
                          <Globe className="h-3.5 w-3.5 text-[var(--term-path)]" />
                        ) : (
                          <Shield className="h-3.5 w-3.5 text-[var(--term-prompt)]" />
                        )}
                        {node.shortLabel}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--term-prompt)]">
                        {node.latency}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--fg-secondary)]">{node.name}</p>
                    <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                      {node.cidr}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Link Connector */}
          <div className="flex items-center justify-center gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
            <span
              className="rounded-full border px-2.5 py-0.5 text-[10px]"
              style={{
                borderColor: 'var(--border-subtle)',
                background: 'var(--surface-elevated)',
                color: mtlsEnabled ? 'var(--term-prompt)' : 'var(--term-warn)',
              }}
            >
              {mtlsEnabled
                ? 'TLS 1.3 mTLS · L3–L7 Stateful Inspection'
                : 'Varování: mTLS dočasně pozastaveno'}
            </span>
            <span className="h-px flex-1 bg-[var(--border-subtle)]" />
          </div>

          {/* Tier 2: Core Fabric */}
          <div>
            <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
              02 / Core L3 Switching &amp; Routing Fabric
            </div>
            {coreNodes.map((node) => {
              const active = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition"
                  style={{
                    background: active
                      ? 'var(--term-accent-soft)'
                      : 'var(--surface-elevated)',
                    borderColor: active
                      ? 'var(--term-path)'
                      : 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Server className="h-4 w-4 text-[var(--term-path)]" />
                    <div>
                      <p className="font-mono text-xs font-semibold text-[var(--fg-primary)]">
                        {node.name}
                      </p>
                      <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                        {node.cidr} · {node.throughput}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--term-prompt)]">
                    {node.status}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tier 3: Segmented VLAN Zones */}
          <div>
            <div className="mb-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
              <span>03 / Izolované bezpečnostní zóny</span>
              <span>{idsEnabled ? 'Suricata IPS Inline' : 'IDS Passive'}</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {segmentNodes.map((node) => {
                const active = node.id === selectedNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className="flex flex-col gap-1.5 rounded-xl border p-3 text-left transition"
                    style={{
                      background: active
                        ? 'var(--term-accent-soft)'
                        : 'var(--surface-elevated)',
                      borderColor: active
                        ? 'var(--term-path)'
                        : 'var(--border-subtle)',
                    }}
                  >
                    <span className="font-mono text-[11px] font-semibold text-[var(--term-path)]">
                      {node.shortLabel}
                    </span>
                    <span className="text-xs font-medium text-[var(--fg-primary)]">
                      {node.name.split('—')[1]?.trim() ?? node.name}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                      {node.status}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: macOS Inspector Sidebar */}
        <div
          className="flex flex-col justify-between gap-4 rounded-2xl border p-5 lg:col-span-5"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--term-path)]">
                  Node Inspector
                </p>
                <h3 className="mt-1 text-base font-semibold text-[var(--fg-primary)]">
                  {selectedNode.name}
                </h3>
              </div>
              <span
                className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold"
                style={{
                  background: 'var(--term-emerald-soft)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--term-prompt)',
                }}
              >
                {selectedNode.status}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[var(--fg-secondary)]">
              {selectedNode.summary}
            </p>

            {/* Telemetry Key-Values */}
            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
              <div
                className="rounded-xl border p-3"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span className="block text-[10px] uppercase text-[var(--fg-muted)]">
                  Rozsah / CIDR
                </span>
                <span className="mt-1 block font-medium text-[var(--fg-primary)]">
                  {selectedNode.cidr}
                </span>
              </div>
              <div
                className="rounded-xl border p-3"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span className="block text-[10px] uppercase text-[var(--fg-muted)]">
                  Latence / Linka
                </span>
                <span className="mt-1 block font-medium text-[var(--term-prompt)]">
                  {selectedNode.latency} · {selectedNode.throughput.split(' ')[0]}
                </span>
              </div>
            </div>

            {/* Active Security Policies */}
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                Aktivní pravidla &amp; Hardening
              </p>
              <ul className="space-y-2">
                {selectedNode.rules.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2 rounded-lg border px-3 py-2 font-mono text-xs text-[var(--fg-secondary)]"
                    style={{
                      background: 'var(--terminal-bg)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--term-prompt)]" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Live Packet Capture Snippet */}
            <div
              className="rounded-xl border p-3 font-mono text-[11px]"
              style={{
                background: 'var(--terminal-bg)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="mb-1.5 flex items-center justify-between text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Radio className="h-3 w-3 text-[var(--term-prompt)]" />
                  tcpdump / live telemetry
                </span>
                <span>{idsEnabled ? 'IPS INLINE' : 'TAP ONLY'}</span>
              </div>
              <p className="break-all leading-relaxed text-[var(--term-path)]">
                {selectedNode.packetSample}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onRunCommand(selectedNode.cliCommand)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-semibold transition hover:bg-[var(--surface-card-hover)]"
            style={{
              background: 'var(--term-accent-soft)',
              borderColor: 'var(--term-path)',
              color: 'var(--fg-primary)',
            }}
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--term-path)]" />
            Spustit `{selectedNode.cliCommand}` v zsh
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   TAB 3: macOS Finder / Split Terminal Case Studies Explorer
   ========================================================================== */
export function ProjectsExplorerView({
  initialProjectId,
  onRunCommand,
}: {
  initialProjectId?: string;
  onRunCommand: (cmd: string) => void;
}) {
  const categories = [
    'Vše',
    'Síťová architektura',
    'Kyberbezpečnost',
    'Automatizace & SecOps',
  ] as const;

  const [category, setCategory] =
    useState<(typeof categories)[number]>('Vše');
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId ?? PROJECTS[0].id
  );

  useEffect(() => {
    if (initialProjectId) {
      setCategory('Vše');
      setSelectedId(initialProjectId);
    }
  }, [initialProjectId]);

  const filtered =
    category === 'Vše'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === category);

  const selected: ProjectItem =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PROJECTS[0];

  return (
    <div className="flex h-full flex-col gap-4 p-4 sm:p-6">
      {/* Category Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <FolderCode className="h-4 w-4 text-[var(--term-path)]" />
          <h2 className="font-mono text-sm font-semibold text-[var(--fg-primary)]">
            ~/cases — Vybraná síťová a bezpečnostní nasazení
          </h2>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
                style={{
                  background: active
                    ? 'var(--term-accent-soft)'
                    : 'var(--surface-card)',
                  borderColor: active
                    ? 'var(--term-path)'
                    : 'var(--border-subtle)',
                  color: active ? 'var(--fg-primary)' : 'var(--fg-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* macOS Split-Pane Finder + Inspector */}
      <div className="grid flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Sidebar Directory List */}
        <div
          className="flex flex-col gap-2 rounded-2xl border p-3 lg:col-span-4"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center justify-between px-2 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
            <span>SOUBORY ({filtered.length})</span>
            <span>drwxr-xr-x</span>
          </div>
          {filtered.map((project) => {
            const active = project.id === selected.id;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedId(project.id)}
                className="flex flex-col gap-1 rounded-xl border p-3 text-left transition"
                style={{
                  background: active
                    ? 'var(--term-accent-soft)'
                    : 'transparent',
                  borderColor: active
                    ? 'var(--term-path)'
                    : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="truncate font-semibold text-[var(--term-path)]">
                    {project.cliFilename}
                  </span>
                  <span className="shrink-0 text-[var(--fg-muted)]">
                    {project.year}
                  </span>
                </div>
                <span className="text-sm font-semibold text-[var(--fg-primary)]">
                  {project.title}
                </span>
                <span className="text-xs text-[var(--fg-muted)]">
                  {project.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Detail & Terminal Config Preview */}
        <div
          className="flex flex-col justify-between gap-5 rounded-2xl border p-5 lg:col-span-8"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--term-prompt)]">
                  <span>{selected.index}</span>
                  <span>·</span>
                  <span>{selected.category}</span>
                  <span>·</span>
                  <span>{selected.year}</span>
                </div>
                <h3 className="mt-1 text-xl font-bold text-[var(--fg-primary)]">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--fg-secondary)]">
                  {selected.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRunCommand(`cat ${selected.id}`)}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <Terminal className="h-3.5 w-3.5 text-[var(--term-path)]" />
                cat {selected.id}
              </button>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2.5">
              {selected.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border p-3"
                  style={{
                    background: 'var(--terminal-bg)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <p className="font-mono text-base font-bold text-[var(--term-prompt)] sm:text-lg">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Challenge / Solution */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div
                className="rounded-xl border p-3.5"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--term-warn)]">
                  Výzva
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {selected.challenge}
                </p>
              </div>
              <div
                className="rounded-xl border p-3.5"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--term-prompt)]">
                  Architektura řešení
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {selected.solution}
                </p>
              </div>
            </div>

            {/* Embedded Terminal Snippet */}
            <div
              className="overflow-hidden rounded-xl border"
              style={{
                background: 'var(--terminal-bg)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div
                className="flex items-center justify-between border-b px-3.5 py-2 font-mono text-[11px] text-[var(--fg-muted)]"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span>{selected.configTitle}</span>
                <span className="text-[var(--term-prompt)]">VERIFIED ✓</span>
              </div>
              <div className="space-y-1 p-3.5 font-mono text-xs leading-relaxed">
                {selected.configLines.map((line, i) => (
                  <div key={i} className={lineColor(line.kind)}>
                    {line.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {selected.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border px-2.5 py-1 font-mono text-[11px] text-[var(--fg-secondary)]"
                  style={{
                    background: 'var(--terminal-bg)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            {selected.repoUrl && (
              <a
                href={selected.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--term-path)] hover:underline"
              >
                GitHub repozitář
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   TAB 4: macOS System Information / Activity Monitor Style Specs & Experience
   ========================================================================== */
export function SystemSpecsView({
  onRunCommand,
  onSwitchTab,
}: {
  onRunCommand: (cmd: string) => void;
  onSwitchTab: (tab: TabId) => void;
}) {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Apple "About This Engineer" Banner */}
      <div
        className="flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center"
        style={{
          background: 'var(--surface-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border font-mono text-lg font-bold"
            style={{
              background: 'var(--term-accent-soft)',
              borderColor: 'var(--term-path)',
              color: 'var(--term-path)',
            }}
          >
            RH
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-[var(--fg-primary)]">
                {PROFILE.name}
              </h2>
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                style={{
                  background: 'var(--term-emerald-soft)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--term-prompt)',
                }}
              >
                {PROFILE.uptimeSla}
              </span>
            </div>
            <p className="text-sm text-[var(--fg-secondary)]">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--fg-muted)]">
              {PROFILE.osVersion}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onRunCommand('skills')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-xs font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
            style={{ borderColor: 'var(--border-strong)' }}
          >
            <Terminal className="h-3.5 w-3.5 text-[var(--term-path)]" />
            Vypsat v zsh
          </button>
          <button
            type="button"
            onClick={() => onSwitchTab('contact')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition"
            style={{
              background: 'var(--term-accent-soft)',
              borderColor: 'var(--term-path)',
              color: 'var(--fg-primary)',
            }}
          >
            Domluvit spolupráci
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 6 NetSec Domains (Activity Monitor Style) */}
      <div>
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
          <Cpu className="h-3.5 w-3.5 text-[var(--term-path)]" />
          Technologický arzenál &amp; protokoly
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_DOMAINS.map((domain) => (
            <div
              key={domain.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
              style={{
                background: 'var(--surface-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                    {domain.title}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[var(--term-prompt)]">
                    {domain.level} %
                  </span>
                </div>
                <div
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full"
                  style={{ background: 'var(--border-subtle)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${domain.level}%`,
                      background:
                        'linear-gradient(90deg, var(--term-prompt), var(--term-path))',
                    }}
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {domain.summary}
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {domain.protocols.map((proto) => (
                    <span
                      key={proto}
                      className="rounded-md border px-2 py-0.5 font-mono text-[10px] text-[var(--fg-secondary)]"
                      style={{
                        background: 'var(--terminal-bg)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      {proto}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onRunCommand(domain.cliCmd)}
                  className="font-mono text-[11px] text-[var(--term-path)] hover:underline"
                >
                  $ {domain.cliCmd} →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology & Career Timeline */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div
          className="rounded-2xl border p-5 lg:col-span-6"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            <Workflow className="h-3.5 w-3.5 text-[var(--term-path)]" />
            Metodika nasazení
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border p-3.5"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span className="font-mono text-xs font-bold text-[var(--term-prompt)]">
                  {item.step}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-[var(--fg-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="rounded-2xl border p-5 lg:col-span-6"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            <Activity className="h-3.5 w-3.5 text-[var(--term-prompt)]" />
            Profesní praxe
          </div>
          <div className="space-y-3">
            {EXPERIENCE.map((exp) => (
              <div
                key={exp.period}
                className="rounded-xl border p-3.5"
                style={{
                  background: 'var(--terminal-bg)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--fg-primary)]">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--term-path)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[var(--fg-muted)]">
                  {exp.company}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {exp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   TAB 5: Apple Quick Connect / Direct SSH & Mail Console
   ========================================================================== */
export function ContactTerminalView({
  copiedEmail,
  onCopyEmail,
  onRunCommand,
}: {
  copiedEmail: boolean;
  onCopyEmail: () => void;
  onRunCommand: (cmd: string) => void;
}) {
  const topics = [
    {
      id: 'network',
      label: 'Návrh podnikové sítě',
      subject: 'Poptávka: Návrh síťové architektury',
      body: 'Ahoj Rostislave,\n\nrád bych probral návrh a segmentaci naší síťové infrastruktury.',
    },
    {
      id: 'ztna',
      label: 'Zero Trust & WireGuard VPN',
      subject: 'Poptávka: Zero Trust a VPN řešení',
      body: 'Ahoj Rostislave,\n\npotřebujeme nasadit bezpečný vzdálený přístup (WireGuard / Zero Trust).',
    },
    {
      id: 'audit',
      label: 'Bezpečnostní audit & Hardening',
      subject: 'Poptávka: Bezpečnostní audit a hardening',
      body: 'Ahoj Rostislave,\n\nmáme zájem o bezpečnostní audit perimetru a hardening serverů.',
    },
    {
      id: 'consult',
      label: 'SIEM / SOC & Konzultace',
      subject: 'Poptávka: NetSec konzultace / SIEM dohled',
      body: 'Ahoj Rostislave,\n\nrád bych se domluvil na krátké technické konzultaci.',
    },
  ];

  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${encodeURIComponent(selectedTopic.body)}`;

  return (
    <div className="mx-auto flex h-full max-w-4xl flex-col justify-center gap-6 p-4 sm:p-8">
      <div
        className="rounded-2xl border p-6 sm:p-7"
        style={{
          background: 'var(--surface-card)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs text-[var(--term-prompt)]"
            style={{
              background: 'var(--term-emerald-soft)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {PROFILE.availability}
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--fg-muted)]">
            <Lock className="h-3.5 w-3.5 text-[var(--term-path)]" />
            TLS 1.3 · Praha / Remote
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--fg-primary)] sm:text-3xl">
          Potřebuješ zpevnit síť nebo zabezpečit infrastrukturu?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
          Napiš mi přímo na e-mail nebo přes GitHub. Rád proberu návrh sítě,
          Zero Trust architekturu, NGFW firewally, bezpečnostní audit i dlouhodobý dohled.
        </p>

        {/* Primary Email & GitHub Action Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
            style={{
              background:
                'linear-gradient(135deg, var(--term-accent), var(--term-prompt))',
            }}
          >
            <Mail className="h-4 w-4" />
            Napsat e-mail
          </a>

          <button
            type="button"
            onClick={onCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-sm font-medium text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
            style={{
              background: 'var(--terminal-bg)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {copiedEmail ? (
              <Check className="h-4 w-4 text-[var(--term-prompt)]" />
            ) : (
              <Copy className="h-4 w-4 text-[var(--term-path)]" />
            )}
            {copiedEmail ? 'Zkopírováno do schránky' : PROFILE.email}
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-sm font-medium text-[var(--fg-secondary)] transition hover:bg-[var(--surface-card-hover)] hover:text-[var(--fg-primary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            GitHub {PROFILE.githubHandle}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Quick Handshake Inquiry Launcher */}
      <div
        className="rounded-2xl border p-5"
        style={{
          background: 'var(--terminal-bg)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--fg-muted)]">
          <span>QUICK HANDSHAKE · PŘEDVYPLNĚNÝ E-MAIL</span>
          <button
            type="button"
            onClick={() => onRunCommand('contact')}
            className="text-[var(--term-path)] hover:underline"
          >
            $ contact →
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((topic) => {
            const active = topic.id === selectedTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className="rounded-lg border px-3 py-1.5 text-xs font-medium transition"
                style={{
                  background: active
                    ? 'var(--term-accent-soft)'
                    : 'var(--surface-card)',
                  borderColor: active
                    ? 'var(--term-path)'
                    : 'var(--border-subtle)',
                  color: active ? 'var(--fg-primary)' : 'var(--fg-secondary)',
                }}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        <div
          className="mt-4 flex flex-col justify-between gap-3 rounded-xl border p-3.5 font-mono text-xs sm:flex-row sm:items-center"
          style={{
            background: 'var(--surface-card)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="space-y-1">
            <p className="text-[var(--fg-muted)]">
              To: <span className="text-[var(--term-prompt)]">{PROFILE.email}</span>
            </p>
            <p className="text-[var(--fg-primary)]">
              Subject: {selectedTopic.subject}
            </p>
          </div>
          <a
            href={mailtoHref}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold text-[var(--fg-primary)] transition hover:bg-[var(--surface-card-hover)]"
            style={{
              background: 'var(--term-accent-soft)',
              borderColor: 'var(--term-path)',
            }}
          >
            <Send className="h-3.5 w-3.5 text-[var(--term-path)]" />
            Otevřít v poštovním klientu
          </a>
        </div>
      </div>
    </div>
  );
}
