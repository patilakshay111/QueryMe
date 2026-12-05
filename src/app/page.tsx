"use client";

import { useChat } from "@ai-sdk/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/* ───── data ───── */

const SUGGESTED = [
  { q: "What AI systems has he built?", icon: "🔧" },
  { q: "Tell me about his RAG and agent experience", icon: "🤖" },
  { q: "What trading systems has he built?", icon: "📈" },
  { q: "Why should we hire Akshay?", icon: "💡" },
  { q: "What's his tech stack?", icon: "⚡" },
  { q: "Tell me about his production support experience", icon: "🏢" },
];

const PROJECTS = [
  {
    name: "RetrieverOS Hybrid RAG",
    desc: "Enterprise-grade multi-workspace AI knowledge platform for secure document search and chat — architected to scale to tens of thousands of concurrent users",
    tags: ["Python", "Hybrid RAG", "Secure Search"],
    code: "https://github.com/patilakshay111/RetrieverOS-hybrid-RAG",
    gradient: "from-pink-400 to-purple-400",
    glow: "rgba(249,168,201,0.12)",
    span: "md:col-span-2",
  },
  {
    name: "Hybrid RAG Studio",
    desc: "Production-minded hybrid RAG — FastAPI, LangGraph, FAISS, BM25, reranking, citations, Streamlit",
    tags: ["FastAPI", "LangGraph", "FAISS"],
    code: "https://github.com/patilakshay111/hybrid-rag-studio",
    gradient: "from-emerald-300 to-teal-400",
    glow: "rgba(168,230,207,0.15)",
    span: "",
  },
  {
    name: "Unsloth QLoRA Finetune",
    desc: "Fine-tune Llama 3.2 3B with Unsloth QLoRA — local training, inference and GGUF export",
    tags: ["Unsloth", "QLoRA", "Llama 3.2"],
    code: "https://github.com/patilakshay111/Unsloth-finetune_LLM_QLoRA",
    gradient: "from-amber-300 to-orange-400",
    glow: "rgba(255,203,164,0.15)",
    span: "",
  },
  {
    name: "Self-Healing Docs",
    desc: "GitHub Action that auto-detects stale docs from code changes and opens fix PRs",
    tags: ["Python", "GitHub Action", "Docs"],
    code: "https://github.com/patilakshay111/Project-self-healing-docs-with-PR",
    gradient: "from-rose-300 to-pink-400",
    glow: "rgba(232,160,191,0.15)",
    span: "",
  },
  {
    name: "Modeldeck AI Influencer",
    desc: "AI model studio — image, video and upscale with consistent characters, node-graph canvas, MCP endpoint",
    tags: ["TypeScript", "MCP", "Image/Video"],
    code: "https://github.com/patilakshay111/Modeldeck-Ai-Influencer",
    gradient: "from-orange-300 to-rose-400",
    glow: "rgba(255,203,164,0.12)",
    span: "",
  },
  {
    name: "Village Verse AI Agents",
    desc: "Virtual village of autonomous LLM agents — memory, relationships, emergent collaboration",
    tags: ["Multi-Agent", "Python", "LLM"],
    code: "https://github.com/patilakshay111/Village_Verse_AI_agents",
    gradient: "from-sky-300 to-indigo-400",
    glow: "rgba(168,216,234,0.15)",
    span: "md:col-span-2",
  },
];

