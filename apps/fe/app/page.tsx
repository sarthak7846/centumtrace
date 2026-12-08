"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Copy,
  Gauge,
  LockKeyhole,
  Network,
  PlayCircle,
  Shield,
  ShieldCheck,
} from "lucide-react";

const traceRows = [
  {
    model: "GPT-5",
    operation: "rag.synthesize",
    trace: "trace_89f2a",
    tokens: "1,420 tokens",
    latency: "284ms",
    cost: "$0.0042",
    dot: "bg-[#10b981]",
    badge: "bg-primary-container/20 text-primary-fixed-dim",
  },
  {
    model: "Claude Sonnet",
    operation: "agent.tool_call",
    trace: "trace_89f2b",
    tokens: "980 tokens",
    latency: "312ms",
    cost: "$0.0029",
    dot: "bg-[#10b981]",
    badge: "bg-tertiary-fixed-dim/15 text-tertiary-fixed-dim",
  },
  {
    model: "Gemini 1.5 Flash",
    operation: "guardrail.pii",
    trace: "trace_89f2c",
    tokens: "410 tokens",
    latency: "118ms",
    cost: "$0.0004",
    dot: "bg-tertiary-fixed-dim",
    badge: "bg-[#181b25] border border-[#464554] text-outline-variant",
  },
];

const capabilities = [
  {
    icon: Network,
    title: "LLM Trace Explorer",
    copy: "End-to-end span waterfall & prompt/response inspection across nested agent loops and tool calls.",
    tone: "primary",
  },
  {
    icon: Gauge,
    title: "Latency & Cost Analytics",
    copy: "P50/P95/P99 percentiles and granular token spend breakdown by model, tenant, and environment.",
    tone: "tertiary",
  },
  {
    icon: ClipboardCheck,
    title: "Automated Evaluations",
    copy: "Continuous quality scoring, hallucination checks, & regression detection in CI/CD and production.",
    tone: "primary",
  },
  {
    icon: Shield,
    title: "Production Guardrails",
    copy: "Real-time PII redaction, prompt injection defense, and policy enforcement with sub-2ms overhead.",
    tone: "success",
  },
];

