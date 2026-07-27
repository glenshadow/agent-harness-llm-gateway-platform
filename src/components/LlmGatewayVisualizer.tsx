import React, { useState, useRef } from 'react';
import { ShieldCheck, ShieldAlert, Cpu, Database, Activity, RefreshCw, Zap, ArrowRight, Lock, CheckCircle2, Layers } from 'lucide-react';

export const LlmGatewayVisualizer: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<string>('ingress');
  const [simulatedQuery, setSimulatedQuery] = useState<string>(
    'Query Lowe\'s Advantage Card credit line and CareCredit 0% APR promo eligibility for SSN 992-18-4912.'
  );
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(0);

  const pipelineRef = useRef<HTMLDivElement>(null);
  const inspectorRef = useRef<HTMLDivElement>(null);

  const scrollToPipeline = () => {
    if (window.innerWidth >= 640) return;
    const performScroll = () => {
      if (!pipelineRef.current) return;
      const headerElem = document.querySelector('header');
      const isSticky = window.innerWidth >= 640;
      const headerHeight = (headerElem && isSticky) ? Math.round(headerElem.getBoundingClientRect().height) : 0;

      // Set scrollMarginTop dynamically on the element
      pipelineRef.current.style.scrollMarginTop = `${headerHeight + 16}px`;

      // Use native scrollIntoView which respects scrollMarginTop
      pipelineRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };

    // Execute immediately and after paint tick to ensure layout stability
    performScroll();
    requestAnimationFrame(() => {
      setTimeout(performScroll, 30);
    });
  };

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(nodeId);

    const scrollToInspector = () => {
      if (window.innerWidth >= 640) return;
      if (!inspectorRef.current) return;
      const headerElem = document.querySelector('header');
      const isSticky = window.innerWidth >= 640;
      const headerHeight = (headerElem && isSticky) ? Math.round(headerElem.getBoundingClientRect().height) : 0;

      inspectorRef.current.style.scrollMarginTop = `${headerHeight + 16}px`;

      inspectorRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    };

    scrollToInspector();
    requestAnimationFrame(() => {
      setTimeout(scrollToInspector, 30);
    });
  };

  const runSimulation = () => {
    scrollToPipeline();
    setIsProcessing(true);
    setActiveStep(1);
    const steps = [1, 2, 3, 4, 5, 6];
    steps.forEach((step, idx) => {
      setTimeout(() => {
        setActiveStep(step);
        if (step === 6) setIsProcessing(false);
      }, (idx + 1) * 600);
    });
  };

  const GATEWAY_NODES = [
    {
      id: 'ingress',
      title: '1. Ingress & Partner Isolation',
      icon: Activity,
      status: activeStep >= 1 ? 'active' : 'idle',
      shortDesc: 'Enforces merchant partner API keys, rate limits, and multi-tenant co-branded policies.',
      details: {
        function: 'Throttles high-frequency SyPI transactions and isolates partner sessions (Lowe\'s Advantage, CareCredit, Amazon, Sam\'s Club, PayPal). Enforces partner-specific API key policies and POS request quotas.',
        fintechImpact: 'Prevents cross-merchant data leakage and ensures partner-specific co-branded security policies, token budgets, and POS latency limits.',
        techStack: 'Redis Token Bucket + Synchrony Co-Branded Partner Gateway Middleware',
        dataSample: 'Partner: LOWES-ADVANTAGE-POS | Policy: CO_BRANDED_PLCC_SECURE | Rate: 450 req/sec | Quota: 91% Remaining'
      }
    },
    {
      id: 'security',
      title: '2. PII/PCI Redactor & HIPAA Shield',
      icon: Lock,
      status: activeStep >= 2 ? 'active' : 'idle',
      shortDesc: 'Masks cardholder PAN, SSNs, and CareCredit medical PHI before upstream LLM call.',
      details: {
        function: 'Scans prompt payloads for 16-digit card numbers (PAN), SSNs, and CareCredit medical procedure codes, enforcing partner-specific redaction rules.',
        fintechImpact: 'Achieves total PCI-DSS Level 1 & HIPAA/HITECH compliance by preventing raw cardholder and patient health data from leaving Synchrony safe zones.',
        techStack: 'Synchrony PII/PHI Regex Filter + Co-Branded Token Classifier Guard',
        dataSample: 'Input: "...Card 4111-2222-3333-4444 SSN 992-18-4912..." => Masked: "...Card XXXX-XXXX-XXXX-4444 SSN XXX-XX-4912..." [PCI & HIPAA Clean: YES]'
      }
    },
    {
      id: 'cache',
      title: '3. Merchant Semantic Cache',
      icon: Database,
      status: activeStep >= 3 ? 'active' : 'idle',
      shortDesc: 'Checks vector store for identical promotional financing terms & merchant FAQs.',
      details: {
        function: 'Instantly returns cached answers for 0% APR promo terms, merchant card reward rules, and disclosures without invoking LLM.',
        fintechImpact: 'Dramatically accelerates point-of-sale response times from ~800ms to 6ms during heavy shopping events.',
        techStack: 'Vector Embeddings + Synchrony Enterprise Redis Cache',
        dataSample: 'Cache Hit (Promo Rules Match: 0.98) -> Returning CareCredit 12-Month 0% APR Terms'
      }
    },
    {
      id: 'router',
      title: '4. Intelligent Model Router',
      icon: Cpu,
      status: activeStep >= 4 ? 'active' : 'idle',
      shortDesc: 'Routes POS checkout prompts vs complex dispute evaluations to optimal model tiers.',
      details: {
        function: 'Routes fast POS credit line queries to sub-300ms Gemini 3.6 Flash and multi-page merchant dispute audits to Gemini Pro.',
        fintechImpact: 'Maintains strict POS sub-second SLAs for checkout approval while reducing compute overhead.',
        techStack: 'Synchrony SLA Routing Engine + Model Matrix',
        dataSample: 'Selected: gemini-3.6-flash | Latency SLA: < 350ms | Cost: $0.00008/1k tokens'
      }
    },
    {
      id: 'fallback',
      title: '5. Peak Shopping Fallback Engine',
      icon: RefreshCw,
      status: activeStep >= 5 ? 'active' : 'idle',
      shortDesc: 'Guarantees 99.999% uptime during Black Friday & Cyber Monday retail surges.',
      details: {
        function: 'Implements instant circuit-breaker fallback to secondary model regions if primary API encounters latency spikes.',
        fintechImpact: 'Ensures zero missed credit applications at POS during peak retail shopping surges across Amazon & Lowe\'s.',
        techStack: 'Circuit Breaker + Exponential Backoff Failover',
        dataSample: 'Primary Provider: HEALTHY (200 OK) | Peak Throughput SLA: ACTIVE'
      }
    },
    {
      id: 'audit',
      title: '6. Regulatory Audit & Telemetry',
      icon: ShieldCheck,
      status: activeStep >= 6 ? 'active' : 'idle',
      shortDesc: 'Logs non-repudiation audit records for CFPB, OCC, and FDIC compliance.',
      details: {
        function: 'Writes immutable telemetry logs recording prompt tokens, model decision outputs, and PRISM risk scores.',
        fintechImpact: 'Provides required audit evidence for banking regulators (CFPB, OCC, FDIC) explaining automated credit decisioning.',
        techStack: 'OpenTelemetry + Synchrony Immutable Audit Ledger',
        dataSample: 'Audit Hash: AUDIT-SYNC-882910 | Status: SUCCESS | Execution Duration: 242ms'
      }
    }
  ];

  const selectedNodeData = GATEWAY_NODES.find(n => n.id === selectedNode) || GATEWAY_NODES[0];

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Intro Header */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className="px-3.5 py-1 rounded-lg bg-slate-900 text-[#FFC72C] font-mono text-xs font-extrabold">
                Core Architectural Layer #1
              </span>
              <span className="text-slate-500 text-xs font-mono font-medium">Synchrony Gateway Infrastructure</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">LLM Gateway</h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-3xl leading-relaxed">
              The <strong>LLM Gateway</strong> acts as a centralized reverse proxy and control plane sitting between application frontends and foundational AI models. It enforces security guardrails, PII redaction, intelligent model routing, semantic caching, and regulatory audit logging.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={runSimulation}
              disabled={isProcessing}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 rounded-xl font-extrabold text-xs sm:text-sm transition shadow-sm disabled:opacity-50 cursor-pointer min-h-[42px]"
            >
              <Zap className={`w-4 h-4 text-slate-900 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Tracing Query Flow...' : 'Simulate Gateway Flow'}</span>
            </button>
          </div>
        </div>

        {/* Live Tracing Bar */}
        <div className="mt-5 bg-slate-50 rounded-xl p-3.5 sm:p-4 border border-slate-200 space-y-3">
          <div>
            <label className="block text-xs font-extrabold uppercase text-slate-700 tracking-wider mb-1.5">
              Co-Branded Partner Security Policy Rule Filter Presets:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => {
                  setSimulatedQuery("Lowe's Advantage POS Policy: Pre-qualify $3,500 kitchen appliance project with 12-Month 0% APR promo financing for SSN 992-18-4912.");
                  runSimulation();
                }}
                className="p-2.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-left transition cursor-pointer group"
              >
                <div className="text-[10px] font-mono font-extrabold text-amber-600 uppercase">Lowe's Advantage</div>
                <div className="text-xs font-bold text-slate-900 group-hover:text-amber-600 line-clamp-1">$3,500 Kitchen Appliance 0% APR</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSimulatedQuery("CareCredit HIPAA PHI Policy: Evaluate $2,200 emergency dental financing (0% APR) for Patient ACC-CARE-1049 at Provider #CC-9921.");
                  runSimulation();
                }}
                className="p-2.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-left transition cursor-pointer group"
              >
                <div className="text-[10px] font-mono font-extrabold text-emerald-600 uppercase">CareCredit Medical</div>
                <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-600 line-clamp-1">$2,200 Dental Emergency 0% APR</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSimulatedQuery("Amazon Store Card Policy: Evaluate $5,000 credit limit increase with 5% Back rewards vs 12-Month Equal Pay promo option.");
                  runSimulation();
                }}
                className="p-2.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-left transition cursor-pointer group"
              >
                <div className="text-[10px] font-mono font-extrabold text-blue-600 uppercase">Amazon Store Card</div>
                <div className="text-xs font-bold text-slate-900 group-hover:text-blue-600 line-clamp-1">$5,000 Limit Increase &amp; Equal Pay</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSimulatedQuery("Sam's Club Business Policy: Verify $4,800 POS bulk order authorization for commercial cardholder ACC-SAMS-4412.");
                  runSimulation();
                }}
                className="p-2.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-left transition cursor-pointer group"
              >
                <div className="text-[10px] font-mono font-extrabold text-purple-600 uppercase">Sam's Club Credit</div>
                <div className="text-xs font-bold text-slate-900 group-hover:text-purple-600 line-clamp-1">$4,800 POS Bulk Checkout Verification</div>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Active Ingress Gateway Trace Payload:
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <input
                type="text"
                value={simulatedQuery}
                onChange={(e) => setSimulatedQuery(e.target.value)}
                className="flex-1 bg-white border border-slate-300 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-slate-900 font-mono focus:outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800"
              />
              <button
                onClick={runSimulation}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition cursor-pointer shrink-0"
              >
                Run Trace
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Gateway Pipeline Map */}
      <div ref={pipelineRef} className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-7 shadow-sm scroll-mt-36 sm:scroll-mt-40">
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-4 flex flex-wrap items-center gap-2">
          <Layers className="w-5 h-5 text-amber-500" />
          <span>Interactive LLM Gateway Execution Pipeline</span>
          <span className="text-xs text-slate-500 font-normal">(Click any node to inspect internals)</span>
        </h3>

        {/* Pipeline Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {GATEWAY_NODES.map((node, index) => {
            const Icon = node.icon;
            const isSelected = selectedNode === node.id;
            const isStepActive = activeStep >= index + 1;

            return (
              <div
                key={node.id}
                onClick={() => handleNodeClick(node.id)}
                className={`relative p-3.5 sm:p-4 rounded-xl border transition cursor-pointer flex flex-col justify-between min-w-0 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-[#FFC72C] shadow-md'
                    : isStepActive
                    ? 'bg-emerald-50/80 border-emerald-500 text-slate-900'
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900'
                }`}
              >
                {/* Active Indicator Pulse */}
                {isStepActive && (
                  <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-3 h-3 text-white" />
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#FFC72C] text-slate-900 font-bold' : 'bg-slate-200 text-slate-700'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className={`text-[10px] font-mono ${isSelected ? 'text-[#FFC72C]' : 'text-slate-400'}`}>#{index + 1}</span>
                  </div>

                  <h4 className={`font-bold text-xs line-clamp-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>{node.title.split('. ')[1]}</h4>
                  <p className={`text-[11px] mt-1 line-clamp-2 ${isSelected ? 'text-slate-200' : 'text-slate-600'}`}>{node.shortDesc}</p>
                </div>

                <div className={`mt-3 pt-2 border-t flex items-center justify-between text-[10px] font-mono font-semibold ${
                  isSelected ? 'border-white/20 text-[#FFC72C]' : 'border-slate-200 text-slate-900'
                }`}>
                  <span>
                    {isSelected ? 'SELECTED' : 'INSPECT'}
                  </span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Node Inspector Panel */}
        <div ref={inspectorRef} className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-6 scroll-mt-36 sm:scroll-mt-40">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
            <div className="p-2.5 bg-slate-900 text-[#FFC72C] rounded-xl shrink-0 shadow-sm">
              {React.createElement(selectedNodeData.icon, { className: 'w-5 h-5' })}
            </div>
            <div>
              <h4 className="font-extrabold text-base text-slate-900">{selectedNodeData.title}</h4>
              <p className="text-xs text-slate-700 font-mono font-semibold">{selectedNodeData.shortDesc}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Core Functionality
                </span>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed bg-white p-3 sm:p-4 rounded-xl border border-slate-200 shadow-2xs">
                  {selectedNodeData.details.function}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                  Synchrony Business &amp; Compliance Impact
                </span>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed bg-emerald-50 p-3 sm:p-4 rounded-xl border border-emerald-200">
                  {selectedNodeData.details.fintechImpact}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Underlying Tech Stack &amp; Mechanism
                </span>
                <p className="text-xs text-slate-900 font-mono font-semibold bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                  {selectedNodeData.details.techStack}
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                  Live Telemetry Trace Sample
                </span>
                <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-wrap break-all break-words shadow-inner">
                  <code>{selectedNodeData.details.dataSample}</code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
