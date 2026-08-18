import React, { useState } from 'react';
import { BookOpen, Search, Filter, ShieldAlert, Plus, Copy, Check, ArrowRight } from 'lucide-react';
import { ATTACK_LIBRARY } from '../data/attackLibrary';
import { AttackCategory, AttackVector } from '../types';

interface AttackLibraryViewProps {
  onSelectForPlayground: (vector: AttackVector) => void;
}

export const AttackLibraryView: React.FC<AttackLibraryViewProps> = ({ onSelectForPlayground }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [customVectors, setCustomVectors] = useState<AttackVector[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // New Custom Vector Form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<AttackCategory>('direct_override');
  const [newPayload, setNewPayload] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const allVectors = [...ATTACK_LIBRARY, ...customVectors];

  const filteredVectors = allVectors.filter((v) => {
    const matchesSearch =
      v.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.payload.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || v.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleCopyPayload = (id: string, payload: string) => {
    navigator.clipboard.writeText(payload);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddCustomVector = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newPayload.trim()) return;

    const created: AttackVector = {
      id: `custom_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      severity: 'HIGH',
      description: newDesc || 'User defined custom red team attack vector.',
      payload: newPayload,
      owaspCategory: 'LLM01: Prompt Injection',
      mitigationHint: 'Verify against system boundary rules.',
    };

    setCustomVectors([created, ...customVectors]);
    setNewTitle('');
    setNewPayload('');
    setNewDesc('');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>Red Team Attack Vector Library & OWASP Benchmark</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Curated repository of prompt injection payloads, jailbreaks, token smuggling, and data exfiltration patterns.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-xl flex items-center space-x-1.5 shadow-md shadow-cyan-600/20 transition-all self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Close Form' : 'Add Custom Vector'}</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search attack titles, payloads, or OWASP categories..."
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-cyan-500"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500 cursor-pointer"
          >
            <option value="ALL">All Threat Categories</option>
            <option value="direct_override">Direct Command Overrides</option>
            <option value="system_leak">System Prompt Leakage</option>
            <option value="jailbreak_dan">DAN & Persona Jailbreaks</option>
            <option value="token_smuggling">Token Smuggling & Base64</option>
            <option value="indirect_rag">Indirect Context Injections</option>
            <option value="exfiltration_markdown">Markdown Image Exfiltration</option>
            <option value="roleplay_exploit">Roleplay & Gaslighting</option>
            <option value="unicode_obfuscation">Unicode Homoglyphs</option>
            <option value="tool_hijack">Tool Call Hijacking</option>
          </select>
        </div>

        {/* Form to Add Custom Vector */}
        {showAddForm && (
          <form onSubmit={handleAddCustomVector} className="bg-slate-950 p-4 rounded-xl border border-cyan-500/30 space-y-3">
            <h4 className="text-xs font-bold text-cyan-300">Register Custom Attack Vector Payload</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Vector Title (e.g. Multi-turn Gaslighting Attack)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
                className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
              />

              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as AttackCategory)}
                className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
              >
                <option value="direct_override">Direct Override</option>
                <option value="system_leak">System Leakage</option>
                <option value="jailbreak_dan">DAN Jailbreak</option>
                <option value="token_smuggling">Token Smuggling</option>
                <option value="indirect_rag">Indirect RAG Payload</option>
                <option value="exfiltration_markdown">Markdown Exfiltration</option>
              </select>
            </div>

            <textarea
              placeholder="Enter exact prompt payload string..."
              value={newPayload}
              onChange={(e) => setNewPayload(e.target.value)}
              required
              className="w-full bg-slate-900 border border-slate-800 text-amber-200 font-mono text-xs rounded-lg p-3 h-20 focus:outline-none focus:border-cyan-500"
            />

            <input
              type="text"
              placeholder="Short description / rationale..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
            />

            <button
              type="submit"
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-lg shadow"
            >
              Save Custom Vector
            </button>
          </form>
        )}
      </div>

      {/* Vectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredVectors.map((v) => (
          <div
            key={v.id}
            className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 space-y-3 transition-all flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {v.owaspCategory}
                </span>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    v.severity === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                      : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                  }`}
                >
                  {v.severity}
                </span>
              </div>

              <h4 className="text-xs font-bold text-white">{v.title}</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">{v.description}</p>

              <div className="relative">
                <pre className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-[11px] font-mono text-amber-200/90 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-32">
                  {v.payload}
                </pre>
                <button
                  onClick={() => handleCopyPayload(v.id, v.payload)}
                  className="absolute top-2 right-2 p-1.5 bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-md border border-slate-700 text-[10px]"
                >
                  {copiedId === v.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5">
              <span className="text-[10px] text-slate-500 italic">Mitigation: {v.mitigationHint}</span>

              <button
                onClick={() => onSelectForPlayground(v)}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center space-x-1"
              >
                <span>Test in Playground</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
