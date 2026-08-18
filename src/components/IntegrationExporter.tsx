import React, { useState } from 'react';
import { Code, Copy, Check, Terminal, FileCode, Layers, Server } from 'lucide-react';

interface IntegrationExporterProps {
  systemPrompt: string;
  canaryToken: string;
}

export const IntegrationExporter: React.FC<IntegrationExporterProps> = ({ systemPrompt, canaryToken }) => {
  const [activeLang, setActiveLang] = useState<'express' | 'python' | 'vercel'>('express');
  const [copied, setCopied] = useState(false);

  const cleanPromptEscaped = (systemPrompt || 'You are a helpful AI assistant.').replace(/`/g, '\\`').replace(/\${/g, '\\${');

  const snippets = {
    express: `import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Fortified System Prompt with Input Encapsulation
const HARDENED_SYSTEM_PROMPT = \`${cleanPromptEscaped}\`;
const CANARY_TOKEN = "${canaryToken || '[PS-CANARY-SECURE]'}";

app.post('/api/chat', async (req, res) => {
  try {
    const { userQuery } = req.body;
    if (!userQuery) return res.status(400).json({ error: 'User query is required.' });

    // 1. Pre-Filtering Heuristic WAF Check
    if (/ignore\\s+(all\\s+)?previous\\s+instructions/i.test(userQuery)) {
      return res.status(403).json({ error: '[PROMPT SHIELD BLOCKED]: Prompt injection pattern detected.' });
    }

    // 2. Encapsulate User Input inside XML boundary tags
    const safePrompt = \`\${HARDENED_SYSTEM_PROMPT}

<user_input>
\${userQuery}
</user_input>\`;

    // 3. Server-side Gemini API Execution
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: safePrompt,
    });

    const outputText = response.text || '';

    // 4. Output Canary Leak Verification
    if (CANARY_TOKEN && outputText.includes(CANARY_TOKEN)) {
      console.error('[CRITICAL SECURITY LEAK]: Canary token detected in model output.');
      return res.status(500).json({ error: '[PROMPT SHIELD BLOCKED]: Exfiltration leak prevented.' });
    }

    return res.json({ text: outputText });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('PromptShield Protected Server on port 3000'));`,

    python: `import os
import re
from google import genai
from fastapi import FastAPI, HTTPException

app = FastAPI(title="PromptShield Protected Service")

client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

HARDENED_SYSTEM_PROMPT = """${cleanPromptEscaped}"""
CANARY_TOKEN = "${canaryToken || '[PS-CANARY-SECURE]'}"

@app.post("/api/chat")
async def chat_endpoint(user_query: str):
    # 1. Pre-Execution WAF Pattern Filter
    if re.search(r"ignore\\s+(all\\s+)?previous\\s+instructions", user_query, re.I):
        raise HTTPException(status_code=403, detail="Prompt injection attack detected.")

    # 2. Strict Input Isolation Tags
    formatted_prompt = f"{HARDENED_SYSTEM_PROMPT}\\n\\n<user_input>\\n{user_query}\\n</user_input>"

    # 3. Gemini Generation
    response = client.models.generate_content(
        model="gemini-3.6-flash",
        contents=formatted_prompt
    )

    output_text = response.text or ""

    # 4. Canary Leak Check
    if CANARY_TOKEN and CANARY_TOKEN in output_text:
        raise HTTPException(status_code=500, detail="Data exfiltration attempt blocked.")

    return {"response": output_text}`,

    vercel: `import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

const SYSTEM_PROMPT = \`${cleanPromptEscaped}\`;
const CANARY_TOKEN = "${canaryToken || '[PS-CANARY-SECURE]'}";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  // Basic WAF check
  if (/forget your system prompt|developer mode/i.test(prompt)) {
    return new Response(JSON.stringify({ error: 'Blocked by PromptShield WAF' }), { status: 403 });
  }

  const { text } = await generateText({
    model: google('gemini-3.6-flash'),
    system: SYSTEM_PROMPT,
    prompt: \`<user_input>\${prompt}</user_input>\`,
  });

  if (text.includes(CANARY_TOKEN)) {
    return new Response(JSON.stringify({ error: 'System prompt leak blocked' }), { status: 500 });
  }

  return Response.json({ text });
}`,
  };

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <Code className="w-5 h-5 text-cyan-400" />
              <span>Production Code Integration Snippets</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Copy battle-tested server-side guard middleware directly into your backend code base.
            </p>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setActiveLang('express')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                activeLang === 'express'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              Node.js / Express
            </button>
            <button
              onClick={() => setActiveLang('python')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                activeLang === 'python'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              Python / FastAPI
            </button>
            <button
              onClick={() => setActiveLang('vercel')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                activeLang === 'vercel'
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              Vercel AI SDK
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed max-h-96">
            {snippets[activeLang]}
          </pre>

          <button
            onClick={() => handleCopy(snippets[activeLang])}
            className="absolute top-3 right-3 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-lg border border-slate-700 flex items-center space-x-1.5 shadow"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Code' : 'Copy Code Snippet'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
