/**
 * @file ExecutiveOverview.tsx
 * @description Executive Overview landing view component for the Synchrony Enterprise AI Gateway platform.
 * Provides high-level entry points to the LLM Gateway, Agent Execution Harness, MCP Comparison Matrix,
 * and Live Sandbox execution playground.
 */

import React from 'react';
import { ActiveView } from '../types';
import { ShieldCheck, Cpu, GitCompare, Play, ArrowRight, Zap, CheckCircle2, Layers, Terminal, Sparkles } from 'lucide-react';
import { SynchronyLogo } from './SynchronyLogo';

/**
 * Props for ExecutiveOverview component
 */
interface ExecutiveOverviewProps {
  /** Callback to switch active view tab */
  setActiveView: (view: ActiveView) => void;
}

/**
 * Executive Overview Landing View Component
 */
export const ExecutiveOverview: React.FC<ExecutiveOverviewProps> = ({ setActiveView }) => {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Hero Welcome Card - Synchrony Clean Canvas with Refined Gold Accent */}
      <div className="bg-gradient-to-br from-white via-slate-50/90 to-amber-50/30 text-slate-900 border-t-4 border-t-[#FFC72C] border-x border-b border-slate-200/90 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md relative overflow-hidden">
        {/* Subtle Background Watermark */}
        <div className="absolute -right-6 -bottom-6 opacity-[0.05] pointer-events-none hidden sm:block">
          <SynchronyLogo className="w-72 h-72" fill="#0F172A" />
        </div>

        <div className="relative z-10 space-y-4 sm:space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1.5 bg-slate-900 text-[#FFC72C] rounded-lg text-xs font-extrabold uppercase tracking-wider shadow-2xs inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC72C]" />
              Tailored for Synchrony Financial Enterprise Architecture
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Synchrony Agent Harness <span className="text-amber-500 font-mono">&amp;</span> LLM Gateway
          </h2>

          <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl font-medium">
            Demonstrating enterprise LLM Gateway routing, Agent Execution Harnesses, SyPI / CareCredit MCP integrations, and strict PCI-DSS &amp; HIPAA Safety Guardrails designed for Synchrony's multi-partner credit ecosystem (Amazon, Lowe's, Sam's Club, PayPal, CareCredit, TJX, Walgreens).
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={() => setActiveView('sandbox')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 font-extrabold rounded-xl text-xs uppercase tracking-wider transition shadow-sm cursor-pointer min-h-[44px]"
            >
              <Play className="w-4 h-4 fill-current shrink-0 text-slate-900" />
              <span>Launch Live Agent Sandbox</span>
            </button>

            <button
              onClick={() => setActiveView('gateway')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 rounded-xl font-extrabold text-xs uppercase tracking-wider transition shadow-2xs cursor-pointer min-h-[44px]"
            >
              <ShieldCheck className="w-4 h-4 text-slate-900 shrink-0" />
              <span>Explore LLM Gateway</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Interactive Key Modules Cards (Light Cards with Charcoal/Gold Touches) */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-500" />
            <span>Explore Key Architectural Modules</span>
          </h3>
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Interactive Demo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div
            onClick={() => setActiveView('gateway')}
            className="bg-white border border-slate-200/90 hover:border-slate-800 p-5 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md"
          >
            <div>
              <div className="p-3 bg-slate-100 text-slate-900 w-fit rounded-xl mb-3 group-hover:bg-slate-900 group-hover:text-[#FFC72C] transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition-colors">
                1. LLM Gateway
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Reverse proxy with PCI/PHI masking, merchant semantic caching, model routing, and fallback chains.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1 pt-1">
              <span>View Gateway Architecture</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>

          <div
            onClick={() => setActiveView('harness')}
            className="bg-white border border-slate-200/90 hover:border-slate-800 p-5 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md"
          >
            <div>
              <div className="p-3 bg-[#FFC72C]/20 text-slate-900 w-fit rounded-xl mb-3 group-hover:bg-[#FFC72C] transition-colors">
                <Cpu className="w-6 h-6 text-slate-900" />
              </div>
              <h4 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition-colors">
                2. Agent Harness
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                The 4 pillars: Execution Loop, Safety Gatekeeper, Context Manager, and State Engine.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1 pt-1">
              <span>Explore Harness Pillars</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>

          <div
            onClick={() => setActiveView('matrix')}
            className="bg-white border border-slate-200/90 hover:border-slate-800 p-5 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md"
          >
            <div>
              <div className="p-3 bg-slate-100 text-slate-900 w-fit rounded-xl mb-3 group-hover:bg-slate-900 group-hover:text-[#FFC72C] transition-colors">
                <GitCompare className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-base text-slate-900 group-hover:text-amber-600 transition-colors">
                3. MCP vs Skills Matrix
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Side-by-side comparison of SyPI MCP, Custom Skills, Custom Prompts, and Custom Instructions.
              </p>
            </div>
            <span className="text-xs font-bold text-slate-900 flex items-center gap-1 pt-1">
              <span>Inspect Matrix</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>

          <div
            onClick={() => setActiveView('sandbox')}
            className="bg-white border border-slate-200/90 hover:border-emerald-600 p-5 rounded-2xl transition-all cursor-pointer group flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md"
          >
            <div>
              <div className="p-3 bg-emerald-100 text-emerald-800 w-fit rounded-xl mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <h4 className="font-extrabold text-base text-slate-900 group-hover:text-emerald-700 transition-colors">
                4. Live Playground
              </h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Execute Synchrony partner agent tasks live with step-by-step telemetry and PRISM risk audit logging.
              </p>
            </div>
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 pt-1">
              <span>Run Agent Tasks</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

