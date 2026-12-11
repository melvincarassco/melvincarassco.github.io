import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Store,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import {
  CORE_PROJECTS,
  MARKETPLACE_AGENTS,
  MORE_PROJECTS,
  type AgentCategory,
  type MarketplaceAgent,
} from "./data/catalog";

const CATEGORIES: { id: AgentCategory; label: string }[] = [
  { id: "all", label: "All Agents" },
  { id: "sre", label: "SRE & Incident" },
  { id: "rag", label: "RAG & Knowledge" },
  { id: "routing", label: "LLM Routing" },
  { id: "infra", label: "Mesh & Infra" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("mc-portfolio-theme") === "dark";
    } catch {
      return false;
    }
  });
  const [category, setCategory] = useState<AgentCategory>("all");
  const [selectedAgent, setSelectedAgent] = useState<MarketplaceAgent | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("mc-portfolio-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [darkMode]);

  const filteredAgents =
    category === "all"
      ? MARKETPLACE_AGENTS
      : MARKETPLACE_AGENTS.filter((a) => a.category === category);

  return (
    <>
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md surface-card"
        style={{ backgroundColor: "color-mix(in srgb, var(--bg-card) 88%, transparent)" }}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center font-mono-code text-[11px] font-bold">
              MC
            </span>
            <span className="font-bold text-sm text-main">Melvin Carassco</span>
          </div>

          <nav className="hidden sm:flex items-center gap-5 text-xs font-medium text-sec">
            <a href="#systems" className="hover:text-main transition-colors">
              Core Systems
            </a>
            <a href="#marketplace" className="hover:text-main transition-colors">
              Agent Marketplace
            </a>
            <a href="#infrastructure" className="hover:text-main transition-colors">
              More Projects
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{darkMode ? "Light" : "Dark"}</span>
            </button>
            <a
              href="https://github.com/melvincarassco"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 pt-14 pb-24 space-y-24">
        {/* Hero */}
        <section className="max-w-3xl">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.16em] accent-text font-semibold mb-3">
            Applied AI &amp; Systems Engineering
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-main leading-[1.12]">
            Building reliable, observable AI systems from retrieval to agent execution.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-sec leading-relaxed">
            I design and ship production AI infrastructure: multi-tenant hybrid RAG pipelines,
            resilient LLM fallback gateways, and stateful DAG/LangGraph agent runtimes with
            Human-in-the-Loop safety.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://melvincarassco.github.io/applied-ai-case-studies/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold accent-bg text-white shadow-sm transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Interactive Case Studies</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#marketplace"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border surface-card text-main hover:opacity-90 transition-colors"
            >
              <Store className="w-4 h-4 accent-text" />
              <span>Explore Agent Marketplace</span>
            </a>
          </div>
        </section>

        {/* Core Systems */}
        <section id="systems">
          <div className="mb-8">
            <span className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold">
              01 · Production Systems
            </span>
            <h2 className="text-2xl font-bold text-main mt-1">Core AI Infrastructure</h2>
            <p className="text-sm text-sec mt-1">
              End-to-end systems with live interactive consoles, CI quality gates, and Prometheus
              observability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="p-6 rounded-2xl border surface-card shadow-sm flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] accent-text font-semibold uppercase tracking-wider">
                      {proj.tag}
                    </span>
                    <span className="font-mono-code text-[11px] px-2 py-0.5 rounded surface-subtle text-sec border">
                      {proj.metric}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-main mt-3">{proj.name}</h3>
                  <div className="text-xs font-medium text-sec">{proj.headline}</div>
                  <p className="text-sm text-sec mt-2.5 leading-relaxed">{proj.description}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((s) => (
                      <span
                        key={s}
                        className="font-mono-code text-[11px] px-2 py-0.5 rounded border surface-subtle text-sec"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t" style={{ borderColor: "var(--border-main)" }}>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold accent-bg text-white transition-colors"
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border surface-card text-sec hover:text-main transition-colors"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Source</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-mut" />
                    </a>
                    {proj.caseStudyHash && (
                      <a
                        href={`https://melvincarassco.github.io/applied-ai-case-studies/${proj.caseStudyHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto text-xs font-medium accent-text hover:underline inline-flex items-center gap-1"
                      >
                        Case Study <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Agent Marketplace */}
        <section id="marketplace">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold">
                02 · Agent Catalog
              </span>
              <h2 className="text-2xl font-bold text-main mt-1">Agent Marketplace</h2>
              <p className="text-sm text-sec mt-1">
                Modular, schema-defined agents ready to compose into RAG, SRE, and routing
                workflows.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-xl border surface-card shadow-sm self-start">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    category === c.id ? "accent-bg text-white" : "text-sec hover:text-main"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredAgents.map((agent) => (
              <div
                key={agent.id}
                className="p-5 rounded-2xl border surface-card shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-8 h-8 rounded-lg accent-soft-bg flex items-center justify-center">
                      <Bot className="w-4 h-4 accent-text" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-code text-[10px] px-2 py-0.5 rounded surface-elevated text-sec">
                        {agent.version}
                      </span>
                      {agent.hitlGated ? (
                        <span className="inline-flex items-center gap-1 font-mono-code text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-600 border border-amber-500/30">
                          <ShieldAlert className="w-3 h-3" /> HITL
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono-code text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 border border-emerald-500/30">
                          <ShieldCheck className="w-3 h-3" /> AUTO
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-main mt-3">{agent.name}</h3>
                  <div className="font-mono-code text-[11px] text-mut mt-0.5">{agent.runtime}</div>
                  <p className="text-xs text-sec mt-2 leading-relaxed">{agent.summary}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {agent.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="font-mono-code text-[10px] px-2 py-0.5 rounded border surface-subtle text-sec"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t text-xs" style={{ borderColor: "var(--border-main)" }}>
                    <button
                      type="button"
                      onClick={() => setSelectedAgent(agent)}
                      className="font-semibold accent-text hover:underline"
                    >
                      Inspect Manifest
                    </button>
                    <div className="flex items-center gap-3">
                      {agent.liveUrl && (
                        <a
                          href={agent.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sec hover:text-main inline-flex items-center gap-1"
                        >
                          Demo <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={agent.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sec hover:text-main inline-flex items-center gap-1"
                      >
                        Repo <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Infrastructure Projects */}
        <section id="infrastructure">
          <div className="mb-6">
            <span className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold">
              03 · Additional Engineering
            </span>
            <h2 className="text-xl font-bold text-main mt-1">Platform &amp; Systems Tooling</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MORE_PROJECTS.map((p) => (
              <a
                key={p.name}
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl border surface-card hover:opacity-95 transition-opacity flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-main flex items-center gap-2">
                      <Cpu className="w-4 h-4 accent-text" /> {p.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-mut" />
                  </div>
                  <p className="text-xs text-sec mt-2 leading-relaxed">{p.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono-code text-[10px] px-2 py-0.5 rounded border surface-subtle text-sec"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t surface-card">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mut">
          <div>
            <span className="font-semibold text-main">Melvin Carassco</span> · Applied AI &amp;
            Systems Engineering
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="https://melvincarassco.github.io/atlas-rag/" className="hover:underline">
              AtlasRAG
            </a>
            <a href="https://melvincarassco.github.io/prism-gateway/" className="hover:underline">
              PrismGateway
            </a>
            <a href="https://melvincarassco.github.io/nexus-agents/" className="hover:underline">
              NexusAgents
            </a>
            <a
              href="https://melvincarassco.github.io/applied-ai-case-studies/"
              className="hover:underline"
            >
              Case Studies
            </a>
          </div>
        </div>
      </footer>

      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]">
          <div className="w-full max-w-lg rounded-2xl border surface-card shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "var(--border-main)" }}>
              <div>
                <div className="text-sm font-bold text-main">{selectedAgent.name}</div>
                <div className="font-mono-code text-xs text-mut">
                  {selectedAgent.runtime} · {selectedAgent.version}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAgent(null)}
                className="p-1.5 rounded-lg surface-elevated text-sec hover:text-main"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-mut">
                Agent Marketplace Manifest
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-emerald-300 font-mono-code text-xs overflow-x-auto">
                {JSON.stringify(selectedAgent.manifest, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
