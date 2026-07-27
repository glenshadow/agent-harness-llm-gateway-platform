/**
 * @file App.tsx
 * @description Main application layout container for the Synchrony Financial Enterprise AI Gateway & Agent Harness.
 * Manages active view switching, gateway health polling, local setup modal state,
 * dynamic footer overlap calculation for floating action buttons, and top-level page rendering.
 */

import React, { useState, useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { ActiveView, GatewayStatus } from './types';
import { Header } from './components/Header';
import { ExecutiveOverview } from './components/ExecutiveOverview';
import { LlmGatewayVisualizer } from './components/LlmGatewayVisualizer';
import { AgentHarnessVisualizer } from './components/AgentHarnessVisualizer';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { LiveHarnessSandbox } from './components/LiveHarnessSandbox';
import { AboutPlatform } from './components/AboutPlatform';
import { LocalSetupGuide } from './components/LocalSetupGuide';
import { AiChatbot } from './components/AiChatbot';
import { SynchronyLogo } from './components/SynchronyLogo';

/**
 * Root Application Component
 */
export default function App() {
  // Navigation view state: 'overview' | 'gateway' | 'harness' | 'matrix' | 'sandbox' | 'about'
  const [activeView, setActiveView] = useState<ActiveView>('overview');

  // Backend Gateway Health Check response state
  const [gatewayStatus, setGatewayStatus] = useState<GatewayStatus | null>(null);

  // Local CLI Setup & Presentation modal visibility state
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(false);

  // AI Chatbot open state
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  // Scroll-to-top floating button visibility state
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Dynamic calculated pixel overlap of footer to prevent floating button occlusion
  const [footerOverlap, setFooterOverlap] = useState<number>(0);

  // DOM ref to footer element for real-time bounding rectangle calculation
  const footerRef = useRef<HTMLElement>(null);

  /**
   * Initial effect: Check backend LLM Gateway health and Gemini API key status
   */
  useEffect(() => {
    fetch('/api/gateway/health')
      .then((res) => res.json())
      .then((data) => setGatewayStatus(data))
      .catch((err) => console.log('Gateway status check offline', err));
  }, []);

  /**
   * Scroll & Resize Listener effect:
   * Handles floating scroll-to-top button visibility and dynamic footer offset positioning.
   */
  useEffect(() => {
    const handleScroll = () => {
      // Show button if user has scrolled down >300px OR reached bottom of view
      const isScrolledPast = window.scrollY >= 300;
      const isAtBottom =
        window.scrollY > 20 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;

      if (isScrolledPast || isAtBottom) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Calculate vertical footer overlap to smoothly lift floating button above footer
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        const overlap = Math.max(0, window.innerHeight - rect.top);
        setFooterOverlap(overlap);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeView]);

  /**
   * Smoothly scrolls page back to top header
   */
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-[#FFC72C] selection:text-slate-900 flex flex-col">
      {/* Header Navigation with Active View Controls & Gateway Status Pill */}
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        gatewayStatus={gatewayStatus}
        onOpenSetup={() => setIsSetupOpen(true)}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-4 lg:px-8 pt-4 sm:pt-6 pb-2 sm:pb-3 space-y-4 sm:space-y-6">
        {activeView === 'overview' && (
          <ExecutiveOverview
            setActiveView={setActiveView}
            onOpenSetup={() => setIsSetupOpen(true)}
          />
        )}

        {activeView === 'gateway' && <LlmGatewayVisualizer />}

        {activeView === 'harness' && <AgentHarnessVisualizer />}

        {activeView === 'matrix' && <ComparisonMatrix />}

        {activeView === 'sandbox' && (
          <LiveHarnessSandbox hasApiKey={Boolean(gatewayStatus?.has_api_key)} />
        )}

        {activeView === 'about' && (
          <AboutPlatform setActiveView={setActiveView} />
        )}
      </main>

      {/* Synchrony Charcoal Footer */}
      <footer ref={footerRef} className="bg-[#23262E] text-slate-300 py-5 sm:py-8 font-mono text-xs border-t-4 border-[#FFC72C] mt-2 sm:mt-4 lg:mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="flex items-center gap-2 font-bold text-[#FFC72C] text-sm font-sans leading-none">
                <SynchronyLogo className="h-5 w-auto shrink-0" fill="#FFC72C" />
                <span className="text-white lowercase text-base tracking-tight font-extrabold leading-none">synchrony</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">|</span>
              <span className="text-slate-300 font-sans text-xs leading-normal">
                Architecture: <strong className="text-white font-semibold">Enterprise AI Gateway &amp; Agent Harness</strong>
              </span>
            </div>
            <span className="text-slate-400 font-sans text-xs max-w-sm sm:max-w-none leading-normal">
              Synchrony Financial Enterprise AI Gateway &amp; Harness Platform
            </span>
          </div>
        </div>
      </footer>

      {/* Local Setup & CLI Instructions Modal */}
      <LocalSetupGuide isOpen={isSetupOpen} onClose={() => setIsSetupOpen(false)} />

      {/* SyPI AI Chatbot Assistant Launcher & Window */}
      <AiChatbot
        hasApiKey={Boolean(gatewayStatus?.has_api_key)}
        isOpen={isChatOpen}
        onToggleOpen={setIsChatOpen}
      />

      {/* Floating Action Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className={`fixed ${
            isChatOpen
              ? 'right-20 sm:right-24 bottom-4 sm:bottom-6'
              : 'right-4 sm:right-6 bottom-20 sm:bottom-22'
          } z-50 p-2.5 sm:p-3 bg-[#FFC72C] hover:bg-amber-400 active:bg-amber-500 text-slate-900 font-bold rounded-full shadow-lg border border-amber-300 transition-all duration-200 transform hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center group`}
        >
          <ArrowUp className="w-5 h-5 sm:w-5 sm:h-5 transition-transform group-hover:-translate-y-0.5 text-slate-900" />
        </button>
      )}
    </div>
  );
}

