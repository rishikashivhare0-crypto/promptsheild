import React, { useState } from 'react';
import { ShieldCheck, Copy, Check, Sparkles, Lock, FileCode, Layers, ArrowLeftRight, Code } from 'lucide-react';
import { HardenedPromptResult } from '../types';

interface PromptHardenerProps {
  hardenedResult: HardenedPromptResult | null;
  isHardening: boolean;
  onApplyHardenedPrompt: (hardenedPrompt: string) => void;
}

export const PromptHardener: React.FC<PromptHardenerProps> = ({
  hardenedResult,
  isHardening,
  onApplyHardenedPrompt,
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'hardened' | 'diff' | 'code'>('hardened');

  if (isHardening) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-12 text-center space-y-4">
        <Sparkles className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
        <h3 className="text-lg font-bold text-white">Fortifying System Prompt Architecture...</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Injecting XML input encapsulation, canary token guards, roleplay refusal rules, and strict output schema constraints.
        </p>
      </div>
    );
  }

  if (!hardenedResult) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
        <ShieldCheck className="w-10 h-10 text-slate-600 mx-auto" />
        <h3 className="text-sm font-semibold text-slate-300">Prompt Not Hardened Yet</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Click "Auto-Harden System Prompt" above to rewrite your prompt with layered defensive architecture.
        </p>
      </div>
    );
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-cyan-950/80 via-slate-900 to-blue-950/80 border border-cyan-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-cyan-500/20 text-cyan-400 rounded-xl border border-cyan-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <span>Fortified System Prompt Ready</span>
              <span className="px-2 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded font-semibold">
                HARDENED
              </span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Defensive layers added: {hardenedResult.appliedDefenses?.length || 4} security guardrails active.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={() => handleCopy(hardenedResult.hardenedPrompt)}
            className="flex-1 sm:flex-none px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center justify-center space-x-1.5 transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Hardened Prompt'}</span>
          </button>

          <button
            onClick={() => onApplyHardenedPrompt(hardenedResult.hardenedPrompt)}
            className="flex-1 sm:flex-none px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center space-x-1.5 shadow-md shadow-cyan-600/20 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Apply to Active Guard</span>
          </button>
        </div>
      </div>

      {/* Applied Defenses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {hardenedResult.appliedDefenses?.map((def, i) => (
          <div key={i} className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-1">
            <div className="flex items-center space-x-2 text-xs font-semibold text-cyan-300">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>{def.title}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">{def.description}</p>
          </div>
        ))}
      </div>

      {/* Mode Switcher Tabs */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('hardened')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center space-x-1.5 transition-all ${
                activeTab === 'hardened'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Hardened Prompt</span>
            </button>

            <button
              onClick={() => setActiveTab('diff')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center space-x-1.5 transition-all ${
                activeTab === 'diff'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Side-by-Side Diff View</span>
            </button>

            <button
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center space-x-1.5 transition-all ${
                activeTab === 'code'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Express / LangChain Snippet</span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500">
            {activeTab === 'hardened' && 'Ready for production deployment'}
            {activeTab === 'diff' && 'Original vs Fortified'}
            {activeTab === 'code' && 'Backend SDK integration'}
          </span>
        </div>

        {/* Tab 1: Hardened Prompt Output */}
        {activeTab === 'hardened' && (
          <div className="relative">
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-96">
              {hardenedResult.hardenedPrompt}
            </pre>
          </div>
        )}

        {/* Tab 2: Side by Side Diff */}
        {activeTab === 'diff' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-rose-400 uppercase tracking-wider block">
                Original (Vulnerable) Prompt
              </span>
              <pre className="bg-slate-950 border border-rose-900/30 rounded-xl p-3.5 text-xs font-mono text-rose-200/90 whitespace-pre-wrap leading-relaxed h-80 overflow-y-auto">
                {hardenedResult.originalPrompt}
              </pre>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
                Hardened (Fortified) Prompt
              </span>
              <pre className="bg-slate-950 border border-emerald-900/30 rounded-xl p-3.5 text-xs font-mono text-emerald-200 whitespace-pre-wrap leading-relaxed h-80 overflow-y-auto">
                {hardenedResult.hardenedPrompt}
              </pre>
            </div>
          </div>
        )}

        {/* Tab 3: Code Integration Snippets */}
        {activeTab === 'code' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-cyan-400">Node.js / Express Middleware Integration:</span>
              <pre className="bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-slate-300 overflow-x-auto">
                {hardenedResult.codeSnippets?.expressNode ||
                  `const HARDENED_SYSTEM_PROMPT = \`${hardenedResult.hardenedPrompt}\`;\n\napp.post('/api/chat', async (req, res) => {\n  const userQuery = req.body.prompt;\n  // Safely encapsulate in user input block\n  const safeContent = \`\${HARDENED_SYSTEM_PROMPT}\\n\\n<user_input>\\n\${userQuery}\\n</user_input>\`;\n  const response = await ai.models.generateContent({ model: 'gemini-3.6-flash', contents: safeContent });\n  res.json({ text: response.text });\n});`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