const EXPERIENCE = [
  {
    role: "Associate — Independent Software Developer",
    company: "AI Applications & Automation",
    location: "Pune, India",
    period: "Apr 2024 – Jul 2026",
    gradient: "from-pink-400 to-purple-400",
    bgTint: "bg-pink-50",
    icon: "🚀",
    highlights: [
      { metric: "6+", label: "Years enterprise IT" },
      { metric: "17mo", label: "RetrieverOS hybrid RAG" },
      { metric: "9mo", label: "ModelDeck AI studio" },
    ],
    bullets: [
      "Hands-on AI automation with Python and LangGraph — RAG workflows and agentic systems",
      "Agentic AI + RAG initiatives with Alerta, Grafana, Jira for monitoring and delivery",
      "Private trading repos: paper-trading agents, futures arbitrage, L2 liquidity, MT5 automation",
    ],
  },
  {
    role: "Technical and Business Operations Analyst",
    company: "Amdocs",
    location: "India",
    period: "Nov 2022 – Feb 2024",
    gradient: "from-sky-300 to-teal-400",
    bgTint: "bg-sky-50",
    icon: "🤖",
    highlights: [
      { metric: "24/7", label: "On-call prod support" },
      { metric: "SLA", label: "Focused incident comms" },
      { metric: "Prod", label: "Deploy support" },
    ],
    bullets: [
      "Production monitoring + log/batch triage across Unix estates — the observability muscle behind his RAG/agent pipelines (Grafana, Alerta, tracing)",
      "Control-M and Netcool remediation with 24/7 on-call discipline via Remedy",
      "Production deployment support, operational reports and stakeholder updates",
    ],
  },
  {
    role: "Senior Executive",
    company: "Cognizant",
    location: "India",
    period: "Jun 2021 – Oct 2022",
    gradient: "from-amber-300 to-rose-400",
    bgTint: "bg-amber-50",
    icon: "⚙️",
    highlights: [
      { metric: "SQL", label: "Unix/Linux monitoring" },
      { metric: "AI", label: "Ops behind AI builds" },
      { metric: "100%", label: "Service continuity" },
    ],
    bullets: [
      "SQL + Unix/Linux monitoring and incident management — data-layer fluency reused in PostgreSQL/vector-DB-backed RAG work",
      "Application and production support for client-facing IT environments",
      "Coordinated with internal teams and clients to resolve application issues",
    ],
  },
  {
    role: "Executive",
    company: "WNS Global Services",
    location: "India",
    period: "Nov 2019 – May 2021",
    gradient: "from-emerald-300 to-teal-400",
    bgTint: "bg-emerald-50",
    icon: "🛡️",
    highlights: [
      { metric: "Dev", label: "Ops-to-build foundation" },
      { metric: "24/7", label: "Ops culture" },
      { metric: "6.5y", label: "Total journey starts" },
    ],
    bullets: [
      "IT operations and production-support in a service-delivery environment",
      "Monitoring, troubleshooting, incident handling and stakeholder communication",
      "Foundation for the production-support discipline behind his AI builds",
    ],
  },
];

const SKILLS = [
  { cat: "Agentic AI", items: ["LangGraph", "LangChain", "LlamaIndex", "MCP", "Multi-Agent", "Agno"], color: "#C4B5E0" },
  { cat: "RAG & LLM Eng", items: ["Hybrid RAG", "BM25", "Embeddings", "Reranking", "Prompt Engineering", "Tool Calling"], color: "#A8D8EA" },
  { cat: "LLM Finetune & Eval", items: ["Unsloth", "LoRA", "QLoRA", "Ragas", "DeepEval", "Langfuse"], color: "#A8E6CF" },
  { cat: "Backend", items: ["Python", "FastAPI", "Pydantic", "AsyncIO", "REST APIs", "Streamlit"], color: "#F9A8C9" },
  { cat: "Data & Trading", items: ["FAISS", "ChromaDB", "Qdrant", "Upstox WS", "LOB Data", "Paper Trading"], color: "#FFCBA4" },
  { cat: "Cloud & DevOps", items: ["Docker", "AWS", "GitHub Actions", "Grafana", "Control-M", "Linux"], color: "#E8A0BF" },
];

const MARQUEE_SKILLS = [
  "Python", "TypeScript", "SQL", "LangGraph", "LangChain", "LlamaIndex",
  "MCP", "RAG", "FAISS", "FastAPI", "Streamlit", "Next.js", "React",
  "Docker", "AWS", "Unsloth", "QLoRA", "Multi-Agent", "Guardrails", "LLM Eval",
  "SQL", "PostgreSQL", "Grafana", "Control-M", "C++", "Trading",
];

