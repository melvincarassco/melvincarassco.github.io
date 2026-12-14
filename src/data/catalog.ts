export type AgentCategory = "all" | "sre" | "rag" | "routing" | "infra";

export interface CoreProject {
  id: string;
  tag: string;
  name: string;
  headline: string;
  description: string;
  liveUrl: string;
  repoUrl: string;
  caseStudyHash?: string;
  stack: string[];
  metric: string;
}

export interface MarketplaceAgent {
  id: string;
  name: string;
  category: Exclude<AgentCategory, "all">;
  version: string;
  runtime: string;
  hitlGated: boolean;
  summary: string;
  capabilities: string[];
  repoUrl: string;
  liveUrl?: string;
  manifest: Record<string, unknown>;
}

export const CORE_PROJECTS: CoreProject[] = [
  {
    id: "atlas-rag",
    tag: "01 · Knowledge & Retrieval",
    name: "AtlasRAG",
    headline: "Multi-Tenant Hybrid RAG Engine",
    description:
      "100% local hybrid retrieval (FastEmbed Dense + BM25 RRF), Cross-Encoder reranking, Qdrant tenant/ACL pre-filtering, safe abstention, and CI evaluation gates.",
    liveUrl: "https://melvincarassco.github.io/atlas-rag/",
    repoUrl: "https://github.com/melvincarassco/atlas-rag",
    caseStudyHash: "#atlas-rag",
    stack: ["FastAPI", "Qdrant", "FastEmbed", "Ollama", "React"],
    metric: "0% Cross-Tenant Leak · CI Recall@K Gate",
  },
  {
    id: "prism-gateway",
    tag: "02 · LLM Resilience",
    name: "PrismGateway",
    headline: "OpenAI-Compatible LLM Fallback Router",
    description:
      "Drop-in /v1/chat/completions proxy with 3-state Circuit Breakers, full-jitter retries, sliding-window RPM & USD budget enforcement, SHA-256 TTL cache, and Prometheus metrics.",
    liveUrl: "https://melvincarassco.github.io/prism-gateway/",
    repoUrl: "https://github.com/melvincarassco/prism-gateway",
    caseStudyHash: "#prism-gateway",
    stack: ["FastAPI", "httpx", "CircuitBreaker", "Prometheus", "React"],
    metric: "Auto 429/503 Failover · <1ms Cache Hit",
  },
  {
    id: "nexus-agents",
    tag: "03 · Orchestration",
    name: "NexusAgents",
    headline: "DAG + State-Machine Agent Runtime",
    description:
      "Deterministic topological wave execution with Kahn's cycle detection, bounded parallel fan-out, typed tool allowlists, HITL approval gates, and durable SQLite WAL checkpointing.",
    liveUrl: "https://melvincarassco.github.io/nexus-agents/",
    repoUrl: "https://github.com/melvincarassco/nexus-agents",
    caseStudyHash: "#nexus-agents",
    stack: ["FastAPI", "SQLite WAL", "Typed Tools", "SSE", "React"],
    metric: "Parallel Wave 1 · Crash-Safe HITL Resume",
  },
  {
    id: "applied-ai-case-studies",
    tag: "04 · Architecture Showcase",
    name: "Applied AI Case Studies",
    headline: "Interactive Topologies & Live Trace Simulator",
    description:
      "Interactive system diagrams, role/traffic scenario switchers, micro-visual trade-offs, and live HITL trace simulations across all production AI architectures.",
    liveUrl: "https://melvincarassco.github.io/applied-ai-case-studies/",
    repoUrl: "https://github.com/melvincarassco/applied-ai-case-studies",
    stack: ["React", "TypeScript", "Interactive SVG", "GitHub Pages"],
    metric: "4 End-to-End Interactive Case Studies",
  },
  {
    id: "cookbook-ocr-rag",
    tag: "05 · Multimodal OCR & Fine-Tuned AI",
    name: "Cookbook OCR RAG & Flavor Guide",
    headline: "3-Tier OCR Fallback + QLoRA Chef Model on HF Hub",
    description:
      "Resumable 320-page PDF ingestion (PyMuPDF -> RapidOCR -> Ollama Vision), Qdrant hybrid search, Flavonomics-style interactive Chef's Flavor Guide, and Qwen2.5-3B fine-tuned via Unsloth QLoRA.",
    liveUrl: "https://melvincarassco.github.io/cookbook-ocr-rag/",
    repoUrl: "https://github.com/melvincarassco/cookbook-ocr-rag",
    stack: ["PyMuPDF", "RapidOCR", "Qdrant", "Unsloth QLoRA", "React"],
    metric: "HF Model + Dataset Published · Live Chef Guide",
  },
];

