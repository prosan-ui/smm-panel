import React, { useState } from 'react';
import { Code, Copy, Key, Check, Terminal, ExternalLink, RefreshCw } from 'lucide-react';

export const ApiDocs: React.FC = () => {
  const [apiKey, setApiKey] = useState('894a21f9810a4b12918e77a90b1c42f0');
  const [copied, setCopied] = useState(false);
  const [activeLang, setActiveLang] = useState<'curl' | 'php' | 'python'>('curl');

  const copyKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const regenerateKey = () => {
    const chars = '0123456789abcdef';
    let newKey = '';
    for (let i = 0; i < 32; i++) newKey += chars[Math.floor(Math.random() * chars.length)];
    setApiKey(newKey);
  };

  const endpointUrl = typeof window !== 'undefined' ? `${window.location.origin}/api/v2` : 'https://panel.apexsmm.io/api/v2';

  const codeSnippets = {
    curl: `curl -X POST "${endpointUrl}" \\
     -H "Content-Type: application/json" \\
     -d '{
       "key": "${apiKey}",
       "action": "add",
       "service": 101,
       "link": "https://instagram.com/profile",
       "quantity": 1000
     }'`,
    php: `<?php
$api_url = '${endpointUrl}';
$data = [
    'key' => '${apiKey}',
    'action' => 'add',
    'service' => 101,
    'link' => 'https://instagram.com/profile',
    'quantity' => 1000
];

$ch = curl_init($api_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
$response = curl_exec($ch);
curl_close($ch);

echo $response;`,
    python: `import requests

url = "${endpointUrl}"
payload = {
    "key": "${apiKey}",
    "action": "add",
    "service": 101,
    "link": "https://instagram.com/profile",
    "quantity": 1000
}

response = requests.post(url, json=payload)
print(response.json())`
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Reseller Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Code className="w-4 h-4" />
            <span>Wholesale Reseller API V2</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">Standard SMM Panel Integration</h1>
          <p className="text-xs text-slate-400 max-w-xl">
            Fully compatible with Perfect Panel, Rental Panel, and standard Python/PHP bots. Automate your orders and sync live statuses.
          </p>
        </div>

        {/* API Key Box */}
        <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4 w-full md:w-auto space-y-2 font-mono">
          <span className="text-[10px] text-slate-400 block font-sans font-bold uppercase">Your Private API Key</span>
          <div className="flex items-center space-x-2">
            <input 
              type="text" 
              readOnly 
              value={apiKey} 
              className="bg-slate-900 border border-slate-750 px-3 py-1.5 rounded-xl text-xs text-emerald-400 font-bold w-full md:w-64 focus:outline-none select-all"
            />
            <button 
              onClick={copyKey}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-colors"
              title="Copy Key"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            </button>
            <button 
              onClick={regenerateKey}
              className="p-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-xl transition-colors"
              title="Regenerate Key"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Code Generator & Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Actions Reference Table */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white border-b border-slate-800 pb-3">
              HTTP POST Endpoint Schema
            </h3>
            <div className="text-xs font-mono bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-indigo-300 select-all overflow-x-auto">
              {endpointUrl}
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
                <span className="font-mono font-bold text-amber-400 block mb-1">action: "add"</span>
                <span className="text-slate-400 block text-[11px]">Creates a new order. Required parameters: key, action, service, link, quantity.</span>
              </div>
              <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
                <span className="font-mono font-bold text-cyan-400 block mb-1">action: "status"</span>
                <span className="text-slate-400 block text-[11px]">Returns order progress. Required parameters: key, action, order.</span>
              </div>
              <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
                <span className="font-mono font-bold text-emerald-400 block mb-1">action: "balance"</span>
                <span className="text-slate-400 block text-[11px]">Returns user balance. Required parameters: key, action.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Code Snippets */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
              <Terminal className="w-4 h-4 text-indigo-400" />
              <span>Integration Sample Code</span>
            </div>
            
            <div className="flex space-x-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
              {(['curl', 'php', 'python'] as const).map(lang => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase transition-all ${
                    activeLang === lang ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed">
            {codeSnippets[activeLang]}
          </pre>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(codeSnippets[activeLang]);
                alert('Code snippet copied to clipboard!');
              }}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 border border-slate-700 transition-colors"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Snippet</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
