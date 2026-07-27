/**
 * @file ComparisonMatrix.tsx
 * @description Comparison Matrix component detailing differences between Model Context Protocol (MCP) servers,
 * Custom Skills, Custom Prompts, and Custom Instructions within Synchrony's enterprise AI architecture.
 */

import React, { useState, useRef } from 'react';
import { COMPARISON_CONCEPTS } from '../data/interviewData';
import { GitCompare, Code, CheckCircle2, AlertTriangle, Lightbulb, Copy, Check } from 'lucide-react';

/**
 * Comparison Matrix Component
 */
export const ComparisonMatrix: React.FC = () => {

  const [selectedConcept, setSelectedConcept] = useState<string>('mcp');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const conceptInspectorRef = useRef<HTMLDivElement>(null);

  const conceptData = COMPARISON_CONCEPTS.find(c => c.id === selectedConcept) || COMPARISON_CONCEPTS[0];

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConceptSelect = (id: string) => {
    setSelectedConcept(id);

    const scrollToInspector = () => {
      if (window.innerWidth >= 640) return;
      if (!conceptInspectorRef.current) return;
      const headerElem = document.querySelector('header');
      const isSticky = window.innerWidth >= 640;
      const headerHeight = (headerElem && isSticky) ? Math.round(headerElem.getBoundingClientRect().height) : 0;

      conceptInspectorRef.current.style.scrollMarginTop = `${headerHeight + 16}px`;

      conceptInspectorRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };

    scrollToInspector();
    requestAnimationFrame(() => {
      setTimeout(scrollToInspector, 30);
    });
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Intro Header */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-3.5 py-1 rounded-lg bg-slate-900 text-[#FFC72C] font-mono text-xs font-extrabold">
                Architectural Matrix
              </span>
              <span className="text-slate-500 text-xs font-mono font-medium">Synchrony Platform Layering</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              MCP vs Custom Skills vs Custom Prompts vs Custom Instructions
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Understanding where each component belongs in the AI harness hierarchy is critical for designing scalable enterprise agent platforms for Synchrony's partner network.
            </p>
          </div>
        </div>

        {/* 4 Cards Quick Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          {COMPARISON_CONCEPTS.map(concept => {
            const isSelected = selectedConcept === concept.id;
            return (
              <button
                key={concept.id}
                onClick={() => handleConceptSelect(concept.id)}
                className={`p-4 rounded-xl border transition-all text-left cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
                }`}
              >
                <div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    isSelected ? 'bg-[#FFC72C] text-slate-900' : 'bg-slate-200 text-slate-800'
                  }`}>
                    {concept.category}
                  </span>
                  <h3 className={`font-extrabold text-sm sm:text-base mt-2 ${isSelected ? 'text-white' : 'text-slate-900'}`}>{concept.name}</h3>
                  <p className={`text-xs mt-1 line-clamp-2 ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>{concept.title}</p>
                </div>

                <div className={`mt-3 pt-2 border-t text-[11px] font-mono font-bold ${
                  isSelected ? 'border-white/20 text-[#FFC72C]' : 'border-slate-200 text-slate-900'
                }`}>
                  {isSelected ? '→ Viewing Comparison' : 'Click to Inspect'}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Concept Inspector */}
      <div ref={conceptInspectorRef} className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm scroll-mt-36 sm:scroll-mt-40">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 mb-5 gap-2">
          <div>
            <span className="text-xs font-mono font-extrabold text-slate-900">{conceptData.category}</span>
            <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 mt-0.5">{conceptData.title} ({conceptData.name})</h3>
          </div>

          <span className="px-3.5 py-1 bg-slate-900 text-[#FFC72C] rounded-full text-xs font-mono font-extrabold w-fit shadow-xs">
            Scope: {conceptData.scopeAndLifetime.split('.')[0]}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 mb-1">
                Definition &amp; Purpose
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200">
                {conceptData.definition}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-emerald-600" />
                <span>When to Use Over The Others</span>
              </h4>
              <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed bg-emerald-50 p-3.5 sm:p-4 rounded-xl border border-emerald-200">
                {conceptData.whenToUse}
              </p>
            </div>

            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 mb-1">
                Synchrony Enterprise Scenario
              </h4>
              <p className="text-xs sm:text-sm text-slate-900 leading-relaxed bg-slate-100 p-4 rounded-xl border border-slate-300 font-medium">
                {conceptData.fintechExample}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-emerald-800 text-xs font-bold flex items-center gap-1 mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Key Advantages
                </strong>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  {conceptData.pros.map((pro, i) => (
                    <li key={i}>{pro}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-amber-800 text-xs font-bold flex items-center gap-1 mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Trade-offs / Limitations
                </strong>
                <ul className="text-xs text-slate-700 space-y-1.5 list-disc list-inside">
                  {conceptData.cons.map((con, i) => (
                    <li key={i}>{con}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Code Snippet Box */}
          <div className="bg-slate-900 p-4.5 rounded-xl border border-slate-800 flex flex-col justify-between shadow-inner">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-700/80 mb-3">
                <span className="text-xs font-mono text-[#FFC72C] font-bold flex items-center gap-1.5">
                  <Code className="w-4 h-4 text-[#FFC72C]" />
                  Code Implementation Pattern
                </span>

                <button
                  onClick={() => handleCopy(conceptData.codeSnippet, conceptData.id)}
                  className="flex items-center gap-1 text-[11px] font-mono text-slate-200 hover:text-white bg-slate-800 px-2.5 py-1 rounded border border-slate-700 cursor-pointer transition"
                >
                  {copiedId === conceptData.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="text-xs font-mono text-emerald-400 leading-relaxed overflow-x-auto p-2 whitespace-pre-wrap break-all break-words max-w-full">
                <code className="block w-full max-w-full break-all whitespace-pre-wrap">{conceptData.codeSnippet}</code>
              </pre>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
              Pattern demonstrated for Synchrony React / TypeScript full-stack agent harness architecture.
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Summary Section: Responsive Feature Cards */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm space-y-4">
        <div className="border-b border-slate-200 pb-4">
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-amber-500 shrink-0" />
            <span>Side-by-Side Architectural Matrix</span>
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Comparative breakdown across key architectural dimensions
          </p>
        </div>

        {/* Matrix Feature Cards Grid */}
        <div className="space-y-3.5">
          {[
            {
              feature: 'Architectural Layer',
              mcp: 'External Protocol / RPC',
              skills: 'Application Code Function',
              prompts: 'Task Input Template',
              instructions: 'Global System Prompt',
            },
            {
              feature: 'Lifetime & Scope',
              mcp: 'Enterprise System-wide',
              skills: 'Agent App Runtime',
              prompts: 'Task Call Scope',
              instructions: 'Session / Conversation Scope',
            },
            {
              feature: 'Execution Location',
              mcp: 'Dedicated MCP Server',
              skills: 'Host Node.js / App Memory',
              prompts: 'Model Prompt Payload',
              instructions: 'Model System Context',
            },
            {
              feature: 'Primary Purpose',
              mcp: 'Standardized tool/data access across services',
              skills: 'Local algorithmic calculations & logic',
              prompts: 'Guiding specific task steps & JSON formatting',
              instructions: 'Enforcing global identity, tone & safety rules',
            },
            {
              feature: 'FinTech Use Case',
              mcp: 'Core-Banking DB query via MCP ledger server',
              skills: 'Local DTI calculation & credit score math',
              prompts: 'Underwriting report JSON output format',
              instructions: 'FCRA & AML compliance mandatory guardrails',
            },
          ].map((row, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 font-mono flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-900"></span>
                  <span>{row.feature}</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* MCP */}
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col justify-between space-y-2 shadow-2xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-300 w-fit">
                    MCP (Model Context Protocol)
                  </span>
                  <p className="text-xs text-slate-800 font-mono leading-relaxed">
                    {row.mcp}
                  </p>
                </div>

                {/* Custom Skills */}
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col justify-between space-y-2 shadow-2xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 w-fit">
                    Custom Skills
                  </span>
                  <p className="text-xs text-slate-800 font-mono leading-relaxed">
                    {row.skills}
                  </p>
                </div>

                {/* Custom Prompts */}
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col justify-between space-y-2 shadow-2xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 w-fit">
                    Custom Prompts
                  </span>
                  <p className="text-xs text-slate-800 font-mono leading-relaxed">
                    {row.prompts}
                  </p>
                </div>

                {/* Custom Instructions */}
                <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col justify-between space-y-2 shadow-2xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 w-fit">
                    Custom Instructions
                  </span>
                  <p className="text-xs text-slate-800 font-mono leading-relaxed">
                    {row.instructions}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

