/**
 * @file Header.tsx
 * @description Header navigation component for the Synchrony Financial Enterprise AI Gateway application.
 * Displays system status, API mode indicator pills, title bar with inline 'About' modal button,
 * and primary tab controls for navigation across the 5 core sections.
 */

import React from 'react';
import { ActiveView, GatewayStatus } from '../types';
import { ShieldCheck, Cpu, GitCompare, Play, Download, Terminal, Zap, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { SynchronyLogo } from './SynchronyLogo';

/**
 * Props for the Header component
 */
interface HeaderProps {
  /** Currently active tab view state */
  activeView: ActiveView;
  /** Function callback to switch the active view tab */
  setActiveView: (view: ActiveView) => void;
  /** Backend LLM Gateway status metadata containing API key presence */
  gatewayStatus: GatewayStatus | null;
  /** Callback trigger to open the Local Setup Guide modal */
  onOpenSetup: () => void;
}

/**
 * Primary Application Header Component
 */
export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  gatewayStatus,
  onOpenSetup,
}) => {
  return (
    <header className="z-40 sm:sticky sm:top-0 sm:z-50 bg-white">
      {/* Top Banner & Brand Title Header - Fixed on mobile & desktop */}
      <div className="sticky top-0 z-50 sm:static bg-slate-50 border-b border-slate-200 shadow-xs border-t-4 border-[#FFC72C]">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 text-xs flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 text-slate-700 font-medium">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-600 text-[11px] sm:text-xs">
              Candidate: <strong className="text-slate-900 font-bold">Chris Schiebel</strong>
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto sm:ml-0">
            <div className="flex items-center gap-1 text-[11px] sm:text-xs">
              {gatewayStatus?.has_api_key ? (
                <span className="flex items-center gap-1 text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Live Gemini API</span>
                </span>
              ) : (
                <span className="flex items-center gap-1 text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Harness Simulation</span>
                </span>
              )}
            </div>
            <button
              onClick={onOpenSetup}
              className="flex items-center gap-1.5 px-3 py-1 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 rounded-lg text-[11px] sm:text-xs font-extrabold transition shadow-xs cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-900" />
              <span className="hidden sm:inline">Local Run &amp; Guide</span>
              <span className="sm:hidden">Guide</span>
            </button>
          </div>
        </div>

        {/* Main Brand Title Header */}
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer" onClick={() => setActiveView('overview')}>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-900 p-1.5 sm:p-2 shadow-xs shrink-0 flex items-center justify-center border border-slate-800">
              <SynchronyLogo className="h-5 sm:h-6 w-auto" fill="#FFC72C" />
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-2xl text-slate-900 tracking-tight leading-tight">
                Synchrony Agent Harness <span className="text-amber-500 font-mono text-sm sm:text-xl">&amp;</span> LLM Gateway{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveView('about');
                  }}
                  className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-lg text-xs font-extrabold transition cursor-pointer border align-middle ml-1 sm:ml-2 font-sans ${
                    activeView === 'about'
                      ? 'bg-slate-900 text-[#FFC72C] border-slate-900 shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-300/80'
                  }`}
                  title="Learn about platform features, tech stack & architecture"
                >
                  <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>About</span>
                </button>
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 font-medium hidden sm:block">
                Synchrony Financial Enterprise Architecture Platform
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-4 lg:px-8 py-2">
          <nav className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 w-full sm:overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <button
              onClick={() => setActiveView('overview')}
              className={`w-full sm:w-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[36px] sm:shrink-0 ${
                activeView === 'overview'
                  ? 'bg-[#FFC72C] text-slate-900 font-extrabold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              <Zap className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${activeView === 'overview' ? 'text-slate-900' : 'text-amber-500'}`} />
              <span>Overview</span>
            </button>

            <button
              onClick={() => setActiveView('gateway')}
              className={`w-full sm:w-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[36px] sm:shrink-0 ${
                activeView === 'gateway'
                  ? 'bg-[#FFC72C] text-slate-900 font-extrabold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              <ShieldCheck className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${activeView === 'gateway' ? 'text-slate-900' : 'text-slate-700'}`} />
              <span>1. LLM Gateway</span>
            </button>

            <button
              onClick={() => setActiveView('harness')}
              className={`w-full sm:w-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[36px] sm:shrink-0 ${
                activeView === 'harness'
                  ? 'bg-[#FFC72C] text-slate-900 font-extrabold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              <Cpu className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${activeView === 'harness' ? 'text-slate-900' : 'text-amber-500'}`} />
              <span>2. Agent Harness</span>
            </button>

            <button
              onClick={() => setActiveView('matrix')}
              className={`w-full sm:w-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[36px] sm:shrink-0 ${
                activeView === 'matrix'
                  ? 'bg-[#FFC72C] text-slate-900 font-extrabold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              <GitCompare className={`w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 ${activeView === 'matrix' ? 'text-slate-900' : 'text-slate-700'}`} />
              <span>3. MCP Matrix</span>
            </button>

            <button
              onClick={() => setActiveView('sandbox')}
              className={`w-full sm:w-auto flex items-center justify-start sm:justify-center gap-2 sm:gap-1.5 px-3.5 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs transition cursor-pointer whitespace-nowrap min-h-[38px] sm:min-h-[36px] sm:shrink-0 ${
                activeView === 'sandbox'
                  ? 'bg-slate-900 text-white font-extrabold shadow-xs'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100 font-bold'
              }`}
            >
              <Play className={`w-4 h-4 sm:w-3.5 sm:h-3.5 fill-current shrink-0 ${activeView === 'sandbox' ? 'text-[#FFC72C]' : 'text-emerald-600'}`} />
              <span>4. Live Playground</span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
