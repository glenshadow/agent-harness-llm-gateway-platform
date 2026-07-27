/**
 * @file AgentHarnessVisualizer.tsx
 * @description Interactive visualizer component for the Autonomous Agent Execution Harness.
 * Demonstrates the 4 core pillars of an enterprise agent harness:
 * Execution Loop, Safety Gatekeeper, Context Manager, and Persistence Layer.
 */

import React, { useState, useRef } from 'react';
import { Cpu, ShieldCheck, Database, Layers, ArrowRight, Play, RefreshCw, CheckCircle2, Lock, Terminal, Sparkles, Check, Info } from 'lucide-react';

/**
 * Interface representing detailed step data in the 5-phase harness loop
 */
interface LoopStepDetail {
  /** 1-indexed step number in the execution loop */
  stepNum: number;
  /** Short title of the execution step */
  title: string;
  /** High-level summary string */
  summary: string;
  /** Technical subtitle */
  subtitle: string;
  /** Detailed step description */
  description: string;
  /** Structured JSON trace payload */
  payload: Record<string, any>;
  /** Safety and governance controls applied at this step */
  controls: string;
  /** Impact on Synchrony FinTech compliance and operations */
  fintechImpact: string;
}

/**
 * Static mock data representing an end-to-end Lowe's Advantage Card credit line increase request
 */
const LOOP_STEPS_DATA: LoopStepDetail[] = [
  {
    stepNum: 1,
    title: 'User Task Goal',
    summary: 'e.g. "Evaluate Lowe\'s Advantage Card credit line increase"',
    subtitle: 'Initial Prompt Ingestion & Merchant Intent Classification',
    description: 'The cardholder or POS system submits a request via SyPI. The harness ingests the task, normalizes merchant partner context, verifies session tokens, and initializes execution state.',
    payload: {
      step: 1,
      stage: "USER_TASK_GOAL",
      task_id: "TASK-SYNC-2026-8841",
      input_prompt: "Evaluate Lowe's Advantage Card credit line increase from $8,500 to $15,000 for account ACC-SYNC-99218.",
      context_metadata: {
        partner_id: "LOWES-ADVANTAGE-POS",
        cardholder_id: "ACC-SYNC-99218",
        requested_credit_limit: 15000,
        timestamp: "2026-07-24T10:15:00Z"
      }
    },
    controls: 'SyPI Ingress PII/PCI masking shield, merchant JWT authorization, rate-limit quota check.',
    fintechImpact: 'Isolates partner session context and redacts sensitive cardholder numbers before model memory allocation.'
  },
  {
    stepNum: 2,
    title: 'Model Reflection',
    summary: 'Model selects SyPI connector & PRISM scorer',
    subtitle: 'Goal Decomposition & Synchrony Tool Selection',
    description: 'The LLM evaluates conversation history and tool schemas (mcp_sypi_merchant_connector + skill_prism_credit_scorer). It formulates a thought chain to inspect payment history and score risk.',
    payload: {
      step: 2,
      stage: "MODEL_REFLECTION",
      thought_chain: "I need to invoke `mcp_sypi_merchant_connector` to pull account tenure and payment history for Lowe's Advantage cardholder #99218, then execute `skill_prism_credit_scorer`.",
      selected_action: {
        tool_name: "mcp_sypi_merchant_connector",
        parameters: {
          partner_id: "LOWES-ADVANTAGE-POS",
          account_id: "ACC-SYNC-99218",
          ssn_masked: "XXX-XX-4912"
        }
      }
    },
    controls: 'Strict JSON schema matching, temperature capping (0.1 for financial calculations), partner scope check.',
    fintechImpact: 'Ensures deterministic tool selection adhering strictly to Synchrony credit underwriting policies.'
  },
  {
    stepNum: 3,
    title: 'Tool Dispatch',
    summary: 'Executes `mcp_sypi_merchant_connector` safely',
    subtitle: 'Safety Verification & SyPI RPC Dispatch',
    description: 'The harness passes the requested tool call through the Safety Gatekeeper. Upon validation against hard credit limits and PCI rules, the RPC call is dispatched to the SyPI MCP server.',
    payload: {
      step: 3,
      stage: "TOOL_DISPATCH",
      gatekeeper_status: "PASSED_VERIFICATION",
      target_service: "mcp://sypi.synchrony.internal/merchant-connector",
      execution_mode: "SECURE_RPC",
      dispatch_timestamp: "2026-07-24T10:15:01.080Z",
      latency_ms: 118
    },
    controls: 'PRISM maximum auto-approve cap ($25,000 threshold), circuit-breaker timeout, non-repudiation audit hashing.',
    fintechImpact: 'Interposes deterministic credit risk and Fair Lending rules between AI model reasoning and core credit ledgers.'
  },
  {
    stepNum: 4,
    title: 'Observation Injection',
    summary: 'SyPI ledger & FICO returned into context',
    subtitle: 'Context Integration & Data Sanitization',
    description: 'The tool execution result is received by the harness, sanitized for raw account numbers or excessive payload bloat, and injected into active prompt memory as a structured Observation.',
    payload: {
      step: 4,
      stage: "OBSERVATION_INJECTION",
      raw_observation: {
        fico_score: 748,
        account_tenure_months: 42,
        payment_history: "100% On-Time",
        current_limit: 8500,
        prism_risk_tier: "TIER_A_PRIME"
      },
      context_tokens_added: 162,
      sanitization_flags: ["PAN_MASKED", "SSN_REDACTED"]
    },
    controls: 'PCI-DSS card masking filter, memory token window compression, raw response schema validation.',
    fintechImpact: 'Keeps sensitive cardholder credentials out of model logs while retaining full underwriting context.'
  },
  {
    stepNum: 5,
    title: 'Completion Check',
    summary: 'Final credit limit decision & promo tier assignment',
    subtitle: 'Goal Satisfaction & State Checkpoint',
    description: 'The model evaluates the updated context. Having verified FICO, tenure, and DTI, it outputs the final credit line decision with promotional financing options (e.g. 5% Off Everyday or 6-Month 0% APR).',
    payload: {
      step: 5,
      stage: "COMPLETION_CHECK",
      goal_satisfied: true,
      loop_iterations_used: 1,
      final_verdict: "APPROVED_CREDIT_LINE_INCREASE",
      assigned_credit_limit: 15000,
      confidence_score: 0.99,
      audit_trail_id: "AUDIT-SYNC-PRISM-99210"
    },
    controls: 'Human-in-the-loop escalation trigger if limit > $25k or PRISM risk score > 0.40, snapshot save.',
    fintechImpact: 'Delivers transparent, compliant credit decisions with verifiable audit trails for CFPB and OCC compliance.'
  }
];

