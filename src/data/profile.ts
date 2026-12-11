export const PROFILE = {
  name: "Melvin Carassco",
  initials: "MC",
  role: "Applied AI & Systems Engineer",
  location: "India",
  email: "melvincarassco@gmail.com",
  github: "https://github.com/melvincarassco",
  headline: "I build reliable AI systems that survive real production traffic.",
  bioParagraphs: [
    "I'm Melvin Carassco — an engineer focused on bridging the gap between LLM prototypes and production-grade enterprise systems. My work centers on retrieval accuracy, resilient model routing, and stateful agent orchestration.",
    "Rather than treating LLMs as magic black boxes, I design systems with deterministic boundaries: pre-filtered multi-tenant vector search, circuit breakers with jittered failover, evaluation CI gates, and Human-in-the-Loop checkpoints before mutating external state.",
    "Outside of core AI infrastructure, I enjoy building developer tools, local-first platforms, and clean operational interfaces that make complex distributed pipelines easy to inspect and debug.",
  ],
  focusAreas: [
    {
      title: "Hybrid Retrieval & Grounding",
      detail:
        "Combining dense semantic embeddings with BM25 lexical search (RRF), cross-encoder reranking, strict tenant/ACL pre-filtering, and confidence-threshold abstention.",
    },
    {
      title: "Resilient LLM Routing",
      detail:
        "OpenAI-compatible gateways with 3-state circuit breakers, full-jitter backoff, per-tenant RPM/USD budgets, SHA-256 TTL caching, and Prometheus observability.",
    },
    {
      title: "Stateful Agent Orchestration",
      detail:
        "Deterministic DAG and LangGraph state machines with bounded step limits, typed tool allowlists, SQLite WAL checkpoints, and Human-in-the-Loop approval gates.",
    },
  ],
  coreStack: [
    "Python",
    "FastAPI",
    "TypeScript",
    "React",
    "Qdrant",
    "LangGraph",
    "Ollama",
    "Prometheus",
    "Docker",
    "SQLite WAL",
  ],
};
