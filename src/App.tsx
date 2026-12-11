import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Mail,
  MapPin,
  Moon,
  Store,
  Sun,
  Terminal,
  User,
} from "lucide-react";
import { CORE_PROJECTS, MORE_PROJECTS } from "./data/catalog";
import { PROFILE } from "./data/profile";

type PortfolioTab = "about" | "projects";

function getTabFromHash(): PortfolioTab {
  return window.location.hash === "#projects" ? "projects" : "about";
}

export default function App() {
  const [tab, setTab] = useState<PortfolioTab>(() => getTabFromHash());
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem("mc-portfolio-theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem("mc-portfolio-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    const onHash = () => setTab(getTabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function switchTab(next: PortfolioTab) {
    setTab(next);
    try {
      window.history.replaceState(null, "", next === "about" ? "#about" : "#projects");
    } catch {
      window.location.hash = next;
    }
  }

  return (
    <>
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md surface-card"
        style={{ backgroundColor: "color-mix(in srgb, var(--bg-card) 88%, transparent)" }}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 flex items-center justify-center font-mono-code text-[11px] font-bold">
              {PROFILE.initials}
            </span>
            <span className="font-bold text-sm text-main">{PROFILE.name}</span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl border surface-subtle">
            <button
              type="button"
              onClick={() => switchTab("about")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                tab === "about" ? "accent-bg text-white shadow-sm" : "text-sec hover:text-main"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>About</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("projects")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                tab === "projects" ? "accent-bg text-white shadow-sm" : "text-sec hover:text-main"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Projects</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border surface-card text-sec hover:text-main transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 pt-14 pb-24">
        {tab === "about" ? (
          <div className="space-y-16">
            {/* Editorial Intro */}
            <section className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-mut font-mono-code">
                <span className="accent-text font-semibold uppercase tracking-wider">
                  {PROFILE.role}
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {PROFILE.location}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-main leading-[1.12]">
                {PROFILE.headline}
              </h1>

              <div className="space-y-4 text-base text-sec leading-relaxed pt-2">
                {PROFILE.bioParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => switchTab("projects")}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold accent-bg text-white shadow-sm transition-colors"
                >
                  <Layers className="w-4 h-4" />
                  <span>View Projects</span>
                </button>
                <a
                  href="https://melvincarassco.github.io/agent-marketplace/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border surface-card text-main hover:opacity-90 transition-colors"
                >
                  <Store className="w-4 h-4 accent-text" />
                  <span>Agent Marketplace</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-mut" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border surface-card text-sec hover:text-main transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{PROFILE.email}</span>
                </a>
              </div>
            </section>

            {/* What I Focus On */}
            <section className="pt-10 border-t" style={{ borderColor: "var(--border-main)" }}>
              <div className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold mb-2">
                Engineering Focus
              </div>
              <h2 className="text-xl font-bold text-main mb-6">How I Build AI Systems</h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PROFILE.focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="p-5 rounded-2xl border surface-card shadow-sm space-y-2"
                  >
                    <h3 className="text-sm font-bold text-main">{area.title}</h3>
                    <p className="text-xs text-sec leading-relaxed">{area.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Core Stack */}
            <section className="pt-10 border-t" style={{ borderColor: "var(--border-main)" }}>
              <div className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold mb-2">
                Toolkit
              </div>
              <h2 className="text-xl font-bold text-main mb-4">Technologies I Work With</h2>
              <div className="flex flex-wrap gap-2">
                {PROFILE.coreStack.map((item) => (
                  <span
                    key={item}
                    className="font-mono-code text-xs px-3 py-1.5 rounded-lg border surface-card text-sec"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-14">
            <section>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono-code text-[11px] uppercase tracking-widest accent-text font-semibold">
                    Production Systems
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold text-main mt-1">
                    Featured Projects
                  </h1>
                  <p className="text-sm text-sec mt-1">
                    End-to-end AI infrastructure with live interactive consoles, case studies, and
                    observability.
                  </p>
                </div>
                <a
                  href="https://melvincarassco.github.io/agent-marketplace/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border surface-card text-main hover:opacity-90"
                >
                  <Store className="w-3.5 h-3.5 accent-text" />
                  <span>Agent Marketplace</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-mut" />
                </a>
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
                      </div>
                      <h2 className="text-lg font-bold text-main mt-2">{proj.name}</h2>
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

                      <div
                        className="flex flex-wrap items-center gap-2.5 pt-3 border-t"
                        style={{ borderColor: "var(--border-main)" }}
                      >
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

            <section className="pt-10 border-t" style={{ borderColor: "var(--border-main)" }}>
              <h2 className="text-lg font-bold text-main mb-4">Additional Platform &amp; Tooling</h2>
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
          </div>
        )}
      </main>

      <footer className="border-t surface-card">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mut">
          <div>
            <span className="font-semibold text-main">{PROFILE.name}</span> · {PROFILE.role}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://melvincarassco.github.io/applied-ai-case-studies/"
              className="hover:underline"
            >
              Case Studies
            </a>
            <a
              href="https://melvincarassco.github.io/agent-marketplace/"
              className="hover:underline"
            >
              Agent Marketplace
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
