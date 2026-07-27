/**
 * @file AboutPlatform.tsx
 * @description Educational 'About' view detailing the Synchrony Enterprise AI Platform features,
 * full-stack TypeScript technology stack, end-to-end request lifecycle, and architecture design choices.
 */

import React from 'react';
import { ActiveView } from '../types';
import {
  Info,
  Cpu,
  ShieldCheck,
  GitCompare,
  Play,
  Layers,
  Code,
  Zap,
  Server,
  Lock,
  Terminal,
  ArrowRight,
  CheckCircle2,
  Database,
  FileCode2,
  Workflow,
  Sparkles,
  UserCheck
} from 'lucide-react';
import { SynchronyLogo } from './SynchronyLogo';

/**
 * Props for AboutPlatform component
 */
interface AboutPlatformProps {
  /** Callback to switch active view tab */
  setActiveView: (view: ActiveView) => void;
}

/**
 * Component explaining platform features, tech stack, and enterprise architecture
 */
export const AboutPlatform: React.FC<AboutPlatformProps> = ({ setActiveView }) => {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Header Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border-t-4 border-[#FFC72C] relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <SynchronyLogo className="w-80 h-80" fill="#FFFFFF" />
        </div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[#FFC72C] text-xs font-mono font-bold">
            <Info className="w-3.5 h-3.5" />
            <span>Platform Overview &amp; Architecture</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
            About the Synchrony Enterprise AI Platform
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Designed and engineered for <span className="text-[#FFC72C] font-semibold">Enterprise AI Architecture</span>.
            This interactive demonstration platform illustrates how Synchrony Financial can safely deploy autonomous AI agents, standardize Model Context Protocol (MCP) tools, and enforce strict financial compliance through a unified LLM Gateway &amp; Harness.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => setActiveView('sandbox')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 font-extrabold text-xs sm:text-sm rounded-xl transition shadow-sm cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Live Playground</span>
            </button>
            <button
              onClick={() => setActiveView('gateway')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl border border-slate-700 transition cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Explore LLM Gateway</span>
            </button>
          </div>
        </div>
      </div>

      {/* Core Features Grid */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
          <Zap className="w-5 h-5 text-amber-500" />
          <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Core Platform Capabilities</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">1. Enterprise LLM Gateway</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Centralized security proxy providing API key insulation, strict rate limiting, automated PII/PCI redaction (SSNs, credit card numbers), token budgeting, and PRISM audit logging.
            </p>
            <button
              onClick={() => setActiveView('gateway')}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-amber-600 cursor-pointer pt-1"
            >
              <span>View Gateway Architecture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5 text-amber-600" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">2. Autonomous Agent Harness</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Execution runtime controlling system persona injection, dynamic skill discovery, transaction limits, prompt injection shields, and human-in-the-loop governance for partner tasks.
            </p>
            <button
              onClick={() => setActiveView('harness')}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-amber-600 cursor-pointer pt-1"
            >
              <span>View Agent Harness Spec</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center justify-center font-bold">
              <GitCompare className="w-5 h-5" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">3. MCP Comparison Matrix</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Side-by-side technical evaluation comparing Model Context Protocol (MCP) servers, custom Skills, system Prompts, and Instructions with code examples and FinTech use cases.
            </p>
            <button
              onClick={() => setActiveView('matrix')}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-amber-600 cursor-pointer pt-1"
            >
              <span>Inspect MCP Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-[#FFC72C] border border-slate-800 flex items-center justify-center font-bold">
              <Play className="w-5 h-5 fill-current text-[#FFC72C]" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">4. Live FinTech Agent Sandbox</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Interactive execution playground loaded with pre-configured Synchrony agent presets (PLCC Underwriting, CareCredit Financing, SyPI Fraud Guardian) connected directly to live Gemini AI.
            </p>
            <button
              onClick={() => setActiveView('sandbox')}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 hover:text-amber-600 cursor-pointer pt-1"
            >
              <span>Open Live Playground</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center font-bold">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">5. Safety Gatekeepers &amp; Audit</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Real-time transaction cap guards ($25k default limit), automated HIPAA/SSN redactor passes, and structured telemetry JSON audit logs ready for enterprise compliance review.
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs space-y-3 hover:border-slate-300 transition">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 flex items-center justify-center font-bold">
              <Terminal className="w-5 h-5" />
            </div>
            <h4 className="font-extrabold text-slate-900 text-base">6. Local Execution Guide</h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Complete setup guide with CLI scripts to run the server backend, attach local Gemini API keys, or deploy inside Docker containerized environments.
            </p>
          </div>
        </div>
      </div>

      {/* Tech Stack Breakdown */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-slate-900" />
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Technology Stack &amp; Architecture</h3>
          </div>
          <span className="text-xs font-mono font-bold bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md border border-slate-200">
            Full-Stack TypeScript
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
              <Code className="w-4 h-4 text-amber-500" />
              <span>Frontend Layer</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>React 18</strong> with Vite build engine</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>TypeScript</strong> for strict end-to-end typing</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Tailwind CSS</strong> responsive utility styling</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Lucide React</strong> iconography suite</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
              <Server className="w-4 h-4 text-emerald-600" />
              <span>Backend &amp; Gateway Proxy</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Node.js &amp; Express</strong> middleware server</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>@google/genai SDK</strong> for Gemini 2.5 API integration</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Regex PII Redactor</strong> for SSNs &amp; card numbers</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>PRISM Audit Logger</strong> storing execution JSON</span>
              </li>
            </ul>
          </div>

          <div className="space-y-3 bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-sm">
              <Workflow className="w-4 h-4 text-indigo-600" />
              <span>Protocols &amp; Tooling</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Model Context Protocol (MCP)</strong> spec schema</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Agent Harness Execution Loop</strong> telemetry</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>FinTech Agent Presets</strong> (CareCredit, PLCC, SyPI)</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span><strong>Token Budgeting</strong> &amp; latency monitoring</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* System Architecture Data Flow */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Workflow className="w-5 h-5 text-[#FFC72C]" />
            <h3 className="text-lg font-extrabold text-white tracking-tight">End-to-End Enterprise Request Flow</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Synchrony AI Request Lifecycle</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
          <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 space-y-2 relative">
            <div className="text-[#FFC72C] font-bold text-xs flex items-center justify-between">
              <span>01. INPUT STAGE</span>
              <UserCheck className="w-4 h-4" />
            </div>
            <p className="text-slate-300 font-sans text-xs">
              User or FinTech partner system submits task prompt &amp; agent preset configuration.
            </p>
          </div>

          <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
            <div className="text-emerald-400 font-bold text-xs flex items-center justify-between">
              <span>02. GATEWAY PASS</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-slate-300 font-sans text-xs">
              LLM Gateway redacts PII/PHI, verifies token budget, checks transaction cap guardrails.
            </p>
          </div>

          <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
            <div className="text-amber-400 font-bold text-xs flex items-center justify-between">
              <span>03. AGENT HARNESS</span>
              <Cpu className="w-4 h-4" />
            </div>
            <p className="text-slate-300 font-sans text-xs">
              Harness injects system persona, registers MCP servers &amp; skills, executes tool calls.
            </p>
          </div>

          <div className="bg-slate-800/90 border border-slate-700/80 rounded-xl p-4 space-y-2">
            <div className="text-indigo-400 font-bold text-xs flex items-center justify-between">
              <span>04. AUDITED OUTPUT</span>
              <FileCode2 className="w-4 h-4" />
            </div>
            <p className="text-slate-300 font-sans text-xs">
              Model outputs structured response, logs execution telemetry &amp; PRISM risk audit data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

