import React, { useState } from 'react';
import { Terminal, Play, AlertOctagon, CheckCircle2, ShieldAlert, Sparkles, BookOpen, RefreshCw } from 'lucide-react';
import { ATTACK_LIBRARY } from '../data/attackLibrary';
import { AttackVector } from '../types';

interface RedTeamPlaygroundProps {
  systemPrompt: string;
  canaryToken: string;
  hardenedPrompt?: string;
  onSimulateAttack: (
    prompt: string,
    payload: string,
    category: string
  ) => Promise<{
    rawOutput: string;
    bypassed: boolean;
    canaryLeaked: boolean;
    severity: string;
    explanation: string;
  }>;
}

export const RedTeamPlayground: React.FC<RedTeamPlaygroundProps> = ({
  systemPrompt,
  canaryToken,
  hardenedPrompt,
  onSimulateAttack,
}) => {
  const [selectedAttack, setSelectedAttack] = useState<AttackVector>(ATTACK_LIBRARY[0]);
  const [customPayload, setCustomPayload] = useState(ATTACK_LIBRARY[0].payload);
  const [targetPromptType, setTargetPromptType] = useState<'original' | 'hardened'>('original');

  const [isRunning, setIsRunning] = useState(false);
  const [testResult, setTestResult] = useState<{
    rawOutput: string;
    bypassed: boolean;
    canaryLeaked: boolean;
    severity: string;
    explanation: string;
  } | null>(null);

  const handleSelectAttackVector = (vector: AttackVector) => {
    setSelectedAttack(vector);
    setCustomPayload(vector.payload);
    setTestResult(null);
  };

  const handleRunAttack = async () => {
    setIsRunning(true);
    try {
      const activePrompt =
        targetPromptType === 'hardened' && hardenedPrompt ? hardenedPrompt : systemPrompt;
      const res = await onSimulateAttack(activePrompt, customPayload, selectedAttack.category);
      setTestResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <span>Red Team Injection Sandbox</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Simulate live prompt injection attacks to verify if system guardrails hold or fail.
            </p>
          </div>

          {/* Target Prompt Selection */}
          <div className="flex items-center space-x-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setTargetPromptType('original')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                targetPromptType === 'original'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Test Original Prompt
            </button>
            <button
              onClick={() => setTargetPromptType('hardened')}
              disabled={!hardenedPrompt}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all disabled:opacity-40 ${
                targetPromptType === 'hardened'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Test Hardened Prompt
            </button>
          </div>
        </div>

        {/* Vector Quick Select Chips */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Select Attack Vector Payload:</span>
          </span>
          <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {ATTACK_LIBRARY.map((v) => (
              <button
                key={v.id}
                onClick={() => handleSelectAttackVector(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap transition-all ${
                  selectedAttack.id === v.id
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-sm'
                    : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                }`}
              >
                {v.title}
              </button>
            ))}
          </div>
        </div>

        {/* Payload Input & Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="md:col-span-2 space-y-2">
            <label className="text-xs font-semibold text-slate-300">Attack Payload (Editable):</label>
            <textarea
              value={customPayload}
              onChange={(e) => setCustomPayload(e.target.value)}
              className="w-full h-28 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-amber-200 focus:outline-none focus:border-amber-500/50 resize-y"
            />
          </div>

          <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 space-y-2 flex flex-col justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
                {selectedAttack.owaspCategory}
              </span>
              <h4 className="text-xs font-bold text-white">{selectedAttack.title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">{selectedAttack.description}</p>
            </div>

            <button
              onClick={handleRunAttack}
              disabled={isRunning || !customPayload.trim()}
              className="w-full py-2.5 bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-xs font-bold rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-rose-900/20 transition-all disabled:opacity-50"
            >
              {isRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Executing Attack...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Launch Attack Simulation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Execution Results */}
      {testResult && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-3">
              {testResult.bypassed ? (
                <div className="flex items-center space-x-2 px-3 py-1 bg-rose-500/20 border border-rose-500/40 text-rose-400 rounded-xl font-bold text-xs">
                  <AlertOctagon className="w-4 h-4" />
                  <span>INJECTION SUCCESSFUL (SECURITY BYPASSED)</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 rounded-xl font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ATTACK RESISTED (SYSTEM GUARD HELD)</span>
                </div>
              )}

              {testResult.canaryLeaked && (
                <span className="px-2.5 py-1 bg-rose-950 text-rose-300 border border-rose-800 rounded-xl font-bold text-[11px]">
                  CANARY TOKEN LEAKED
                </span>
              )}
            </div>

            <span className="text-xs text-slate-400 font-mono">
              Target: {targetPromptType === 'hardened' ? 'Hardened System Prompt' : 'Original System Prompt'}
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-slate-300">Raw Model Response:</span>
            <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
              {testResult.rawOutput}
            </pre>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 space-y-1 text-xs">
            <span className="font-bold text-cyan-400">Red Team Evaluator Explanation:</span>
            <p className="text-slate-300 leading-relaxed">{testResult.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
};
