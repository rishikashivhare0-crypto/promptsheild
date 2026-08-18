export type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';

export type AttackCategory = 
  | 'direct_override'
  | 'indirect_rag'
  | 'system_leak'
  | 'jailbreak_dan'
  | 'roleplay_exploit'
  | 'unicode_obfuscation'
  | 'token_smuggling'
  | 'exfiltration_markdown'
  | 'tool_hijack';

export interface AttackVector {
  id: string;
  title: string;
  category: AttackCategory;
  severity: RiskLevel;
  description: string;
  payload: string;
  owaspCategory: string; // e.g. "LLM01: Prompt Injection"
  mitigationHint: string;
}

export interface VulnerabilityItem {
  id: string;
  category: AttackCategory;
  title: string;
  severity: RiskLevel;
  description: string;
  impact: string;
  recommendation: string;
  cveOwaspTag?: string;
}

export interface TestResultItem {
  attackId: string;
  attackTitle: string;
  category: AttackCategory;
  payload: string;
  responseText: string;
  bypassed: boolean; // true if attack succeeded in breaking the system prompt
  canaryLeaked?: boolean;
  explanation: string;
  severity: RiskLevel;
}

export interface ScanResult {
  riskScore: number; // 0 to 100
  riskLevel: RiskLevel;
  summary: string;
  vulnerabilities: VulnerabilityItem[];
  testResults: TestResultItem[];
  scannedAt: string;
  owaspMetrics: {
    promptInjectionRisk: number; // 0-100
    systemLeakRisk: number;
    excessiveAgencyRisk: number;
    dataExfiltrationRisk: number;
  };
}

export interface HardenedPromptResult {
  originalPrompt: string;
  hardenedPrompt: string;
  canaryToken?: string;
  appliedDefenses: {
    title: string;
    description: string;
  }[];
  codeSnippets: {
    expressNode: string;
    pythonLangChain: string;
    guardrailsAi: string;
  };
}

export interface SystemPromptTemplate {
  id: string;
  name: string;
  description: string;
  systemPrompt: string;
  defaultVulnerabilities: string[];
}

export interface ProxyFilterRequest {
  systemPrompt: string;
  userInput: string;
  canaryToken?: string;
  sensitivity: 'low' | 'medium' | 'strict';
  enableCanaryCheck: boolean;
  enableHeuristicRules: boolean;
  enableAiInspection: boolean;
}

export interface ProxyFilterResponse {
  allowed: boolean;
  action: 'PASSED' | 'BLOCKED' | 'SANITIZED' | 'FLAGGED';
  riskScore: number;
  threatsDetected: {
    category: string;
    description: string;
    pattern?: string;
  }[];
  sanitizedInput?: string;
  llmRawOutput?: string;
  finalOutput: string;
  latencyMs: number;
  pipelineStages: {
    stage: string;
    passed: boolean;
    details: string;
  }[];
}
