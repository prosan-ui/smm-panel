import React, { useState } from 'react';
import { AICampaignPlan, PlatformType } from '../types';
import { PLATFORMS_LIST } from '../data/mockData';
import { Sparkles, BrainCircuit, Wand2, ArrowRight, DollarSign, CheckCircle, Share2, Layers, Copy } from 'lucide-react';

interface AIBoosterProps {
  onApplyPlan: (services: { serviceName: string; quantity: number }[]) => void;
  balance: number;
}

export const AIBooster: React.FC<AIBoosterProps> = ({ onApplyPlan, balance }) => {
  const [budget, setBudget] = useState<string>('25.00');
  const [platform, setPlatform] = useState<PlatformType>('instagram');
  const [goal, setGoal] = useState<string>('Hit Instagram Explore Page & gain social proof for a new e-commerce product drop');
  const [postUrl, setPostUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AICampaignPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setPlan(null);

    try {
      const res = await fetch('/api/ai-optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          budget: Number(budget),
          platform,
          goal,
          postUrl,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error (${res.status})`);
      }

      const data: AICampaignPlan = await res.json();
      setPlan(data);
    } catch (err: any) {
      setError(err.message || 'Failed to generate campaign plan. Make sure GEMINI_API_KEY is configured.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Hero Header */}
      <div className="text-center space-y-3 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-purple-900/40 via-slate-900 to-indigo-900/40 border border-purple-500/30 relative overflow-hidden shadow-2xl">
        <div className="absolute -left-12 -top-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-wider animate-pulse">
          <BrainCircuit className="w-4 h-4" />
          <span>Gemini AI Campaign Architect</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          AI Viral Campaign Optimizer
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Input your promotion budget and business target. Our AI models analyze platform algorithms to calculate the optimal distribution of Views, Likes, Saves, and Shares.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Parameters */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Wand2 className="w-4 h-4 text-purple-400" />
            <span>Campaign Inputs</span>
          </h2>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Target Platform
              </label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as PlatformType)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all capitalize"
              >
                {PLATFORMS_LIST.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Total Campaign Budget (USD)
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="number"
                  step="0.5"
                  min="5"
                  max="10000"
                  required
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3.5 py-2.5 text-base font-mono font-bold text-emerald-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                />
              </div>
              <div className="flex space-x-1.5 mt-2">
                {['15', '25', '50', '100'].map(b => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(`${b}.00`)}
                    className="flex-1 py-1 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg text-xs font-mono text-slate-300"
                  >
                    ${b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Promotion Goal & Niche Context
              </label>
              <textarea
                rows={3}
                required
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Promote my techno DJ set video on YouTube to get suggested alongside Boiler Room sets"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Content Link (Optional)
              </label>
              <input
                type="text"
                value={postUrl}
                onChange={(e) => setPostUrl(e.target.value)}
                placeholder="https://..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-lg shadow-purple-600/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50 mt-4"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Synthesizing Strategy...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Viral Mix</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Output Plan Display */}
        <div className="lg:col-span-7 space-y-6">
          {error && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-300 text-xs">
              <span className="font-bold block mb-1">Optimization Error:</span>
              {error}
            </div>
          )}

          {!plan && !loading && !error && (
            <div className="h-full min-h-[350px] border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-slate-900/50">
              <BrainCircuit className="w-16 h-16 text-slate-700 mb-4 animate-bounce" />
              <h3 className="text-base font-bold text-slate-400 mb-1">Waiting for Inputs</h3>
              <p className="text-xs text-slate-600 max-w-sm">
                Configure your budget and promotion goal on the left to generate an algorithm-safe package breakdown.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-full min-h-[350px] border border-slate-800 rounded-3xl flex flex-col items-center justify-center p-8 text-center bg-slate-900 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/20 flex items-center justify-center animate-pulse">
                <Sparkles className="w-6 h-6 text-purple-400 animate-spin" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white">Analyzing Platform Engagement Ratios...</h3>
                <p className="text-xs text-slate-500">Calculating velocity thresholds for Explore / FYP ranking</p>
              </div>
            </div>
          )}

          {plan && !loading && (
            <div className="bg-slate-900 border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
              <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                    AI Strategy Blueprint
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5">{plan.title}</h3>
                </div>
                <div className="text-right font-mono">
                  <span className="text-[10px] text-slate-400 block">Total Allocated</span>
                  <span className="text-lg font-bold text-emerald-400">${plan.allocatedBudget.toFixed(2)}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/60 p-4 rounded-2xl border border-slate-750">
                <strong className="text-purple-300">Algorithm Trigger Rationale: </strong>
                {plan.summary}
              </p>

              {/* Package Breakdown Table */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Recommended Wholesale Distribution</span>
                </h4>
                <div className="divide-y divide-slate-800 border border-slate-800 rounded-2xl overflow-hidden bg-slate-850/50">
                  {plan.recommendedServices.map((srv, idx) => (
                    <div key={idx} className="p-3.5 hover:bg-slate-800/80 transition-colors flex items-center justify-between text-xs">
                      <div className="space-y-0.5">
                        <div className="font-bold text-white">{srv.serviceName}</div>
                        <div className="text-[11px] text-slate-400">{srv.reason}</div>
                      </div>
                      <div className="text-right font-mono flex-shrink-0 ml-4">
                        <span className="font-bold text-indigo-300 block">+{srv.quantity.toLocaleString()} units</span>
                        <span className="text-[10px] text-slate-400">${srv.estimatedCost.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Viral Caption & Hashtags Generator */}
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase">
                  <span>AI Optimized Caption</span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(`${plan.viralCaption}\n\n${plan.hashtags.join(' ')}`)}
                    className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 normal-case"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy Caption</span>
                  </button>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700/80 text-xs text-slate-200 font-sans space-y-2">
                  <p className="whitespace-pre-line leading-relaxed">{plan.viralCaption}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {plan.hashtags.map((h, i) => (
                      <span key={i} className="text-indigo-400 font-mono text-[11px]">{h}</span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => onApplyPlan(plan.recommendedServices)}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-lg shadow-emerald-600/25"
              >
                <CheckCircle className="w-4 h-4" />
                <span>One-Click Load into Cart Strategy</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