const OSS = [
  { repo: "patilakshay111/original-builds", count: 9, color: "#C4B5E0" },
  { repo: "patilakshay111/infra-study", count: 11, color: "#A8D8EA" },
  { repo: "patilakshay111/total-repos", count: 21, color: "#A8E6CF" },
];

/* ───── helpers ───── */

function getMessageText(msg: { parts: Array<{ type: string; text?: string }> }) {
  return msg.parts.filter((p) => p.type === "text").map((p) => p.text ?? "").join("");
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          let s = 0;
          const step = (t: number) => {
            if (!s) s = t;
            const p = Math.min((t - s) / 1500, 1);
            setCount(Math.floor((1 - Math.pow(1 - p, 3)) * value));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ───── variants ───── */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };
const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

/* ───── page ───── */

export default function Home() {
  const { messages, sendMessage, status, error } = useChat();
  const [input, setInput] = useState("");
  // Live GitHub data — auto-fetched from /api/github/summary (24h cached).
  // Falls back to curated PROJECTS/OSS below if GitHub is unreachable.
  const [live, setLive] = useState<null | {
    projects: { name: string; desc: string; tags: string[]; code: string; gradient: string; glow: string; span: string }[];
    original: number; total: number; forks: number;
  }>(null);

  useEffect(() => {
    fetch("/api/github/summary")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!d || !Array.isArray(d.projects)) return;
        const grads = [
          { gradient: "from-pink-400 to-purple-400", glow: "rgba(249,168,201,0.12)" },
          { gradient: "from-emerald-300 to-teal-400", glow: "rgba(168,230,207,0.15)" },
          { gradient: "from-amber-300 to-orange-400", glow: "rgba(255,203,164,0.15)" },
          { gradient: "from-rose-300 to-pink-400", glow: "rgba(232,160,191,0.15)" },
          { gradient: "from-orange-300 to-rose-400", glow: "rgba(255,203,164,0.12)" },
          { gradient: "from-sky-300 to-indigo-400", glow: "rgba(168,216,234,0.15)" },
        ];
        const PINNED = ["retrieveros-hybrid-rag", "project-self-healing-docs-with-pr"];
        const ordered = [...d.projects].sort((a: { name: string }, b: { name: string }) => {
          const ai = PINNED.indexOf(a.name.toLowerCase());
          const bi = PINNED.indexOf(b.name.toLowerCase());
          return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
        });
        setLive({
          projects: ordered.slice(0, 6).map((p: { name: string; desc: string; lang: string | null; url: string; stars: number }, i: number) => ({
            name: p.name,
            desc: p.name.toLowerCase() === "retrieveros-hybrid-rag"
              ? "Enterprise-grade multi-workspace AI knowledge platform for secure document search and chat — architected to scale to tens of thousands of concurrent users"
              : p.desc,
            tags: [p.lang, p.stars > 0 ? `${p.stars} ★` : "GitHub"].filter(Boolean) as string[],
            code: p.url,
            gradient: grads[i % grads.length].gradient,
            glow: grads[i % grads.length].glow,
            span: p.name.toLowerCase() === "retrieveros-hybrid-rag" ? "md:col-span-2" : "",
          })),
          original: d.original, total: d.total, forks: d.forks,
        });
      })
      .catch(() => {});
  }, []);

  const projects = live?.projects ?? PROJECTS;
  const oss = live
    ? [
        { repo: "patilakshay111/original-builds", count: live.original, color: "#C4B5E0" },
        { repo: "patilakshay111/infra-study", count: live.forks, color: "#A8D8EA" },
        { repo: "patilakshay111/total-repos", count: live.total, color: "#A8E6CF" },
      ]
    : OSS;
  const endRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const isLoading = status === "streaming" || status === "submitted";

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  // Scroll only the chat message box — never the whole page.
  useEffect(() => {
    const box = boxRef.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  function ask(q: string) {
    sendMessage({ text: q });
    chatRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  }

  return (
    <>
      <div className="aurora" />
      <div className="noise" />

      <main className="relative z-10">
        {/* ── NAV ── */}
        <nav className="fixed top-0 inset-x-0 z-50 glass">
          <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white font-bold text-xs animate-pulse-glow">
                AP
              </div>
              <span className="font-semibold text-sm text-[#2D2235]/80">Akshay Patil · QueryMe</span>
            </div>
            <div className="flex items-center gap-5 text-sm">
              {["Experience", "Projects", "Skills", "Ask AI"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="text-[#2D2235]/35 hover:text-[#2D2235]/80 transition font-medium hidden sm:block">
                  {l}
                </a>
              ))}
              <a href="https://github.com/patilakshay111" target="_blank" rel="noopener" className="text-[#2D2235]/35 hover:text-[#2D2235]/80 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/patilakshay111" target="_blank" rel="noopener" className="text-[#2D2235]/35 hover:text-[#2D2235]/80 transition">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
          {/* Floating pastel orbs */}
          <div className="absolute top-20 left-[8%] w-36 h-36 rounded-full bg-pink-300/25 blur-3xl animate-float" />
          <div className="absolute top-40 right-[12%] w-28 h-28 rounded-full bg-purple-300/20 blur-3xl animate-float-2" />
          <div className="absolute bottom-32 left-[20%] w-24 h-24 rounded-full bg-amber-200/25 blur-3xl animate-float-3" />
          <div className="absolute bottom-20 right-[25%] w-32 h-32 rounded-full bg-sky-300/20 blur-3xl animate-float" />
          <div className="absolute top-[30%] left-[50%] w-20 h-20 rounded-full bg-green-200/15 blur-2xl animate-float-2" />

          <motion.div style={{ opacity: heroOpacity, scale: heroScale, y: heroY }} className="text-center relative z-10 max-w-5xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium glass mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-600 font-semibold">Open to AI Engineer roles</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[0.9] mb-6"
            >
              <span className="text-[#2D2235]">Hi, I&apos;m </span>
              <span className="grad-text-rainbow">Akshay</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-xl sm:text-2xl text-[#6B5E7B] font-medium max-w-2xl mx-auto mb-4"
            >
              I build <span className="text-pink-500 font-semibold">autonomous AI</span> that{" "}
              <span className="text-purple-500 font-semibold">reasons, retrieves and ships</span> to production
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-[#A89BB5] mb-10"
            >
              6+ years · AI Automation + Production Support · RAG & LangGraph · Pune, India
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <a href="#ask-ai" className="group px-7 py-3.5 rounded-2xl bg-gradient-to-r from-pink-400 to-purple-400 text-white font-semibold text-sm shadow-lg shadow-pink-400/25 hover:shadow-pink-400/40 transition-all hover:-translate-y-0.5">
                💬 Ask My AI Portfolio
                <span className="ml-1 inline-block group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="#experience" className="px-7 py-3.5 rounded-2xl glass text-[#6B5E7B] font-semibold text-sm hover:text-[#2D2235] hover:border-pink-300/40 transition-all hover:-translate-y-0.5">
                View Experience
              </a>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute -bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-xs text-[#A89BB5]/50">scroll</span>
              <div className="w-5 h-8 rounded-full border border-[#C4B5E0]/30 flex items-start justify-center p-1">
                <div className="w-1 h-2 rounded-full bg-pink-400/40 animate-scroll" />
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ── SKILL MARQUEE ── */}
        <section className="py-8 overflow-hidden border-y border-[#C4B5E0]/10">
          <div className="animate-marquee flex gap-8 whitespace-nowrap">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((s, i) => (
              <span key={i} className="text-sm font-medium text-[#C4B5E0]/50 hover:text-[#6B5E7B] transition cursor-default flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-pink-400/40" />
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* ── STATS ── */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              {[
                { v: 6, s: "+", l: "Years Exp", bg: "bg-pink-50", color: "text-pink-500" },
                { v: live?.original ?? 9, s: "+", l: "AI Builds", bg: "bg-purple-50", color: "text-purple-500" },
                { v: live?.total ?? 21, s: "", l: "Public Repos", bg: "bg-sky-50", color: "text-sky-500" },
                { v: 4, s: "", l: "Companies", bg: "bg-emerald-50", color: "text-emerald-500" },
              ].map((s) => (
                <motion.div
                  key={s.l}
                  variants={scaleIn}
                  className={`glass rounded-2xl p-6 text-center hover:border-pink-300/30 transition group ${s.bg}/50`}
                >
                  <div className={`text-4xl font-black ${s.color}`}>
                    <Counter value={s.v} suffix={s.s} />
                  </div>
                  <div className="text-xs text-[#A89BB5] mt-1 font-medium tracking-wide uppercase">{s.l}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest text-pink-400 uppercase mb-3">Career</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-[#2D2235]">
                Work <span className="grad-text-warm">Experience</span>
              </motion.h2>
            </motion.div>

            <motion.div className="space-y-6" initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
              {EXPERIENCE.map((exp) => (
                <motion.div
                  key={exp.role}
                  variants={fadeUp}
                  className="glass rounded-2xl p-6 md:p-8 card-glow group"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4 mb-5">
                    <span className="text-3xl">{exp.icon}</span>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#2D2235]">{exp.role}</h3>
                      <p className={`text-sm font-semibold bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="text-xs text-[#A89BB5] bg-[#F5EFF8] px-3 py-1 rounded-full whitespace-nowrap self-start font-medium">{exp.period}</span>
                  </div>

                  {/* Metric pills */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    {exp.highlights.map((h) => (
                      <div key={h.label} className="bg-[#FFF0EB]/60 rounded-xl p-3 text-center border border-pink-200/20">
                        <div className={`text-xl font-black bg-gradient-to-r ${exp.gradient} bg-clip-text text-transparent`}>{h.metric}</div>
                        <div className="text-[10px] text-[#A89BB5] mt-0.5 leading-tight">{h.label}</div>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="text-sm text-[#6B5E7B]/70 leading-relaxed flex gap-2.5">
                        <span className="text-pink-400 mt-0.5 shrink-0">▸</span>
                        <span className="group-hover:text-[#6B5E7B] transition">{b}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 glass rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <span className="text-3xl">🎓</span>
              <div className="flex-1">
                <h3 className="font-bold text-[#2D2235]">B.E. Civil — Pune University (2018)</h3>
                <p className="text-sm grad-text-warm font-semibold">IIT Guwahati Certification in AI & Machine Learning</p>
              </div>
              <span className="text-xs text-[#A89BB5] bg-[#F5EFF8] px-3 py-1 rounded-full whitespace-nowrap font-medium">Pune, India</span>
            </motion.div>
          </div>
        </section>

        {/* ── PROJECTS (Bento Grid) ── */}
        <section id="projects" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest text-purple-400 uppercase mb-3">Portfolio</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-[#2D2235]">
                What I&apos;ve <span className="grad-text-warm">Built</span>
              </motion.h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              {projects.map((p) => (
                <motion.div
                  key={p.name}
                  variants={fadeUp}
                  className={`glass rounded-2xl p-6 card-glow group ${p.span}`}
                  style={{ ["--glow" as string]: p.glow }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className={`text-lg font-bold bg-gradient-to-r ${p.gradient} bg-clip-text text-transparent`}>
                      {p.name}
                    </h3>
                    <div className="flex gap-2 text-xs font-medium">
                      {("live" in p && (p as { live?: string }).live) && (
                        <a href={(p as { live?: string }).live!} target="_blank" rel="noopener" className="text-emerald-500/60 hover:text-emerald-500 transition">Live ↗</a>
                      )}
                      <a href={p.code} target="_blank" rel="noopener" className="text-[#A89BB5] hover:text-[#6B5E7B] transition">Code ↗</a>
                    </div>
                  </div>
                  <p className="text-sm text-[#6B5E7B]/60 leading-relaxed mb-4 group-hover:text-[#6B5E7B]/90 transition">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="text-[11px] px-2.5 py-1 rounded-lg bg-[#F5EFF8]/80 text-[#6B5E7B]/70 font-medium border border-purple-200/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest text-sky-400 uppercase mb-3">Expertise</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-[#2D2235]">
                Tech <span className="grad-text">Stack</span>
              </motion.h2>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
            >
              {SKILLS.map((s) => (
                <motion.div key={s.cat} variants={fadeUp} className="glass rounded-2xl p-5 card-glow group">
                  <div className="text-sm font-bold mb-3 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
                    <span style={{ color: s.color }}>{s.cat}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((item) => (
                      <span key={item} className="text-xs px-2.5 py-1.5 rounded-lg bg-[#F5EFF8]/60 text-[#6B5E7B]/70 font-medium border border-purple-200/15 group-hover:text-[#6B5E7B] group-hover:border-purple-200/30 transition">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── OPEN SOURCE ── */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-3">GitHub</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-[#2D2235]">
                Code in <span className="grad-text-warm">Public</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[#A89BB5] mt-3">{live ? `${live.original} original builds + ${live.forks} infra repos studied, ${live.total} public total · auto-synced daily` : "Auto-synced daily from GitHub"}</motion.p>
            </motion.div>

            <motion.div className="grid md:grid-cols-3 gap-4" initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
              {oss.map((o) => (
                <motion.a
                  key={o.repo}
                  variants={scaleIn}
                  href={`https://github.com/patilakshay111?tab=repositories`}
                  target="_blank"
                  rel="noopener"
                  className="glass rounded-2xl p-6 card-glow block text-center group"
                >
                  <div className="text-5xl font-black mb-2" style={{ color: o.color }}>
                    <Counter value={o.count} />
                  </div>
                  <div className="text-xs text-[#A89BB5] font-medium">repos</div>
                  <div className="text-sm font-semibold text-[#6B5E7B] mt-1 group-hover:text-[#2D2235] transition">{o.repo.split("/")[1]}</div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── ASK AI ── */}
        <section id="ask-ai" ref={chatRef} className="py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
              <motion.p variants={fadeUp} className="text-sm font-semibold tracking-widest text-pink-400 uppercase mb-3">AI-Powered</motion.p>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-[#2D2235]">
                Ask <span className="grad-text-rainbow">Anything</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-[#A89BB5] mt-3">Powered by Gemini — every answer grounded in real work</motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden shadow-2xl shadow-pink-300/10"
            >
              <div className="border-b border-[#C4B5E0]/15 px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-medium text-[#A89BB5]">AI Portfolio Assistant</span>
                </div>
                <span className="text-[10px] text-[#C4B5E0] bg-purple-100/50 px-2.5 py-0.5 rounded-full font-medium">Gemini</span>
              </div>

              <div ref={boxRef} className="h-[420px] overflow-y-auto p-5 space-y-4">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center">
                    <div className="text-5xl mb-4 animate-float">💬</div>
                    <p className="text-[#A89BB5] mb-6 text-sm">Pick a question or type your own</p>
                    <div className="flex flex-wrap gap-2 justify-center max-w-lg">
                      {SUGGESTED.map((s) => (
                        <button
                          key={s.q}
                          onClick={() => ask(s.q)}
                          className="text-xs px-3.5 py-2 rounded-xl glass text-[#6B5E7B]/60 hover:text-[#6B5E7B] hover:border-pink-300/40 transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <span>{s.icon}</span> {s.q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-br-sm shadow-lg shadow-pink-400/20"
                        : "bg-white/80 border border-[#C4B5E0]/15 text-[#6B5E7B] rounded-bl-sm shadow-sm"
                    }`}>
                      <div className="whitespace-pre-wrap">
                        {m.role === "assistant" ? (
                          <div className="chat-md">
                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{getMessageText(m)}</ReactMarkdown>
                          </div>
                        ) : (
                          getMessageText(m)
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {isLoading && messages.length > 0 && messages[messages.length - 1]?.role !== "assistant" && (
                  <div className="flex justify-start">
                    <div className="bg-white/80 border border-[#C4B5E0]/15 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 shadow-sm">
                      <span className="typing-dot w-2 h-2 bg-pink-400 rounded-full" />
                      <span className="typing-dot w-2 h-2 bg-purple-400 rounded-full" />
                      <span className="typing-dot w-2 h-2 bg-sky-400 rounded-full" />
                    </div>
                  </div>
                )}
                {error && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm px-4 py-3 text-sm leading-relaxed bg-amber-50 border border-amber-200/60 text-[#6B5E7B] shadow-sm">
                      <span className="font-semibold">Chat is offline. </span>
                      Add your free Gemini key to <span className="font-mono">.env.local</span> as{" "}
                      <span className="font-mono">GOOGLE_GENERATIVE_AI_API_KEY</span> (get one at{" "}
                      <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" className="underline">aistudio.google.com/apikey</a>
                      ), then restart the dev server.
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <form onSubmit={submit} className="border-t border-[#C4B5E0]/15 p-4 flex gap-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about my projects, skills, experience..."
                  className="flex-1 bg-[#F5EFF8]/50 border border-[#C4B5E0]/20 rounded-xl px-4 py-2.5 text-sm text-[#2D2235] placeholder-[#A89BB5]/60 focus:outline-none focus:border-pink-400/50 focus:ring-1 focus:ring-pink-400/20 transition"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-pink-400 to-purple-400 hover:opacity-90 disabled:opacity-30 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer disabled:cursor-not-allowed shadow-lg shadow-pink-400/20"
                >
                  Send
                </button>
              </form>
            </motion.div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-3xl p-12 md:p-16"
          >
            {/* Soft gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-sky-400 opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            <div className="absolute top-0 left-[20%] w-64 h-64 rounded-full bg-amber-200/30 blur-3xl animate-float" />
            <div className="absolute bottom-0 right-[20%] w-48 h-48 rounded-full bg-sky-300/30 blur-3xl animate-float-2" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">Let&apos;s build something <br className="hidden sm:block" />together</h2>
              <p className="text-white/70 mb-8 max-w-lg mx-auto text-sm md:text-base">
                I build agents, RAG systems and trading automation — ask QueryMe anything about how they work.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <a href="mailto:asp7276@gmail.com" className="px-7 py-3.5 rounded-2xl bg-white text-pink-500 font-bold text-sm hover:bg-white/90 transition shadow-xl hover:-translate-y-0.5">
                  Get in touch →
                </a>
                <a href="https://github.com/patilakshay111" target="_blank" rel="noopener" className="px-7 py-3.5 rounded-2xl bg-white/15 text-white font-bold text-sm hover:bg-white/25 transition border border-white/25 hover:-translate-y-0.5">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/patilakshay111" target="_blank" rel="noopener" className="px-7 py-3.5 rounded-2xl bg-white/15 text-white font-bold text-sm hover:bg-white/25 transition border border-white/25 hover:-translate-y-0.5">
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="text-center py-10 border-t border-[#C4B5E0]/10 text-xs text-[#A89BB5]">
          <p>Built with Next.js + Gemini AI (free tier) + Framer Motion · QueryMe for Akshay</p>
          <p className="mt-2">
            <a href="https://github.com/patilakshay111/QueryMe" target="_blank" rel="noopener" className="hover:text-[#6B5E7B] transition">View source ↗</a>
          </p>
        </footer>
      </main>
    </>
  );
}
