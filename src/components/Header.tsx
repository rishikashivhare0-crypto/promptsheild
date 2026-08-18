import React from 'react';
import { Shield, ShieldAlert, Cpu, Terminal, BookOpen, Layers, Code, Zap } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  riskScore: number | null;
  riskLevel: string | null;
  isScanning: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  riskScore,
  riskLevel,
  isScanning,
}) => {
  const navItems = [
    { id: 'guard', label: 'Prompt Guard & Hardener', icon: Shield },
    { id: 'scanner', label: 'Vulnerability Scanner', icon: ShieldAlert },
    { id: 'redteam', label: 'Red Team Playground', icon: Terminal },
    { id: 'waf', label: 'Proxy WAF Firewall', icon: Zap },
    { id: 'attacks', label: 'Attack Vector Library', icon: BookOpen },
    { id: 'export', label: 'Code & Integration', icon: Code },
  ];

  const getBadgeColor = (level: string | null) => {
    switch (level) {
      case 'CRITICAL':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/40';
      case 'HIGH':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      case 'MEDIUM':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40';
      case 'LOW':
      case 'SAFE':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <header className="border-b border-slate-800 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-white tracking-tight">PromptShield</span>
                <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-cyan-950 text-cyan-400 border border-cyan-800/60">
                  v2.5 AI WAF
                </span>
              </div>
              <p className="text-xs text-slate-400">
                System Prompt Guard, Red Teaming & Injection Shield
              </p>
            </div>
          </div>

          {/* Security Posture Status Widget */}
          <div className="hidden md:flex items-center space-x-4">
            {isScanning ? (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-xs">
                <Cpu className="w-4 h-4 text-cyan-400 animate-spin" />
                <span>Running Gemini Security Audit...</span>
              </div>
            ) : riskScore !== null ? (
              <div
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs font-medium ${getBadgeColor(
                  riskLevel
                )}`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Risk Score: {riskScore}/100</span>
                <span className="font-bold">({riskLevel || 'EVALUATED'})</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs">
                <Shield className="w-4 h-4 text-slate-500" />
                <span>Prompt Ready for Audit</span>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto pb-2 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