export const MARKETPLACE_AGENTS: MarketplaceAgent[] = [
  {
    id: "incident-triage-agent",
    name: "Incident Triage Agent",
    category: "sre",
    version: "v1.0.0",
    runtime: "LangGraph + Ollama (qwen3)",
    hitlGated: true,
    summary:
      "Structured Pydantic TriageDecision entry gate, bounded ReAct telemetry investigation, and LangGraph interrupt() approval before executing restart_service.",
    capabilities: ["triage_gate", "read_telemetry", "restart_service (HITL)"],
    repoUrl: "https://github.com/melvincarassco/incident-triage-agent",
    liveUrl: "https://melvincarassco.github.io/applied-ai-case-studies/#incident-triage-agent",
    manifest: {
      agent_id: "incident-triage-agent",
      runtime: "langgraph",
      entry_gate: "TriageDecision",
      tools: [
        { name: "fetch_service_logs", hitl: false },
        { name: "check_p99_latency", hitl: false },
        { name: "restart_service", hitl: true },
      ],
    },
  },
  {
    id: "logpulse-gcp",
    name: "LogPulse GCP",
    category: "sre",
    version: "v1.0.0",
    runtime: "Python + Cloud/Local Logs",
    hitlGated: false,
    summary:
      "AI-powered Cloud & local log triage agent that correlates stack traces, error bursts, and anomalous service patterns into actionable root-cause summaries.",
    capabilities: ["gcp_log_query", "anomaly_clustering", "rca_summary"],
    repoUrl: "https://github.com/melvincarassco/logpulse-gcp",
    manifest: {
      agent_id: "logpulse-gcp",
      runtime: "python",
      tools: [
        { name: "query_cloud_logs", hitl: false },
        { name: "summarize_error_burst", hitl: false },
      ],
    },
  },
  {
    id: "nexus-orchestrator-agent",
    name: "Nexus Triage Commander",
    category: "sre",
    version: "v0.1.0",
    runtime: "NexusAgents DAG",
    hitlGated: true,
    summary:
      "Multi-node parallel DAG agent combining runbook lookup and SLO burn-rate math in Wave 1, checkpointing to SQLite WAL before HITL ticket escalation.",
    capabilities: ["knowledge_lookup", "calculator", "create_incident_ticket (HITL)"],
    repoUrl: "https://github.com/melvincarassco/nexus-agents",
    liveUrl: "https://melvincarassco.github.io/nexus-agents/",
    manifest: {
      agent_id: "nexus-triage-commander",
      runtime: "nexus-agents-dag",
      waves: 2,
      checkpoint_store: "sqlite-wal",
    },
  },
  {
    id: "atlas-knowledge-agent",
    name: "Atlas Enterprise Knowledge Agent",
    category: "rag",
    version: "v0.1.0",
    runtime: "AtlasRAG + Qdrant",
    hitlGated: false,
    summary:
      "Tenant-isolated hybrid retrieval agent with pre-filtered ACLs, cross-encoder reranking, inline citation verification, and automatic low-confidence abstention.",
    capabilities: ["hybrid_rrf_search", "acl_prefilter", "citation_verifier"],
    repoUrl: "https://github.com/melvincarassco/atlas-rag",
    liveUrl: "https://melvincarassco.github.io/atlas-rag/",
    manifest: {
      agent_id: "atlas-knowledge-agent",
      runtime: "atlas-rag",
      retrieval: "dense+bm25-rrf",
      reranker: "BAAI/bge-reranker-base",
    },
  },
  {
    id: "prism-router-agent",
    name: "Prism Resilient Router",
    category: "routing",
    version: "v0.1.0",
    runtime: "PrismGateway",
    hitlGated: false,
    summary:
      "Model-agnostic routing proxy enforcing per-tenant RPM/USD budgets, SHA-256 TTL caching, and automatic circuit-breaker failover across local and cloud LLMs.",
    capabilities: ["circuit_breaker", "budget_guard", "ttl_cache"],
    repoUrl: "https://github.com/melvincarassco/prism-gateway",
    liveUrl: "https://melvincarassco.github.io/prism-gateway/",
    manifest: {
      agent_id: "prism-resilient-router",
      runtime: "prism-gateway",
      protocol: "openai-v1-compat",
    },
  },
  {
    id: "agent-mesh",
    name: "Agent Mesh",
    category: "infra",
    version: "v0.1.0",
    runtime: "Distributed Agent Mesh",
    hitlGated: false,
    summary:
      "Inter-agent communication and capability discovery mesh enabling specialized agents to delegate subtasks cleanly across service boundaries.",
    capabilities: ["service_discovery", "task_delegation"],
    repoUrl: "https://github.com/melvincarassco/agent-mesh",
    manifest: {
      agent_id: "agent-mesh",
      runtime: "python",
      pattern: "mesh-coordination",
    },
  },
];

export const MORE_PROJECTS = [
  {
    name: "ApexPortal",
    description:
      "Open-source B2B SaaS intake portal & real-time telemetry dashboard with containerized microservices and persistent databases.",
    repoUrl: "https://github.com/melvincarassco/apex-portal",
    stack: ["Full-Stack", "Microservices", "Telemetry"],
  },
  {
    name: "Redis Sentinel Local",
    description:
      "Production-ready local Redis Sentinel high-availability setup for macOS development and failover testing.",
    repoUrl: "https://github.com/melvincarassco/redis-sentinel-local",
    stack: ["Redis", "Sentinel", "High Availability"],
  },
];
