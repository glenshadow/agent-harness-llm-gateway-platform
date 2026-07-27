/**
 * @file LocalSetupGuide.tsx
 * @description Modal dialog guide component providing CLI commands and environment setup instructions
 * for running the application locally.
 */

import React, { useState } from 'react';
import { X, Copy, Check, Laptop } from 'lucide-react';

/**
 * Props for LocalSetupGuide modal component
 */
interface LocalSetupGuideProps {
  /** Controls modal visibility */
  isOpen: boolean;
  /** Callback triggered when user closes modal */
  onClose: () => void;
}

/**
 * Local Setup Guide Modal Component
 */
export const LocalSetupGuide: React.FC<LocalSetupGuideProps> = ({ isOpen, onClose }) => {

  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const code1 = `git clone <your-repo-url>
cd fintech-agent-harness
npm install`;

  const code2 = `npm run dev`;

  const code3 = `GEMINI_API_KEY="your-gemini-key-here"`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-7 relative text-slate-900">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
          <div className="p-3 bg-slate-900 text-[#FFC72C] rounded-xl shadow-xs">
            <Laptop className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-slate-900">Local Run &amp; Presentation Guide</h3>
            <p className="text-xs text-slate-600 font-mono font-medium">Run 100% locally on your machine for live demonstration</p>
          </div>
        </div>

        <div className="space-y-6 mt-6">
          {/* Step 1 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-extrabold text-slate-900">Step 1: Install Dependencies</span>
              <button
                onClick={() => handleCopy(code1, 's1')}
                className="text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer font-bold"
              >
                {copiedId === 's1' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 's1' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto shadow-inner">
              <code className="block w-full max-w-full break-all whitespace-pre-wrap">{code1}</code>
            </pre>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-extrabold text-slate-900">Step 2: Launch Dev Server</span>
              <button
                onClick={() => handleCopy(code2, 's2')}
                className="text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer font-bold"
              >
                {copiedId === 's2' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 's2' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto shadow-inner">
              <code className="block w-full max-w-full break-all whitespace-pre-wrap">{code2}</code>
            </pre>
            <p className="text-xs text-slate-600 font-medium">
              App will automatically boot on <code className="text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold">http://localhost:3000</code>.
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-extrabold text-slate-900">Step 3: Optional Gemini API Key (.env)</span>
              <button
                onClick={() => handleCopy(code3, 's3')}
                className="text-slate-600 hover:text-slate-900 flex items-center gap-1 cursor-pointer font-bold"
              >
                {copiedId === 's3' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 's3' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400 whitespace-pre-wrap break-all break-words max-w-full overflow-x-auto shadow-inner">
              <code className="block w-full max-w-full break-all whitespace-pre-wrap">{code3}</code>
            </pre>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Note: If no API key is provided, the app seamlessly runs in <strong>Deterministic Harness Simulation Mode</strong>, which works 100% offline with zero API calls or cost!
            </p>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#FFC72C] hover:bg-amber-400 text-slate-900 text-xs font-extrabold rounded-xl transition cursor-pointer shadow-xs"
          >
            Got It, Thanks!
          </button>
        </div>
      </div>
    </div>
  );
};