const sdkCode = `import { aura } from '@aura-ai/sdk';

aura.init({ apiKey: process.env.AURA_API_KEY, env: 'production' });
// All OpenAI, Anthropic & Gemini calls are now traced automatically`;

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copySdkCode = async () => {
    await navigator.clipboard.writeText(sdkCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-background text-inverse-on-surface antialiased">
      <header className="sticky top-0 z-50 w-full border-b border-outline-variant/10 bg-background/80 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="#" className="group flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary-fixed-dim/30 bg-gradient-to-br from-primary-container to-secondary text-xs font-bold text-on-primary ring-1 ring-on-surface-variant/40 transition-all group-hover:ring-primary-fixed-dim">
              A
            </span>
            <span className="font-title-md text-title-md font-bold tracking-tight text-inverse-on-surface">
              Aura
            </span>
            <span className="rounded-full border border-primary-fixed-dim/30 bg-primary-container/20 px-2 py-0.5 font-caption text-caption text-primary-fixed-dim">
              v2.4
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface">Features</Link>
            <Link href="#live-traces" className="font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface">Live Traces</Link>
            <Link href="#evaluations" className="font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface">Evaluations</Link>
            <Link href="#pricing" className="font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface">Pricing</Link>
            <Link href="#docs" className="font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface">Docs</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/auth/signin" className="hidden font-label-md text-label-md text-outline-variant transition-colors hover:text-inverse-on-surface sm:inline-block">
              Sign In
            </Link>
            <Link href="/auth/signup" className="btn-shimmer inline-flex h-10 items-center justify-center rounded-lg bg-gradient-to-r from-primary-container to-secondary px-5 font-label-md text-label-md font-semibold text-on-primary shadow-lg shadow-primary-container/25 transition-all hover:shadow-primary-container/40 active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="dot-grid relative overflow-hidden pb-24 pt-16 lg:pb-32 lg:pt-24">
          <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-primary-container/20 blur-[120px] animate-orb-1" />
          <div className="pointer-events-none absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-tertiary-fixed-dim/15 blur-[110px] animate-orb-2" />

          <div className="relative mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-6 lg:col-span-6">
                <div className="entrance-fade delay-1 inline-flex items-center gap-2.5 rounded-full border border-[#464554]/60 bg-surface-container-low px-3.5 py-1.5 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                  </span>
                  <span className="font-label-sm text-label-sm text-inverse-on-surface">
                    Live Stream Active • &lt; 2ms Tracing Overhead
                  </span>
                </div>

                <h1 className="entrance-fade delay-2 font-headline-xl-mobile text-headline-xl-mobile tracking-tight text-inverse-on-surface md:font-headline-xl md:text-headline-xl">
                  Observability built for{" "}
                  <span className="bg-gradient-to-r from-primary-fixed-dim via-tertiary-fixed-dim to-primary-fixed-dim bg-clip-text text-transparent">
                    production LLM systems.
                  </span>
                </h1>

                <p className="entrance-fade delay-3 max-w-xl font-body-lg text-body-lg text-outline-variant">
                  Inspect every prompt, span, and tool call in real time. Track P50/P95/P99 latency percentiles, monitor token spend across models, and enforce automated guardrails before regressions hit users.
                </p>

                <div className="entrance-fade delay-4 flex flex-wrap items-center gap-4 pt-2">
                  <Link href="/auth/signup" className="btn-shimmer inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-primary-container to-secondary px-6 font-label-md text-label-md font-semibold text-on-primary shadow-lg shadow-primary-container/30 transition-all hover:shadow-primary-container/50 active:scale-[0.99]">
                    <span>Start Free Trial</span>
                    <ArrowRight className="h-[18px] w-[18px]" />
                  </Link>
                  <Link href="#live-traces" className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#464554] bg-surface-container-low px-6 font-label-md text-label-md text-inverse-on-surface transition-all hover:border-primary-fixed-dim/50 hover:bg-surface-container active:scale-[0.99]">
                    <PlayCircle className="h-[18px] w-[18px] text-tertiary-fixed-dim" />
                    <span>View Live Demo</span>
                  </Link>
                </div>

                <div className="entrance-fade delay-5 flex flex-wrap items-center gap-3 pt-4">
                  {[
                    [ShieldCheck, "EU AI Act Ready", "text-[#10b981]"],
                    [LockKeyhole, "SOC2 Type II", "text-primary-fixed-dim"],
                    [BadgeCheck, "ISO 27001", "text-tertiary-fixed-dim"],
                  ].map(([Icon, label, tone]) => (
                    <span key={label as string} className="inline-flex items-center gap-1.5 rounded-full border border-[#464554]/60 bg-surface-container-low/80 px-3 py-1 font-label-sm text-label-sm text-outline-variant">
                      <Icon className={`h-[15px] w-[15px] ${tone as string}`} />
                      {label as string}
                    </span>
                  ))}
                </div>
              </div>

              <div className="entrance-fade delay-4 lg:col-span-6" id="live-traces">
                <div className="overflow-hidden rounded-xl border border-[#464554]/70 bg-surface-container-lowest shadow-2xl shadow-primary-container/10">
                  <div className="flex items-center justify-between border-b border-[#464554]/50 bg-surface-container-low px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#10b981]" />
                      <span className="font-label-md text-label-md font-semibold text-inverse-on-surface">Live Telemetry Stream</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full border border-tertiary-fixed-dim/30 bg-tertiary-fixed-dim/10 px-2.5 py-0.5 font-caption text-caption text-tertiary-fixed-dim">P95: 312ms</span>
                      <span className="font-caption text-caption text-outline-variant">us-east-1</span>
                    </div>
                  </div>

                  <div className="border-b border-[#464554]/30 bg-gradient-to-b from-surface-container-low/40 to-transparent px-5 pb-3 pt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm text-outline-variant">End-to-End Trace Latency (ms)</span>
                      <span className="font-label-sm text-label-sm font-semibold text-[#10b981]">-14.2% vs baseline</span>
                    </div>
                    <svg className="h-16 w-full overflow-visible" fill="none" viewBox="0 0 420 72" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="sparkGrad" x1="0" x2="420" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="50%" stopColor="#c0c1ff" />
                          <stop offset="100%" stopColor="#4cd7f6" />
                        </linearGradient>
                      </defs>
                      <path className="sparkline-path" d="M0 54 C 30 50, 48 22, 76 28 C 104 34, 122 14, 154 20 C 186 26, 206 46, 238 38 C 270 30, 290 12, 324 18 C 358 24, 382 32, 420 14" stroke="url(#sparkGrad)" strokeLinecap="round" strokeWidth="2.5" />
                      <circle cx="420" cy="14" fill="#4cd7f6" r="4" />
                    </svg>
                  </div>

                  <div className="divide-y divide-[#464554]/30">
                    {traceRows.map((trace) => (
                      <div key={trace.trace} className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-surface-container-low/60">
                        <div className="flex items-center gap-3">
                          <span className={`h-2 w-2 rounded-full ${trace.dot}`} />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-label-md text-label-md font-semibold text-inverse-on-surface">{trace.model}</span>
                              <span className={`rounded px-2 py-0.5 font-caption text-caption ${trace.badge}`}>{trace.operation}</span>
                            </div>
                            <p className="mt-0.5 font-caption text-caption text-outline-variant">{trace.trace} • {trace.tokens}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-label-sm text-label-sm font-semibold text-inverse-on-surface">{trace.latency}</span>
                          <p className="font-caption text-caption text-[#10b981]">{trace.cost}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#464554]/30 bg-surface-container-lowest/60 py-20 lg:py-24" id="features">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14 max-w-2xl">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim">Core Capabilities</span>
              <h2 className="mt-2 font-headline-lg-mobile text-headline-lg-mobile text-inverse-on-surface md:font-headline-lg md:text-headline-lg">
                Full-stack visibility from prompt to production.
              </h2>
              <p className="mt-3 font-body-lg text-body-lg text-outline-variant">
                Built for engineering teams shipping multi-model agents, RAG pipelines, and enterprise copilots.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                const tone =
                  capability.tone === "tertiary"
                    ? "border-tertiary-fixed-dim/30 bg-tertiary-fixed-dim/15 text-tertiary-fixed-dim"
                    : capability.tone === "success"
                      ? "border-[#10b981]/30 bg-[#10b981]/15 text-[#10b981]"
                      : "border-primary-fixed-dim/30 bg-primary-container/15 text-primary-fixed-dim";

                return (
                  <div key={capability.title} id={capability.title === "Automated Evaluations" ? "evaluations" : undefined} className="group rounded-xl border border-[#464554]/60 bg-surface-container-low p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-fixed-dim/60 hover:shadow-xl hover:shadow-primary-container/10">
                    <div className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg border transition-transform group-hover:scale-105 ${tone}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-title-md text-title-md text-inverse-on-surface">{capability.title}</h3>
                    <p className="font-body-md text-body-md text-outline-variant">{capability.copy}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-t border-[#464554]/30 py-20 lg:py-24" id="docs">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed-dim">Zero-Friction SDK</span>
                <h2 className="font-headline-md text-headline-md text-inverse-on-surface">Instrument your LLM stack in 3 lines of code.</h2>
                <p className="font-body-md text-body-md text-outline-variant">
                  Drop-in OpenTelemetry-compatible SDK for TypeScript and Python. Works seamlessly with OpenAI, Anthropic, Google Gemini, and LangChain.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-[#464554]/70 bg-surface-container-lowest shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#464554]/50 bg-surface-container-low px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-[#464554]" />
                      <span className="h-3 w-3 rounded-full bg-[#464554]" />
                      <span className="h-3 w-3 rounded-full bg-[#464554]" />
                      <span className="ml-2 font-caption text-caption text-outline-variant">index.ts</span>
                    </div>
                    <button type="button" onClick={copySdkCode} className="inline-flex items-center gap-1.5 rounded-md border border-[#464554]/70 bg-background px-3 py-1 font-label-sm text-label-sm text-outline-variant transition-all hover:border-primary-fixed-dim/50 hover:text-inverse-on-surface">
                      {copied ? <Check className="h-[15px] w-[15px] text-[#10b981]" /> : <Copy className="h-[15px] w-[15px]" />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-inverse-on-surface"><code><span className="text-primary-fixed-dim">import</span>{" { aura } "}<span className="text-primary-fixed-dim">from</span>{" "}
                    <span className="text-[#10b981]">{`'@aura-ai/sdk'`}</span>{";\n\n"}
                    <span className="text-tertiary-fixed-dim">aura</span>.<span className="text-primary-fixed-dim">init</span>{"({ apiKey: process.env."}<span className="text-inverse-on-surface">AURA_API_KEY</span>{`, env: `}<span className="text-[#10b981]">{`'production'`}</span>{` });\n`}
                    <span className="text-outline-variant">{"// All OpenAI, Anthropic & Gemini calls are now traced automatically"}</span></code></pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#464554]/30 py-16 lg:py-20" id="get-started">
          <div className="mx-auto max-w-5xl px-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#464554]/70 bg-gradient-to-br from-surface-container-low via-surface-container-low to-primary-container/20 p-8 text-center md:p-12">
              <div className="relative z-10 mx-auto max-w-2xl space-y-5">
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-inverse-on-surface md:font-headline-lg md:text-headline-lg">Ready to ship reliable AI?</h2>
                <p className="font-body-lg text-body-lg text-outline-variant">Start tracing production LLM requests in under 2 minutes. Free tier includes 100k spans/month.</p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <Link href="/auth/signup" className="btn-shimmer inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-primary-container to-secondary px-7 font-label-md text-label-md font-semibold text-on-primary shadow-lg shadow-primary-container/30 transition-all hover:shadow-primary-container/50 active:scale-[0.99]">
                    Start Free Trial
                  </Link>
                  <Link href="#docs" className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#464554] bg-surface-container-lowest px-6 font-label-md text-label-md text-inverse-on-surface transition-all hover:border-primary-fixed-dim/50">
                    Read Documentation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#464554]/30 bg-surface-container-lowest py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-primary-fixed-dim/30 bg-gradient-to-br from-primary-container to-secondary text-[9px] font-bold text-on-primary">A</span>
            <span className="font-label-md text-label-md font-semibold text-inverse-on-surface">Aura</span>
            <span className="font-caption text-caption text-outline-variant">© 2025 Aura AI, Inc.</span>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Security", "Status"].map((label) => (
              <Link key={label} href="#" className="font-label-sm text-label-sm text-outline-variant transition-colors hover:text-inverse-on-surface">{label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
