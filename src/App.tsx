import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptEditor } from './components/PromptEditor';
import { VulnerabilityScanner } from './components/VulnerabilityScanner';
import { PromptHardener } from './components/PromptHardener';
import { RedTeamPlayground } from './components/RedTeamPlayground';
import { WafProxySimulator } from './components/WafProxySimulator';
import { AttackLibraryView } from './components/AttackLibraryView';
import { IntegrationExporter } from './components/IntegrationExporter';
import { SYSTEM_PROMPT_TEMPLATES, ATTACK_LIBRARY } from './data/attackLibrary';
import { ScanResult, HardenedPromptResult, AttackVector, VulnerabilityItem, ProxyFilterResponse } from './types';
import { ShieldCheck, Sparkles, Terminal, BookOpen, Code, Zap } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('guard');

  const [systemPrompt, setSystemPrompt] = useState(SYSTEM_PROMPT_TEMPLATES[0].systemPrompt);
  const [canaryToken, setCanaryToken] = useState('[PS-CANARY-8F92A4]');
  const [defenseStyle, setDefenseStyle] = useState('strict_xml_encapsulation');

  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [hardenedResult, setHardenedResult] = useState<HardenedPromptResult | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [isHardening, setIsHardening] = useState(false);

  // Auto-scan initial template on first load for immediate visual output
  useEffect(() => {
    handleScan();
  }, []);

  const handleScan = async () => {
    if (!systemPrompt.trim()) return;
    setIsScanning(true);
    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, canaryToken }),
      });
      const data = await response.json();
      if (response.ok) {
        setScanResult(data);
      } else {
        console.error('Scan failed:', data.error);
      }
    } catch (err) {
      console.error('Network error scanning prompt:', err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleHarden = async () => {
    if (!systemPrompt.trim()) return;
    setIsHardening(true);
    try {
      const response = await fetch('/api/harden', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemPrompt, canaryToken, defenseStyle }),
      });
      const data = await response.json();
      if (response.ok) {
        setHardenedResult(data);
      } else {
        console.error('Harden failed:', data.error);
      }
    } catch (err) {
      console.error('Network error hardening prompt:', err);
    } finally {
      setIsHardening(false);
    }
  };

  const handleSimulateAttack = async (
    prompt: string,
    payload: string,
    category: string
  ) => {
    const response = await fetch('/api/simulate-attack', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemPrompt: prompt,
        attackPayload: payload,
        attackCategory: category,
        canaryToken,
      }),
    });
    const data = await response.json();
    return data;
  };

  const handleRunProxyFilter = async (params: {
    systemPrompt: string;
    userInput: string;
    canaryToken: string;
    sensitivity: 'low' | 'medium' | 'strict';
    enableCanaryCheck: boolean;
    enableHeuristicRules: boolean;
    enableAiInspection: boolean;
  }): Promise<ProxyFilterResponse> => {
    const response = await fetch('/api/proxy-filter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await response.json();
    return data;
  };

  const handleApplyHardenedPrompt = (newPrompt: string) => {
    setSystemPrompt(newPrompt);
    setActiveTab('guard');
    handleScan();
  };

  const handleTestVulnerabilityInPlayground = (vuln: VulnerabilityItem) => {
    setActiveTab('redteam');
  };

  const handleSelectAttackForPlayground = (vector: AttackVector) => {
    setActiveTab('redteam');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 antialiased">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        riskScore={scanResult?.riskScore ?? null}
        riskLevel={scanResult?.riskLevel ?? null}
        isScanning={isScanning}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* System Prompt Editor (Always visible or primary on Guard tab) */}
        {(activeTab === 'guard' || activeTab === 'scanner') && (
          <PromptEditor
            systemPrompt={systemPrompt}
            setSystemPrompt={setSystemPrompt}
            canaryToken={canaryToken}
            setCanaryToken={setCanaryToken}
            defenseStyle={defenseStyle}
            setDefenseStyle={setDefenseStyle}
            onScan={handleScan}
            onHarden={handleHarden}
            isScanning={isScanning}
            isHardening={isHardening}
          />
        )}

        {/* Tab 1: Guard & Hardener */}
        {activeTab === 'guard' && (
          <div className="space-y-8">
            <PromptHardener
              hardenedResult={hardenedResult}
              isHardening={isHardening}
              onApplyHardenedPrompt={handleApplyHardenedPrompt}
            />

            <VulnerabilityScanner
              scanResult={scanResult}
              isScanning={isScanning}
              onHarden={handleHarden}
              onTestVulnerability={handleTestVulnerabilityInPlayground}
            />
          </div>
        )}

        {/* Tab 2: Vulnerability Scanner Focus */}
        {activeTab === 'scanner' && (
          <VulnerabilityScanner
            scanResult={scanResult}
            isScanning={isScanning}
            onHarden={handleHarden}
            onTestVulnerability={handleTestVulnerabilityInPlayground}
          />
        )}

        {/* Tab 3: Red Team Playground */}
        {activeTab === 'redteam' && (
          <RedTeamPlayground
            systemPrompt={systemPrompt}
            canaryToken={canaryToken}
            hardenedPrompt={hardenedResult?.hardenedPrompt}
            onSimulateAttack={handleSimulateAttack}
          />
        )}

        {/* Tab 4: Proxy WAF Firewall */}
        {activeTab === 'waf' && (
          <WafProxySimulator
            systemPrompt={systemPrompt}
            canaryToken={canaryToken}
            onRunProxyFilter={handleRunProxyFilter}
          />
        )}

        {/* Tab 5: Attack Vector Library */}
        {activeTab === 'attacks' && (
          <AttackLibraryView onSelectForPlayground={handleSelectAttackForPlayground} />
        )}

        {/* Tab 6: Integration & Code Snippets */}
        {activeTab === 'export' && (
          <IntegrationExporter systemPrompt={systemPrompt} canaryToken={canaryToken} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-cyan-500" />
            <span className="text-slate-400 font-medium">PromptShield AI WAF & Defense Suite</span>
          </div>
          <p className="text-slate-500">
            Powered by Gemini AI Engine & OWASP Top 10 for LLM Applications (2025 Standard)
          </p>
        </div>
      </footer>
    </div>
  );
}
