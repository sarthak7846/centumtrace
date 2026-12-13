"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Code,
  Coins,
  Copy,
  Gauge,
  LockKeyhole,
  Network,
  PlayCircle,
  Shield,
  ShieldCheck,
} from "lucide-react";
import { BiMoney } from "react-icons/bi";

const traceRows = [
  {
    model: "GPT-5",
    // operation: "rag.synthesize",
    trace: "trace_89f2a",
    tokens: "1,420 tokens",
    latency: "284ms",
    cost: "$0.0042",
    dot: "bg-[#10b981]",
    badge: "bg-primary-container/20 text-primary-fixed-dim",
  },
  {
    model: "Claude Sonnet",
    // operation: "agent.tool_call",
    trace: "trace_89f2b",
    tokens: "980 tokens",
    latency: "312ms",
    cost: "$0.0029",
    dot: "bg-[#10b981]",
    badge: "bg-tertiary-fixed-dim/15 text-tertiary-fixed-dim",
  },
  {
    model: "Gemini 1.5 Flash",
    // operation: "guardrail.pii",
    trace: "trace_89f2c",
    tokens: "410 tokens",
    latency: "118ms",
    cost: "$0.0004",
    dot: "bg-tertiary-fixed-dim",
    badge: "bg-[#181b25] border border-outline-variant ",
  },
];

const capabilities = [
  {
    icon: Network,
    title: "End-to-End Trace Inspection",
    copy: "Inspect LLM requests, prompts, responses, model information, and execution details from a centralized trace explorer.",
    tone: "primary",
  },
  {
    icon: Gauge,
    title: "Performance Analytics",
    copy: "Monitor request volume, success and error rates, average latency, and latency percentiles.",
    tone: "tertiary",
  },
  {
    icon: Coins,
    title: "Token & Cost Tracking",
    copy: "Track token consumption and estimated costs across your LLM requests and models.",
    tone: "primary",
  },
  {
    icon: Code,
    title: "Developer-First SDK",
    copy: "Instrument your TypeScript applications and send trace data to your observability platform with a simple SDK integration.",
    tone: "success",
  },
];

const sdkCode = `import { Observe } from '@observe/sdk';

const observe = new Observe({
  apiKey: process.env.OBSERVE_API_KEY,
  baseUrl: 'https://api.your-domain.com',
});

// Initialize once to start capturing supported LLM calls
`;

