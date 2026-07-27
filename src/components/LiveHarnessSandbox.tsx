/**
 * @file LiveHarnessSandbox.tsx
 * @description Interactive FinTech execution sandbox component allowing users to configure
 * agent parameters, system instructions, and safety guardrails, then execute live or simulated tasks.
 */

import React, { useState, useRef } from 'react';
import { FINTECH_PRESET_AGENTS } from '../data/interviewData';
import { HarnessExecutionResult, AgentPreset } from '../types';
import { Play, RotateCcw, Cpu, ShieldCheck, CheckCircle2, AlertTriangle, Terminal, Zap, Sliders, Database, Activity, Code, Lock } from 'lucide-react';

/**
 * Props for LiveHarnessSandbox component
 */
interface LiveHarnessSandboxProps {
  /** Whether a valid Gemini API key is configured on the backend */
  hasApiKey: boolean;
}

/**
 * Live FinTech Agent Harness Sandbox Component
 */
export const LiveHarnessSandbox: React.FC<LiveHarnessSandboxProps> = ({ hasApiKey }) => {

  const [selectedPresetId, setSelectedPresetId] = useState<string>('agent-underwriting');
  const [useLiveApi, setUseLiveApi] = useState<boolean>(hasApiKey);
  const [taskPrompt, setTaskPrompt] = useState<string>(
    'Evaluate Lowe\'s Advantage Card credit line increase request from $8,500 to $15,000 for account ACC-SYNC-99218.'
  );

  // Editable Custom Agent Configuration
  const [systemInstruction, setSystemInstruction] = useState<string>(
    FINTECH_PRESET_AGENTS[0].systemInstruction
  );
  const [maxTransactionLimit, setMaxTransactionLimit] = useState<number>(25000);
  const [mcpEnabled, setMcpEnabled] = useState<boolean>(true);
  const [piiRedaction, setPiiRedaction] = useState<boolean>(true);

  // Execution State
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [result, setResult] = useState<HarnessExecutionResult | null>(null);
  const [activeTab, setActiveTab] = useState<'output' | 'telemetry' | 'tools' | 'audit'>('output');

  const configRef = useRef<HTMLDivElement>(null);

  // Helper to calculate required textarea rows based on character length and newlines so text never has vertical scrollbars
  const getEstimatedRows = (text: string, charsPerLine = 32, minRows = 4) => {
    const lines = text.split('\n');
    let totalRows = 0;
    for (const line of lines) {
      totalRows += Math.max(1, Math.ceil(line.length / charsPerLine));
    }
    return Math.max(minRows, totalRows);
  };

  const handleSelectPreset = (preset: AgentPreset) => {
    setSelectedPresetId(preset.id);
    setSystemInstruction(preset.systemInstruction);
    setTaskPrompt(preset.samplePrompts[0]);
    setMaxTransactionLimit(preset.guardrails.maxTransactionLimit);

    const scrollToConfig = () => {
      if (!configRef.current) return;
      const headerElem = document.querySelector('header');
      const isSticky = window.innerWidth >= 640;
      const headerHeight = (headerElem && isSticky) ? Math.round(headerElem.getBoundingClientRect().height) : 0;

      configRef.current.style.scrollMarginTop = `${headerHeight + 16}px`;

      configRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };

    scrollToConfig();
    requestAnimationFrame(() => {
      setTimeout(scrollToConfig, 30);
    });
  };

  const handleRunExecution = async () => {
    setIsRunning(true);
    setResult(null);

    try {
      const response = await fetch('/api/harness/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskPrompt,
          forceSimulation: !useLiveApi,
          agentConfig: {
            systemInstruction,
            customSkills: ['skill_prism_credit_scorer', 'skill_carecredit_promo_calculator'],
            mcpServers: mcpEnabled ? ['mcp-sypi-merchant-connector', 'mcp-carecredit-provider-portal'] : [],
            guardrails: {
              maxTransactionLimit,
              piiRedaction,
            },
          },
        }),
      });

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error('Execution failed', err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Sandbox Header */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-3 py-0.5 rounded-full bg-slate-900 text-[#FFC72C] font-mono text-xs font-extrabold">
                Interactive Agent Harness Runner
              </span>
              <span className="text-slate-500 text-xs font-mono font-medium">Live / Simulation Mode</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Live FinTech Agent Harness Sandbox</h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              Execute agentic workflows through the complete harness stack: Ingress Gatekeeper &rarr; LLM Gateway Router &rarr; Execution Loop &rarr; Tool Dispatch &rarr; Egress Audit Checkpoint.
            </p>
          </div>

          {/* Mode Selector */}
          <div className="w-full xl:w-auto bg-slate-100 p-1.5 rounded-xl border border-slate-200 shrink-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 w-full xl:w-auto">
              <button
                onClick={() => setUseLiveApi(false)}
                className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer min-h-[38px] w-full ${
                  !useLiveApi
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:bg-slate-200/60'
                }`}
              >
                <Cpu className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${!useLiveApi ? 'text-[#FFC72C]' : 'text-slate-600'}`} />
                <span className="whitespace-nowrap">Deterministic Offline Simulation</span>
              </button>

              <button
                onClick={() => setUseLiveApi(true)}
                disabled={!hasApiKey}
                className={`flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer min-h-[38px] w-full ${
                  useLiveApi
                    ? 'bg-slate-900 text-white shadow-sm'
                    : hasApiKey
                    ? 'text-slate-700 hover:bg-slate-200/60'
                    : 'text-slate-400 opacity-60 cursor-not-allowed'
                }`}
              >
                <Zap className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${useLiveApi ? 'text-[#FFC72C]' : 'text-amber-500'}`} />
                <span className="whitespace-nowrap">Live Gemini API</span>
              </button>
            </div>
          </div>
        </div>

        {/* Agent Presets Bar */}
        <div className="mt-5 pt-4 border-t border-slate-200">
          <label className="block text-xs font-bold uppercase text-slate-700 tracking-wider mb-2.5">
            Select FinTech Agent Preset:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {FINTECH_PRESET_AGENTS.map((preset) => {
              const isSelected = selectedPresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-extrabold block ${isSelected ? 'text-[#FFC72C]' : 'text-slate-900'}`}>
                    {preset.role}
                  </span>
                  <h4 className={`font-extrabold text-xs mt-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>{preset.name}</h4>
                  <p className={`text-[11px] mt-1 line-clamp-2 ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>{preset.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Sandbox Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
        {/* Left Column: Config & Task Input */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <div ref={configRef} className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-36 sm:scroll-mt-40">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-200">
              <Sliders className="w-4 h-4 text-slate-900" />
              <span>Harness &amp; Agent Configurations</span>
            </h3>

            {/* Custom System Instruction */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Custom Instructions (System Persona):
              </label>
              <textarea
                rows={getEstimatedRows(systemInstruction, 32, 8)}
                value={systemInstruction}
                onChange={(e) => setSystemInstruction(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800 min-h-[185px] leading-relaxed resize-y"
              />
            </div>

            {/* Guardrail Controls */}
            <div className="space-y-3 pt-3 border-t border-slate-200">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                Safety Gatekeeper Guardrails:
              </span>

              <div className="flex items-center justify-between text-xs text-slate-800 font-medium">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-amber-600" />
                  Autonomous Transaction Limit:
                </span>
                <select
                  value={maxTransactionLimit}
                  onChange={(e) => setMaxTransactionLimit(Number(e.target.value))}
                  className="bg-slate-50 border border-slate-300 rounded px-2.5 py-1 text-xs text-slate-900 font-mono font-semibold"
                >
                  <option value={10000}>$10,000 USD</option>
                  <option value={25000}>$25,000 USD</option>
                  <option value={50000}>$50,000 USD</option>
                </select>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-800 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  PII Auto-Redaction (SSN/Card #s):
                </span>
                <input
                  type="checkbox"
                  checked={piiRedaction}
                  onChange={(e) => setPiiRedaction(e.target.checked)}
                  className="rounded border-slate-300 text-slate-900 focus:ring-0"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-800 font-medium">
                <span className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-slate-900" />
                  Enable (simulated) MCP Server Connections:
                </span>
                <input
                  type="checkbox"
                  checked={mcpEnabled}
                  onChange={(e) => setMcpEnabled(e.target.checked)}
                  className="rounded border-slate-300 text-slate-900 focus:ring-0"
                />
              </div>
            </div>

            {/* Task Prompt Input & 1-Click Scenarios */}
            <div className="pt-3 border-t border-slate-200 space-y-3">
              <div>
                <label className="block text-xs font-extrabold text-slate-900 uppercase tracking-wider mb-1.5">
                  1-Click Synchrony Product Test Scenarios:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const preset = FINTECH_PRESET_AGENTS.find(a => a.id === 'agent-underwriting') || FINTECH_PRESET_AGENTS[0];
                      setSelectedPresetId(preset.id);
                      setSystemInstruction(preset.systemInstruction);
                      setTaskPrompt("Lowe's Project Financing: Pre-qualify $3,500 kitchen appliance purchase on Lowe's Advantage card with 12-month 0% APR promo financing for account ACC-SYNC-99218.");
                      setMaxTransactionLimit(preset.guardrails.maxTransactionLimit);
                    }}
                    className="p-2.5 bg-amber-50 hover:bg-amber-100/80 border border-amber-200 rounded-xl text-left transition cursor-pointer group"
                  >
                    <span className="text-[10px] font-mono font-extrabold text-amber-800 uppercase block">Lowe's Project</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-amber-900 line-clamp-1">$3,500 Kitchen (12-Mo 0% APR)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const preset = FINTECH_PRESET_AGENTS.find(a => a.id === 'agent-fraud-shield') || FINTECH_PRESET_AGENTS[1];
                      setSelectedPresetId(preset.id);
                      setSystemInstruction(preset.systemInstruction);
                      setTaskPrompt("CareCredit Dental Emergency: Calculate 12-month 0% APR installment plan for $2,200 emergency dental procedure at Provider #CC-9921 for Patient ACC-CARE-1049.");
                      setMaxTransactionLimit(preset.guardrails.maxTransactionLimit);
                    }}
                    className="p-2.5 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-xl text-left transition cursor-pointer group"
                  >
                    <span className="text-[10px] font-mono font-extrabold text-emerald-800 uppercase block">CareCredit Dental</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-emerald-900 line-clamp-1">$2,200 Procedure (0% APR)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const preset = FINTECH_PRESET_AGENTS.find(a => a.id === 'agent-underwriting') || FINTECH_PRESET_AGENTS[0];
                      setSelectedPresetId(preset.id);
                      setSystemInstruction(preset.systemInstruction);
                      setTaskPrompt("Process new Amazon Store Card application for applicant Jane Smith requesting a $5,000 limit with 5% Back or Equal Pay option.");
                      setMaxTransactionLimit(preset.guardrails.maxTransactionLimit);
                    }}
                    className="p-2.5 bg-blue-50 hover:bg-blue-100/80 border border-blue-200 rounded-xl text-left transition cursor-pointer group"
                  >
                    <span className="text-[10px] font-mono font-extrabold text-blue-800 uppercase block">Amazon Store Card</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-blue-900 line-clamp-1">$5,000 Equal Pay / 5% Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const preset = FINTECH_PRESET_AGENTS.find(a => a.id === 'agent-portfolio-rebalance') || FINTECH_PRESET_AGENTS[2];
                      setSelectedPresetId(preset.id);
                      setSystemInstruction(preset.systemInstruction);
                      setTaskPrompt("Verify Sam's Club POS authorization for $4,800 commercial order checkout for cardholder ACC-SAMS-4412.");
                      setMaxTransactionLimit(preset.guardrails.maxTransactionLimit);
                    }}
                    className="p-2.5 bg-purple-50 hover:bg-purple-100/80 border border-purple-200 rounded-xl text-left transition cursor-pointer group"
                  >
                    <span className="text-[10px] font-mono font-extrabold text-purple-800 uppercase block">Sam's Club POS</span>
                    <span className="text-xs font-bold text-slate-900 group-hover:text-purple-900 line-clamp-1">$4,800 Commercial Bulk Checkout</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  Task Prompt Execution Input:
                </label>
                <textarea
                  rows={getEstimatedRows(taskPrompt, 32, 4)}
                  value={taskPrompt}
                  onChange={(e) => setTaskPrompt(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-xs text-slate-900 font-mono focus:outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800 min-h-[115px] leading-relaxed resize-y"
                />
              </div>

              <button
                onClick={handleRunExecution}
                disabled={isRunning || !taskPrompt.trim()}
                className="w-full py-3 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 rounded-xl font-extrabold text-xs uppercase tracking-wider transition shadow-md disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                <Play className={`w-4 h-4 fill-current ${isRunning ? 'animate-spin' : ''}`} />
                <span>{isRunning ? 'Executing Agent Harness...' : 'Execute Agent Task'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Execution Output & Telemetry Logs */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-4 sm:p-6 shadow-sm min-h-[450px] sm:min-h-[500px] flex flex-col justify-between">
            <div>
              {/* Output Header Tabs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-slate-200 mb-5">
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveTab('output')}
                    className={`flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer min-h-[34px] ${
                      activeTab === 'output'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>Agent Output</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('telemetry')}
                    className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer min-h-[34px] ${
                      activeTab === 'telemetry'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>Step Telemetry</span>
                    {result?.logs && (
                      <span className="px-2 py-0.5 bg-[#FFC72C] text-slate-900 rounded-full text-[10px] font-extrabold shrink-0">
                        {result.logs.length}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveTab('tools')}
                    className={`flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer min-h-[34px] ${
                      activeTab === 'tools'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>Tool Invocations</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('audit')}
                    className={`flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer min-h-[34px] ${
                      activeTab === 'audit'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span>Audit Checkpoint</span>
                  </button>
                </div>

                {result && (
                  <div className="flex justify-end sm:block">
                    <span className="text-xs font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md font-bold">
                      {result.totalLatencyMs}ms Total
                    </span>
                  </div>
                )}
              </div>

              {/* Tab 1: Final Agent Output */}
              {activeTab === 'output' && (
                <div className="space-y-4">
                  {isRunning ? (
                    <div className="py-20 text-center space-y-3">
                      <div className="w-10 h-10 border-3 border-slate-900 border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <p className="text-sm text-slate-900 font-mono font-bold animate-pulse">
                        Iterating through Agent Harness execution loop...
                      </p>
                    </div>
                  ) : result ? (
                    <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 font-sans text-sm text-slate-800 space-y-3 leading-relaxed whitespace-pre-line font-medium">
                      {result.finalOutput}
                    </div>
                  ) : (
                    <div className="py-20 text-center text-slate-500 space-y-2">
                      <Cpu className="w-10 h-10 mx-auto text-slate-300" />
                      <p className="text-xs font-mono">No execution triggered yet. Click "Execute Agent Task" to run.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Tab 2: Telemetry Trace Logs */}
              {activeTab === 'telemetry' && result?.logs && (
                <div className="space-y-3 min-w-0 max-w-full">
                  {result.logs.map((log, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-2 min-w-0 max-w-full overflow-hidden shadow-inner"
                    >
                      <div className="flex items-center justify-between text-[11px] flex-wrap gap-1">
                        <span className="font-bold text-[#FFC72C] break-all">{log.stage}</span>
                        <span className="text-slate-400 shrink-0">+{log.latency_ms}ms</span>
                      </div>
                      <h5 className="font-bold text-slate-100 break-all">{log.title}</h5>
                      <pre className="text-[11px] text-emerald-400 bg-slate-950 p-2.5 rounded-lg whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto">
                        <code className="block w-full max-w-full break-all whitespace-pre-wrap">{JSON.stringify(log.details, null, 2)}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Tool Execution Detail */}
              {activeTab === 'tools' && result?.toolExecutions && (
                <div className="space-y-3 min-w-0 max-w-full">
                  {result.toolExecutions.map((tool, idx) => (
                    <div key={idx} className="bg-slate-900 p-4.5 rounded-xl border border-slate-800 space-y-2.5 font-mono text-xs min-w-0 max-w-full overflow-hidden shadow-inner">
                      <div className="flex items-center justify-between text-slate-100 font-bold border-b border-slate-700/80 pb-2 flex-wrap gap-1">
                        <span className="break-all text-[#FFC72C]">Tool Invoked: {tool.toolName}</span>
                        <span className="text-emerald-400 text-[10px] shrink-0 font-extrabold">SUCCESS</span>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-slate-400 text-[10px] block font-semibold">Arguments Passed:</span>
                        <pre className="text-slate-200 bg-slate-950 p-2.5 rounded-lg mt-1 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto">
                          <code className="block w-full max-w-full break-all whitespace-pre-wrap">{JSON.stringify(tool.input, null, 2)}</code>
                        </pre>
                      </div>
                      <div className="min-w-0 max-w-full">
                        <span className="text-slate-400 text-[10px] block font-semibold">Returned Result:</span>
                        <pre className="text-emerald-400 bg-slate-950 p-2.5 rounded-lg mt-1 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto">
                          <code className="block w-full max-w-full break-all whitespace-pre-wrap">{JSON.stringify(tool.output, null, 2)}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 4: Audit Summary */}
              {activeTab === 'audit' && result?.auditSummary && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[10px] font-bold uppercase">PII Protection Status</span>
                    <strong className="text-emerald-700 text-sm block font-extrabold">{result.auditSummary.pIIStatus}</strong>
                  </div>

                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[10px] font-bold uppercase">Guardrails Passed</span>
                    <strong className="text-emerald-700 text-sm block font-extrabold">{result.auditSummary.guardrailsPassed} / 4 Passed</strong>
                  </div>

                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[10px] font-bold uppercase">Total Token Count</span>
                    <strong className="text-slate-900 text-sm block font-extrabold">{result.auditSummary.tokensUsed} Tokens</strong>
                  </div>

                  <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[10px] font-bold uppercase">Estimated Query Cost</span>
                    <strong className="text-slate-900 text-sm block font-extrabold">${result.auditSummary.estimatedCostUsd} USD</strong>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center justify-between font-medium">
              <span>Harness Audit Snapshot ID: {result?.executionId || 'READY'}</span>
              <span>Mode: {useLiveApi ? 'Live Gemini API' : 'Deterministic Simulation'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