/**
 * Agent Harness Visualizer Component
 */
export const AgentHarnessVisualizer: React.FC = () => {

  const [activeTab, setActiveTab] = useState<'loop' | 'gatekeeper' | 'context' | 'persistence'>('loop');
  const [selectedLoopStep, setSelectedLoopStep] = useState<number>(1);

  const pillarDetailRef = useRef<HTMLDivElement>(null);
  const stepDetailRef = useRef<HTMLDivElement>(null);

  const activeStepDetail = LOOP_STEPS_DATA.find((s) => s.stepNum === selectedLoopStep) || LOOP_STEPS_DATA[0];

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (window.innerWidth >= 640) return;
    const performScroll = () => {
      if (!ref.current) return;
      const headerElem = document.querySelector('header');
      const isSticky = window.innerWidth >= 640;
      const headerHeight = (headerElem && isSticky) ? Math.round(headerElem.getBoundingClientRect().height) : 0;

      ref.current.style.scrollMarginTop = `${headerHeight + 16}px`;

      ref.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };

    performScroll();
    requestAnimationFrame(() => {
      setTimeout(performScroll, 30);
    });
  };

  const handleTabClick = (tab: 'loop' | 'gatekeeper' | 'context' | 'persistence') => {
    setActiveTab(tab);
    scrollToRef(pillarDetailRef);
  };

  const handleStepClick = (stepNum: number) => {
    setSelectedLoopStep(stepNum);
    scrollToRef(stepDetailRef);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Overview Intro */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-3.5 py-1 rounded-lg bg-slate-900 text-[#FFC72C] font-mono text-xs font-extrabold">
                Core Architectural Layer #2
              </span>
              <span className="text-slate-500 text-xs font-mono font-medium">Autonomous Execution Runtime</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">Agent Harness</h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              The <strong>Agent Harness</strong> is the iterative runtime environment, guardrail framework, and state engine surrounding a foundational AI model. It transforms a simple conversational chatbot into an autonomous worker capable of executing multi-step workflows, invoking tools, and verifying outcomes safely.
            </p>
          </div>
        </div>

        {/* 4 Pillars Tab Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
          <button
            onClick={() => handleTabClick('loop')}
            className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${
              activeTab === 'loop'
                ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${activeTab === 'loop' ? 'bg-[#FFC72C] text-slate-900 font-bold' : 'bg-slate-200 text-slate-700'}`}>
                <RefreshCw className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-mono font-bold ${activeTab === 'loop' ? 'text-[#FFC72C]' : 'text-slate-700'}`}>PILLAR 1</span>
            </div>
            <h3 className={`font-bold text-sm ${activeTab === 'loop' ? 'text-white' : 'text-slate-900'}`}>1. Execution Loop</h3>
            <p className={`text-xs mt-1 leading-relaxed ${activeTab === 'loop' ? 'text-slate-200' : 'text-slate-600'}`}>Iterative reasoning cycle: Goal &rarr; Tool Selection &rarr; Execution &rarr; Reflection.</p>
          </button>

          <button
            onClick={() => handleTabClick('gatekeeper')}
            className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${
              activeTab === 'gatekeeper'
                ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${activeTab === 'gatekeeper' ? 'bg-emerald-500 text-white font-bold' : 'bg-slate-200 text-slate-700'}`}>
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-mono font-bold ${activeTab === 'gatekeeper' ? 'text-emerald-400' : 'text-emerald-700'}`}>PILLAR 2</span>
            </div>
            <h3 className={`font-bold text-sm ${activeTab === 'gatekeeper' ? 'text-white' : 'text-slate-900'}`}>2. Safety Gatekeeper</h3>
            <p className={`text-xs mt-1 leading-relaxed ${activeTab === 'gatekeeper' ? 'text-slate-200' : 'text-slate-600'}`}>Hard dollar limits, PII filters, regulatory checks, human approval gates.</p>
          </button>

          <button
            onClick={() => handleTabClick('context')}
            className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${
              activeTab === 'context'
                ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${activeTab === 'context' ? 'bg-[#FFC72C] text-slate-900 font-bold' : 'bg-slate-200 text-slate-700'}`}>
                <Layers className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-mono font-bold ${activeTab === 'context' ? 'text-[#FFC72C]' : 'text-slate-700'}`}>PILLAR 3</span>
            </div>
            <h3 className={`font-bold text-sm ${activeTab === 'context' ? 'text-white' : 'text-slate-900'}`}>3. Context Manager</h3>
            <p className={`text-xs mt-1 leading-relaxed ${activeTab === 'context' ? 'text-slate-200' : 'text-slate-600'}`}>Dynamic token budget manager, RAG context windowing, system prompt assembly.</p>
          </button>

          <button
            onClick={() => handleTabClick('persistence')}
            className={`p-4 rounded-xl border transition-all text-left cursor-pointer ${
              activeTab === 'persistence'
                ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${activeTab === 'persistence' ? 'bg-[#FFC72C] text-slate-900 font-bold' : 'bg-slate-200 text-slate-700'}`}>
                <Database className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-mono font-bold ${activeTab === 'persistence' ? 'text-[#FFC72C]' : 'text-slate-700'}`}>PILLAR 4</span>
            </div>
            <h3 className={`font-bold text-sm ${activeTab === 'persistence' ? 'text-white' : 'text-slate-900'}`}>4. Persistence Layer</h3>
            <p className={`text-xs mt-1 leading-relaxed ${activeTab === 'persistence' ? 'text-slate-200' : 'text-slate-600'}`}>Session state, execution step checkpoints, non-repudiation audit logs.</p>
          </button>
        </div>
      </div>

      {/* Pillar Detail Section */}
      <div ref={pillarDetailRef} className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm scroll-mt-36 sm:scroll-mt-40">
        {activeTab === 'loop' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs font-mono font-bold text-slate-900">Pillar 1: Execution Loop Architecture</span>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mt-0.5">Goal Decomposition &amp; Iterative Tool Dispatch</h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
                The execution loop is an event-driven cycle where the model receives feedback from tool invocations, reflects on remaining sub-goals, and decides whether to invoke additional tools or finalize output.
              </p>
            </div>

            {/* Loop Visual Diagram - Interactive Steps */}
            <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Info className="w-4 h-4 shrink-0 text-slate-900" />
                  <span>Click any step below to inspect its detailed runtime payload:</span>
                </span>
                <span className="text-xs font-mono text-slate-500 font-semibold">
                  Step {selectedLoopStep} of 5 Active
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 relative">
                {LOOP_STEPS_DATA.map((step) => {
                  const isSelected = selectedLoopStep === step.stepNum;
                  return (
                    <button
                      key={step.stepNum}
                      onClick={() => handleStepClick(step.stepNum)}
                      className={`p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between space-y-2 text-left relative group min-w-0 ${
                        isSelected
                          ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md ring-2 ring-[#FFC72C]/40'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="min-w-0 w-full">
                        <div className={`w-8 h-8 rounded-full font-bold flex items-center justify-center mx-auto text-xs transition-colors ${
                          isSelected
                            ? 'bg-[#FFC72C] text-slate-900'
                            : step.stepNum === 5
                            ? 'bg-emerald-100 text-emerald-800 font-bold'
                            : 'bg-slate-200 text-slate-800'
                        }`}>
                          {step.stepNum}
                        </div>
                        <h4 className={`font-extrabold text-xs mt-2 transition-colors break-words ${isSelected ? 'text-[#FFC72C]' : 'text-slate-900'}`}>
                          {step.title}
                        </h4>
                        <p className={`text-[11px] mt-1 leading-tight break-words font-sans ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>
                          {step.summary}
                        </p>
                      </div>

                      <div className="pt-2 text-[10px] font-mono font-semibold flex items-center justify-center gap-1 min-w-0">
                        {isSelected ? (
                          <span className="text-[#FFC72C] flex items-center gap-1">
                            <Check className="w-3 h-3 shrink-0" /> Inspected
                          </span>
                        ) : (
                          <span className="text-slate-900 font-bold group-hover:underline">
                            Click to Inspect &rarr;
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Step Deep Dive Details Inspection Card */}
              <div ref={stepDetailRef} className="mt-6 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-36 sm:scroll-mt-40">
                <div className="border-b border-slate-200 pb-3 space-y-2">
                  <div className="flex items-start sm:items-center justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-slate-900 text-[#FFC72C] font-mono font-bold text-xs flex items-center justify-center shadow-sm shrink-0">
                        #{activeStepDetail.stepNum}
                      </span>
                      <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                        {activeStepDetail.title}
                      </h4>
                    </div>
                    <span className="text-[10px] sm:text-xs font-mono text-slate-700 bg-slate-100 px-2.5 py-1 rounded border border-slate-200 shrink-0 font-semibold">
                      Phase: <span className="text-slate-900 font-bold">{activeStepDetail.payload.stage}</span>
                    </span>
                  </div>
                  <div className="pl-9">
                    <span className="inline-block text-xs font-mono font-semibold text-slate-900 bg-slate-100 border border-slate-300 px-2.5 py-0.5 rounded-md break-words">
                      {activeStepDetail.subtitle}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeStepDetail.description}
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-w-0 max-w-full">
                  {/* JSON Telemetry Payload */}
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2 min-w-0 max-w-full overflow-hidden shadow-inner">
                    <div className="flex items-center justify-between text-xs font-mono text-[#FFC72C] font-bold border-b border-slate-700/80 pb-2">
                      <div className="flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Harness Step Payload (JSON Trace)</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-normal">Real-Time Telemetry</span>
                    </div>
                    <pre className="text-[11px] font-mono text-emerald-400 p-2 bg-slate-950 rounded-lg whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto">
                      <code className="block w-full max-w-full break-all whitespace-pre-wrap">{JSON.stringify(activeStepDetail.payload, null, 2)}</code>
                    </pre>
                  </div>

                  {/* Governance & Controls */}
                  <div className="space-y-3">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-900 font-bold border-b border-slate-200 pb-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Security &amp; Governance Controls</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {activeStepDetail.controls}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono text-slate-900 font-bold border-b border-slate-200 pb-2">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        <span>FinTech Enterprise Impact</span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed font-medium">
                        {activeStepDetail.fintechImpact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-w-0 max-w-full">
              <div className="bg-white p-4.5 rounded-xl border border-slate-200 min-w-0 max-w-full overflow-hidden shadow-2xs">
                <h4 className="font-bold text-sm text-slate-900 mb-2.5 flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-slate-900 shrink-0" />
                  <span>Execution Loop Code Structure</span>
                </h4>
                <pre className="bg-slate-900 p-3.5 rounded-xl text-xs font-mono text-emerald-400 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto shadow-inner">
                  <code className="block w-full max-w-full break-all whitespace-pre-wrap">
{`async function runExecutionLoop(task, maxSteps = 5) {
  let steps = 0;
  while (steps < maxSteps) {
    const action = await model.reason({ task, history });
    if (action.type === 'FINAL_ANSWER') return action.result;
    
    // Safety Gatekeeper check before executing tool
    const allowed = await gatekeeper.verify(action.toolCall);
    if (!allowed) throw new Error("Blocked by Gatekeeper");
    
    const observation = await tools.execute(action.toolCall);
    history.push({ action, observation });
    steps++;
  }
}`}
                  </code>
                </pre>
              </div>

              <div className="bg-white p-4.5 rounded-xl border border-slate-200 space-y-3 shadow-2xs">
                <h4 className="font-bold text-sm text-slate-900 mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>FinTech Engineering Takeaways</span>
                </h4>
                <ul className="text-xs text-slate-700 space-y-2.5 list-disc list-inside leading-relaxed">
                  <li><strong className="text-slate-900">Infinite Loop Protection:</strong> Enforces hard iteration limits (e.g., max 5 cycles) to prevent runaway token expenditure.</li>
                  <li><strong className="text-slate-900">Deterministic Tool Invocation:</strong> Validates input parameters against JSON schemas prior to execution.</li>
                  <li><strong className="text-slate-900">Sub-Agent Delegation:</strong> Can spawn dedicated sub-agents (e.g. Fraud Agent) for complex sub-tasks.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gatekeeper' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs font-mono font-bold text-emerald-700">Pillar 2: Safety Gatekeeper</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">Pre &amp; Post Execution Guardrail Enforcer</h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                The Safety Gatekeeper wraps every input and output in the harness. In banking, the AI model never directly invokes financial transactions without passing through hard deterministic rules and compliance gates.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Lock className="w-4 h-4 text-slate-900" />
                  <span>Transaction Limit Gates</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Hard coded dollar limits (e.g. max $25,000 for autonomous loan underwriting). Any amount exceeding threshold forces Human-In-The-Loop approval.
                </p>
              </div>

              <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Regulatory FCRA / AML Checks</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Validates that model reasoning complies with Fair Credit Reporting Act disclosures and does not utilize protected demographic fields.
                </p>
              </div>

              <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <CheckCircle2 className="w-4 h-4 text-slate-900" />
                  <span>PII &amp; Output Sanitization</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Redacts customer social security numbers, credit card CVVs, and account numbers prior to returning output to the browser UI.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'context' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs font-mono font-bold text-slate-900">Pillar 3: Context Manager</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">Token Allocation &amp; RAG Window Management</h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                Manages how prompt context, system instructions, RAG context vectors, and tool definitions are packed into the model's token budget without exceeding context windows or causing model hallucination.
              </p>
            </div>

            <div className="bg-slate-900 p-4.5 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 space-y-2 shadow-inner">
              <div className="flex items-center justify-between text-[#FFC72C] font-bold border-b border-slate-700/80 pb-2">
                <span>Token Budget Breakdown (Example 128k Window)</span>
                <span>4,120 / 128,000 Tokens (3.2%)</span>
              </div>
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between"><span>[System Instructions]</span><span className="text-slate-400">450 tokens</span></div>
                <div className="flex justify-between"><span>[MCP Tool Schemas & Custom Skills]</span><span className="text-slate-400">1,200 tokens</span></div>
                <div className="flex justify-between"><span>[RAG Context - Customer Ledger]</span><span className="text-slate-400">1,850 tokens</span></div>
                <div className="flex justify-between"><span>[Conversation History Buffer]</span><span className="text-slate-400">620 tokens</span></div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'persistence' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-xs font-mono font-bold text-slate-900">Pillar 4: Persistence &amp; State Engine</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">Checkpoints &amp; Audit Non-Repudiation</h3>
              <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                Ensures that every step of the agent's multi-turn reasoning and tool invocation history is saved into persistent storage (e.g. Firestore / PostgreSQL), allowing exact step replay and compliance auditability.
              </p>
            </div>

            <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-3">
              <p className="leading-relaxed">
                In banking, every automated credit decision or transaction hold must be traceable. The persistence layer saves immutable execution snapshots containing:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-mono">
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong className="text-slate-900 block mb-1">Execution Snapshot #1</strong>
                  Exact model version, system prompt hash, and raw inputs.
                </div>
                <div className="p-3.5 bg-white rounded-xl border border-slate-200 shadow-2xs">
                  <strong className="text-slate-900 block mb-1">Tool Invocation Log</strong>
                  Arguments passed to MCP servers and exact responses received.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