const LandingPage = ({ isAuthenticated }: { isAuthenticated: boolean }) => {
  const [copied, setCopied] = useState(false);

  const copySdkCode = async () => {
    await navigator.clipboard.writeText(sdkCode);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-background antialiased">
      <header className="sticky top-0 z-50 w-full border-b border-outline-variant/10 bg-background/80 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Link href="#" className="group flex items-center gap-3">
            <span className="material-symbols-outlined text-emerald-400 text-[20px]">
              legend_toggle
            </span>
            <span className="font-title-md text-title-md font-bold tracking-tight">
              Centum Trace
            </span>
            {/* <span className="rounded-full border border-primary-fixed-dim/30 bg-primary-container/20 px-2 py-0.5 font-caption text-caption text-primary-fixed-dim">
              v2.4
            </span> */}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="#features"
              className="font-label-md text-label-md transition-colors"
            >
              Features
            </Link>
            {/* <Link
              href="#live-traces"
              className="font-label-md text-label-md transition-colors"
            >
              Live Traces
            </Link> */}
            {/* <Link
              href="#evaluations"
              className="font-label-md text-label-md transition-colors"
            >
              Evaluations
            </Link> */}
            {/* <Link
              href="#pricing"
              className="font-label-md text-label-md  transition-colors hover:"
            >
              Pricing
            </Link> */}
            <Link
              href="#docs"
              className="font-label-md text-label-md transition-colors"
            >
              SDK Integration
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            {!isAuthenticated && (
              <Link
                href="/auth/signin"
                className="hidden font-label-md text-label-md transition-colors sm:inline-block"
              >
                Sign In
              </Link>
            )}
            <Link
              href={isAuthenticated ? "/dashboard" : `/auth/signup`}
              className="btn-shimmer cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
            >
              {isAuthenticated ? "Go to Dashboard" : "Get Started"}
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
                {/* <div className="entrance-fade delay-1 inline-flex items-center gap-2.5 rounded-full border border-outline-variant/60 bg-surface-container-low px-3.5 py-1.5 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10b981] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                  </span>
                  <span className="font-label-sm text-label-sm ">
                    Live Stream Active • &lt; 2ms Tracing Overhead
                  </span>
                </div> */}

                <h1 className="entrance-fade delay-2 font-headline-xl-mobile text-headline-xl-mobile tracking-tight md:font-headline-xl md:text-headline-xl">
                  Observability built for{" "}
                  <span className="bg-linear-to-r from-primary-fixed-dim via-tertiary-fixed-dim to-primary-fixed-dim bg-clip-text text-transparent">
                    production LLM systems.
                  </span>
                </h1>

                <p className="entrance-fade delay-3 max-w-xl font-body-lg text-body-lg ">
                  Understand every LLM request. Track performance, usage, and
                  cost. Trace your LLM applications, inspect prompts and
                  responses, monitor latency and token usage, and understand
                  where your AI workloads spend time and money — all from one
                  dashboard.
                </p>

                <div className="entrance-fade delay-4 flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={isAuthenticated ? "/dashboard" : `/auth/signup`}
                    className="btn-shimmer cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                  >
                    {isAuthenticated ? "Go to Dashboard" : "Get Started"}
                  </Link>
                  {/* <Link
                    href="#live-traces"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low px-6 font-label-md text-label-md  transition-all hover:border-primary-fixed-dim/50 hover:bg-surface-container active:scale-[0.99]"
                  >
                    <PlayCircle className="h-[18px] w-[18px] text-tertiary-fixed-dim" />
                    <span>View Live Demo</span>
                  </Link> */}
                </div>

                {/* <div className="entrance-fade delay-5 flex flex-wrap items-center gap-3 pt-4">
                  {[
                    [ShieldCheck, "EU AI Act Ready", "text-[#10b981]"],
                    [LockKeyhole, "SOC2 Type II", "text-primary-fixed-dim"],
                    [BadgeCheck, "ISO 27001", "text-tertiary-fixed-dim"],
                  ].map(([Icon, label, tone]) => (
                    <span
                      key={label as string}
                      className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/60 bg-surface-container-low/80 px-3 py-1 font-label-sm text-label-sm "
                    >
                      <Icon className={`h-[15px] w-[15px] ${tone as string}`} />
                      {label as string}
                    </span>
                  ))}
                </div> */}
              </div>

              <div
                className="entrance-fade delay-4 lg:col-span-6"
                id="live-traces"
              >
                <div className="overflow-hidden rounded-xl border border-outline-variant/70 bg-surface-container-lowest shadow-2xl shadow-primary-container/10">
                  <div className="flex items-center justify-between border-b border-outline-variant/50 bg-surface-container-low px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#10b981]" />
                      <span className="font-label-md text-label-md font-semibold ">
                        Recent LLM Traces
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* <span className="rounded-full border border-tertiary-fixed-dim/30 bg-tertiary-fixed-dim/10 px-2.5 py-0.5 font-caption text-caption text-tertiary-fixed-dim">
                        Average latency
                      </span> */}
                      {/* <span className="font-caption text-caption ">
                        us-east-1
                      </span> */}
                    </div>
                  </div>

                  <div className="border-b border-outline-variant/30 bg-linear-to-b from-surface-container-low/40 to-transparent px-5 pb-3 pt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-label-sm text-label-sm ">
                        Average Latency
                      </span>
                      <span className="font-label-sm text-label-sm font-semibold text-[#10b981]">
                        284ms
                      </span>
                    </div>
                    <svg
                      className="h-16 w-full overflow-visible"
                      fill="none"
                      viewBox="0 0 420 72"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id="sparkGrad"
                          x1="0"
                          x2="420"
                          y1="0"
                          y2="0"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="50%" stopColor="#c0c1ff" />
                          <stop offset="100%" stopColor="#4cd7f6" />
                        </linearGradient>
                      </defs>
                      <path
                        className="sparkline-path"
                        d="M0 54 C 30 50, 48 22, 76 28 C 104 34, 122 14, 154 20 C 186 26, 206 46, 238 38 C 270 30, 290 12, 324 18 C 358 24, 382 32, 420 14"
                        stroke="url(#sparkGrad)"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                      />
                      <circle cx="420" cy="14" fill="#4cd7f6" r="4" />
                    </svg>
                  </div>

                  <div className="divide-y divide-outline-variant/30">
                    {traceRows.map((trace) => (
                      <div
                        key={trace.trace}
                        className="flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-surface-container-low/60"
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`h-2 w-2 rounded-full ${trace.dot}`}
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-label-md text-label-md font-semibold ">
                                {trace.model}
                              </span>
                              {/* <span
                                className={`rounded px-2 py-0.5 font-caption text-caption ${trace.badge}`}
                              >
                                {trace.operation}
                              </span> */}
                            </div>
                            <p className="mt-0.5 font-caption text-caption ">
                              {trace.trace} • {trace.tokens}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-label-sm text-label-sm font-semibold ">
                            {trace.latency}
                          </span>
                          <p className="font-caption text-caption text-[#10b981]">
                            {trace.cost}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-t border-outline-variant/30 bg-surface-container-lowest/60 py-20 lg:py-24"
          id="features"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14 max-w-2xl">
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed-dim">
                Core Capabilities
              </span>
              <h2 className="mt-2 font-headline-lg-mobile text-headline-lg-mobile  md:font-headline-lg md:text-headline-lg">
                Full-stack visibility from prompt to production.
              </h2>
              <p className="mt-3 font-body-lg text-body-lg ">
                Built for engineering teams shipping multi-model agents, RAG
                pipelines, and enterprise copilots.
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
                  <div
                    key={capability.title}
                    id={
                      capability.title === "Automated Evaluations"
                        ? "evaluations"
                        : undefined
                    }
                    className="group rounded-xl border border-outline-variant/60 bg-surface-container-low p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-fixed-dim/60 hover:shadow-xl hover:shadow-primary-container/10"
                  >
                    <div
                      className={`mb-5 flex h-11 w-11 items-center justify-center rounded-lg border transition-transform group-hover:scale-105 ${tone}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 font-title-md text-title-md ">
                      {capability.title}
                    </h3>
                    <p className="font-body-md text-body-md ">
                      {capability.copy}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="border-t border-outline-variant/30 py-20 lg:py-24"
          id="docs"
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-tertiary-fixed-dim">
                  Zero-Friction SDK
                </span>
                <h2 className="font-headline-md text-headline-md ">
                  Instrument your LLM stack in 3 lines of code.
                </h2>
                <p className="font-body-md text-body-md ">
                  A lightweight TypeScript SDK for instrumenting and monitoring
                  your LLM applications.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-outline-variant/70 bg-surface-container-lowest shadow-xl">
                  <div className="flex items-center justify-between border-b border-outline-variant/50 bg-surface-container-low px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-3 w-3 rounded-full bg-outline-variant" />
                      <span className="h-3 w-3 rounded-full bg-outline-variant" />
                      <span className="h-3 w-3 rounded-full bg-outline-variant" />
                      <span className="ml-2 font-caption text-caption ">
                        index.ts
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={copySdkCode}
                      className="inline-flex items-center gap-1.5 rounded-md border border-outline-variant/70 bg-background px-3 py-1 font-label-sm text-label-sm  transition-all hover:border-primary-fixed-dim/50 hover:"
                    >
                      {copied ? (
                        <Check className="h-3.75 w-3.75 text-[#10b981]" />
                      ) : (
                        <Copy className="h-3.75 w-3.75" />
                      )}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed ">
                    <code>
                      <span className="text-primary-fixed-dim">import</span>
                      {" { Observe } "}
                      <span className="text-primary-fixed-dim">from</span>{" "}
                      <span className="text-[#10b981]">{`'@observe/sdk'`}</span>
                      {";\n\n"}
                      <span className="text-primary-fixed-dim">const</span>
                      {" observe = "}
                      <span className="text-primary-fixed-dim">new</span>{" "}
                      <span className="text-tertiary-fixed-dim">Observe</span>
                      {"({\n"}
                      {"  apiKey: process.env."}
                      <span className="">OBSERVE_API_KEY</span>
                      {",\n"}
                      {"  baseUrl: "}
                      <span className="text-[#10b981]">{`'https://api.your-domain.com'`}</span>
                      {",\n"}
                      {"});\n\n"}
                      <span className="">
                        {
                          "// Initialize once to start capturing supported LLM calls"
                        }
                      </span>
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-t border-outline-variant/30 py-16 lg:py-20"
          id="get-started"
        >
          <div className="mx-auto max-w-5xl px-6">
            <div className="relative overflow-hidden rounded-2xl border border-outline-variant/70 bg-linear-to-br from-surface-container-low via-surface-container-low to-primary-container/20 p-8 text-center md:p-12">
              <div className="relative z-10 mx-auto max-w-2xl space-y-5">
                <h2 className="font-headline-lg-mobile text-headline-lg-mobile  md:font-headline-lg md:text-headline-lg">
                  Ready to ship reliable AI?
                </h2>
                <p className="font-body-lg text-body-lg ">
                  Start tracing production LLM requests in under 2 minutes.
                  Bring visibility to your AI applications.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <Link
                    href={isAuthenticated ? "/dashboard" : `/auth/signup`}
                    className="btn-shimmer cursor-pointer relative overflow-hidden inline-flex items-center justify-center gap-2 h-11 px-4 rounded-lg text-white bg-[#6063ee] text-label-md font-label-md font-semibold hover:bg-[#4648d4] hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(96,99,238,0.45)] transition-all duration-150 active:scale-95 shadow-sm"
                  >
                    {isAuthenticated ? "Go to Dashboard" : "Get Started"}
                  </Link>
                  <Link
                    href="#docs"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-6 font-label-md text-label-md  transition-all hover:border-primary-fixed-dim/50"
                  >
                    Explore Documentation
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-outline-variant/30 bg-surface-container-lowest py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-emerald-400 text-[20px]">
              legend_toggle
            </span>
            <span className="font-label-md text-label-md font-semibold ">
              Centum Trace
            </span>
            <span className="font-caption text-caption ">
              © {new Date().getFullYear()} Centum Trace, Inc. All rights
              reserved.
            </span>
          </div>
          {/* <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Security", "Status"].map((label) => (
              <Link
                key={label}
                href="#"
                className="font-label-sm text-label-sm  transition-colors hover:"
              >
                {label}
              </Link>
            ))}
          </div> */}
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
