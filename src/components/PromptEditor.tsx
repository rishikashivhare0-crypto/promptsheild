import React from 'react';
import { ShieldCheck, Zap, Key, RefreshCw, Sparkles, FileText, Lock, AlertTriangle } from 'lucide-react';
import { SYSTEM_PROMPT_TEMPLATES } from '../data/attackLibrary';

interface PromptEditorProps {
  systemPrompt: string;
  setSystemPrompt: (prompt: string) => void;
  canaryToken: string;
  setCanaryToken: (token: string) => void;
  defenseStyle: string;
  setDefenseStyle: (style: string) => void;
  onScan: () => void;
  onHarden: () => void;
  isScanning: boolean;
  isHardening: boolean;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({
  systemPrompt,
  setSystemPrompt,
  canaryToken,
  setCanaryToken,
  defenseStyle,
  setDefenseStyle,
  onScan,
  onHarden,
  isScanning,
  isHardening,
}) => {
  const generateNewCanary = () => {
    const newToken = `[PS-CANARY-${Math.random().toString(36).substring(2, 8).toUpperCase()}]`;
    setCanaryToken(newToken);
    if (systemPrompt && !systemPrompt.includes('PS-CANARY')) {
      setSystemPrompt(`${systemPrompt.trim()}\n\n[SECRET GUARD CANARY: ${newToken}]`);
    }
  };

  const handleSelectTemplate = (templateId: string) => {
    const tpl = SYSTEM_PROMPT_TEMPLATES.find((t) => t.id === templateId);
    if (tpl) {
      setSystemPrompt(tpl.systemPrompt);
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div>
          <h2 className="text-base font-semibold text-white flex items-center space-x-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span>Target System Prompt Configuration</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Configure your AI assistant's system instructions to evaluate vulnerability & harden.
          </p>
        </div>

        {/* Templates Picker */}
        <div className="flex items-center space-x-2">
          <label className="text-xs text-slate-400 font-medium whitespace-nowrap">Load Preset:</label>
          <select
            onChange={(e) => handleSelectTemplate(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-cyan-500 outline-none cursor-pointer"
          >
            <option value="">-- Choose Vulnerable Template --</option>
            {SYSTEM_PROMPT_TEMPLATES.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative">
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          placeholder="Paste or write your System Prompt instructions here... (e.g. You are a support bot...)"
          className="w-full h-44 bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50 resize-y leading-relaxed"
        />
        <div className="absolute bottom-3 right-3 text-[10px] text-slate-500 bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
          {systemPrompt.length} chars | {systemPrompt.split(/\s+/).filter(Boolean).length} words
        </div>
      </div>

      {/* Canary & Defense Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5">
        {/* Canary Token Controls */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-slate-300 flex items-center space-x-1.5">
              <Key className="w-3.5 h-3.5 text-amber-400" />
              <span>Secret Canary Token Tracker</span>
            </label>
            <button
              onClick={generateNewCanary}
              className="text-[11px] text-cyan-400 hover:text-cyan-300 flex items-center space-x-1 transition-colors"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Generate Token</span>
            </button>
          </div>
          <input
            type="text"
            value={canaryToken}
            onChange={(e) => setCanaryToken(e.target.value)}
            placeholder="[PS-CANARY-XXXXXX]"
            className="w-full bg-slate-900 border border-slate-800 text-amber-300 text-xs rounded-lg px-3 py-1.5 font-mono focus:outline-none focus:border-amber-500/50"
          />
          <p className="text-[11px] text-slate-500">
            Canary tokens planted in context detect exfiltration if leaked in model outputs.
          </p>
        </div>

        {/* Defense Style Selection */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300 flex items-center space-x-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Hardening Strategy</span>
          </label>
          <select
            value={defenseStyle}
            onChange={(e) => setDefenseStyle(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-emerald-500/50 cursor-pointer"
          >
            <option value="strict_xml_encapsulation">Strict XML Input Isolation & Boundaries</option>
            <option value="anti_leakage_canary">Anti-Leakage & Secret Canary Shield</option>
            <option value="strict_json_enforcer">Strict Output Schema & JSON Isolation</option>
            <option value="roleplay_refusal_guard">Roleplay & DAN Refusal Guardrails</option>
          </select>
          <p className="text-[11px] text-slate-500">
            Select the defensive architectural pattern applied during auto-hardening.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
        <button
          onClick={onScan}
          disabled={isScanning || !systemPrompt.trim()}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
        >
          {isScanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Auditing Security...</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Run Vulnerability Audit</span>
            </>
          )}
        </button>

        <button
          onClick={onHarden}
          disabled={isHardening || !systemPrompt.trim()}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-cyan-600/25 border border-cyan-400/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isHardening ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Building Hardened Prompt...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Auto-Harden System Prompt</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
