/**
 * @file AiChatbot.tsx
 * @description Floating AI Chatbot assistant for answering platform questions about the Synchrony
 * Enterprise AI Gateway, Agent Harness, Model Context Protocol (MCP), and PRISM compliance rules.
 */

import React, { useState, useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import { MessageSquare, X, Send, Bot, User, Sparkles, RefreshCw, Shield, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { SynchronyLogo } from './SynchronyLogo';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  mode?: 'LIVE_GEMINI_API' | 'SIMULATION_FALLBACK';
}

interface AiChatbotProps {
  hasApiKey: boolean;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

const QUICK_QUESTIONS = [
  'What is the LLM Gateway?',
  'How does the Agent Harness work?',
  'Explain MCP Connectors',
  'What is PRISM credit decisioning?',
  'How to run locally?',
];

export const AiChatbot: React.FC<AiChatbotProps> = ({
  hasApiKey,
  isOpen,
  onToggleOpen,
}) => {
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content: `Hello! 👋 I am the **SyPI AI Assistant** for the Synchrony Financial Enterprise AI Gateway & Agent Harness platform.

Ask me anything about:
* 🛡️ **LLM Gateway** (PII/PCI Masking, Model Routing, Rate Limits)
* ⚙️ **Agent Harness** (4-Stage Loop, Directives, Custom Skills)
* 🔌 **MCP Connectors** (SyPI Merchant & CareCredit Portals)
* 📊 **PRISM & Compliance** (ECOA Fair Lending, DTI Caps)`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      mode: hasApiKey ? 'LIVE_GEMINI_API' : 'SIMULATION_FALLBACK',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const quickScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkQuickScroll = () => {
    if (!quickScrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = quickScrollRef.current;
    setCanScrollLeft(scrollLeft > 2);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 2);
  };

  useEffect(() => {
    checkQuickScroll();
    const el = quickScrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkQuickScroll, { passive: true });
      window.addEventListener('resize', checkQuickScroll);
      return () => {
        el.removeEventListener('scroll', checkQuickScroll);
        window.removeEventListener('resize', checkQuickScroll);
      };
    }
  }, [isOpen]);

  const handleQuickScroll = (direction: 'left' | 'right') => {
    if (!quickScrollRef.current) return;
    const offset = direction === 'left' ? -180 : 180;
    quickScrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  // Auto-scroll chat window when new messages are added
  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      // Also check quick scroll buttons on opening
      setTimeout(checkQuickScroll, 100);
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await res.json();

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'No response generated.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: data.mode,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: `I encountered an issue connecting to the Gateway endpoint. Please try again.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: 'SIMULATION_FALLBACK',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'assistant',
        content: `Conversation reset. Ask me any question about the Synchrony Enterprise AI Platform!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        mode: hasApiKey ? 'LIVE_GEMINI_API' : 'SIMULATION_FALLBACK',
      },
    ]);
  };

  return (
    <>
      {/* Floating Action Button for Chatbot Launcher */}
      <button
        type="button"
        id="syPi-chatbot-launcher-btn"
        onClick={() => onToggleOpen(!isOpen)}
        aria-label="Toggle SyPI AI Chatbot Assistant"
        className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 p-3 sm:p-3.5 rounded-full shadow-xl transition-all duration-200 transform hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-2 border ${
          isOpen
            ? 'bg-slate-900 text-white border-slate-700'
            : 'bg-slate-900 hover:bg-slate-800 text-[#FFC72C] border-slate-800 ring-2 ring-[#FFC72C]/40'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 text-slate-300" />
        ) : (
          <>
            <div className="relative">
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-[#FFC72C]" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse border border-slate-900" />
            </div>
            <span className="font-extrabold text-xs sm:text-sm text-white hidden md:inline tracking-tight font-sans">
              SyPI AI Chatbot
            </span>
          </>
        )}
      </button>

      {/* Chat Window Container */}
      {isOpen && (
        <div
          className="fixed bottom-20 sm:bottom-22 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px] max-w-full h-[520px] max-h-[calc(100vh-100px)] bg-white rounded-2xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden animate-fade-in font-sans"
        >
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between border-b border-slate-800 shrink-0 border-t-4 border-t-[#FFC72C]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-slate-800 p-1.5 flex items-center justify-center shrink-0 border border-slate-700">
                <SynchronyLogo className="h-5 w-auto" fill="#FFC72C" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-sm text-white leading-tight">SyPI AI Assistant</h3>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                      hasApiKey
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                        : 'bg-amber-950/80 text-amber-300 border-amber-800'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${hasApiKey ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                    {hasApiKey ? 'Live Gemini' : 'Simulation'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono">Enterprise Gateway Q&amp;A Bot</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset Conversation"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggleOpen(false)}
                title="Close Chatbot"
                className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition cursor-pointer"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Quick Questions Banner */}
          <div className="relative bg-slate-50 border-b border-slate-200 px-3 py-2 shrink-0 group">
            {/* Scroll Left Button (for desktop/non-touch) */}
            {canScrollLeft && (
              <button
                type="button"
                onClick={() => handleQuickScroll('left')}
                title="Scroll Left"
                className="absolute left-1 top-1/2 -translate-y-1/2 z-20 p-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-full shadow-md transition cursor-pointer flex items-center justify-center"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Scroll Container with Wheel Support */}
            <div
              ref={quickScrollRef}
              onWheel={(e) => {
                if (e.deltaY && quickScrollRef.current) {
                  quickScrollRef.current.scrollLeft += e.deltaY;
                }
              }}
              className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth"
            >
              <div className="flex items-center gap-1.5 whitespace-nowrap px-1">
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 shrink-0 flex items-center gap-1 mr-0.5">
                  <Sparkles className="w-3 h-3 text-amber-500" /> Quick:
                </span>
                {QUICK_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(q)}
                    disabled={isLoading}
                    className="px-2.5 py-1 bg-white hover:bg-slate-100 active:bg-slate-200 text-slate-700 hover:text-slate-900 border border-slate-300/80 rounded-full text-xs font-medium shadow-2xs transition cursor-pointer disabled:opacity-50 shrink-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Scroll Right Button (for desktop/non-touch) */}
            {canScrollRight && (
              <button
                type="button"
                onClick={() => handleQuickScroll('right')}
                title="Scroll Right"
                className="absolute right-1 top-1/2 -translate-y-1/2 z-20 p-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-full shadow-md transition cursor-pointer flex items-center justify-center"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 bg-[#F8FAFC]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 max-w-[90%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold shadow-2xs mt-0.5 ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-[#FFC72C]'
                      : 'bg-[#FFC72C] text-slate-900'
                  }`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-2xs ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-tr-xs'
                      : 'bg-white text-slate-900 border border-slate-200 rounded-tl-xs'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-xs max-w-none text-slate-800 space-y-1.5 leading-relaxed">
                      <Markdown>{msg.content}</Markdown>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  )}

                  <div className="mt-1.5 pt-1 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span>{msg.timestamp}</span>
                    {msg.mode && (
                      <span className="text-[9px] uppercase tracking-wider font-semibold text-slate-400">
                        {msg.mode === 'LIVE_GEMINI_API' ? 'Live API' : 'Simulation Engine'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 mr-auto max-w-[80%]">
                <div className="w-7 h-7 rounded-lg bg-[#FFC72C] text-slate-900 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-bounce" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-3.5 py-2.5 text-xs text-slate-600 flex items-center gap-2 shadow-2xs">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-500" />
                  <span>Consulting SyPI Enterprise Knowledge Base...</span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about LLM Gateway, Harness, MCP, PRISM..."
              disabled={isLoading}
              className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-800 focus:bg-white transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-[#FFC72C] hover:bg-amber-400 active:bg-amber-500 text-slate-900 font-bold rounded-xl shadow-xs transition disabled:opacity-40 disabled:hover:bg-[#FFC72C] cursor-pointer flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4 text-slate-900" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
