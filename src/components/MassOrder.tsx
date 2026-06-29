import React, { useState } from 'react';
import { Layers, Rocket, CheckCircle2, AlertCircle, Info } from 'lucide-react';

interface MassOrderProps {
  onPlaceMassOrder: (count: number, totalCost: number) => void;
  balance: number;
}

export const MassOrder: React.FC<MassOrderProps> = ({ onPlaceMassOrder, balance }) => {
  const [text, setText] = useState('');
  const [successCount, setSuccessCount] = useState<number | null>(null);

  const parsedLines = React.useMemo(() => {
    return text.split('\n').map(line => line.trim()).filter(Boolean);
  }, [text]);

  const estimatedTotal = parsedLines.length * 2.50; // estimate $2.50 avg wholesale cost per line

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parsedLines.length === 0) return;
    if (estimatedTotal > balance) {
      alert('Insufficient balance for this mass order batch.');
      return;
    }
    onPlaceMassOrder(parsedLines.length, estimatedTotal);
    setSuccessCount(parsedLines.length);
    setText('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Bulk Mass Order Submission</h2>
              <p className="text-xs text-slate-400">Place multiple orders across different services simultaneously</p>
            </div>
          </div>
          <div className="text-right font-mono text-xs hidden sm:block">
            <span className="text-slate-500 block">Lines Detected</span>
            <span className="text-base font-bold text-indigo-400">{parsedLines.length}</span>
          </div>
        </div>

        {successCount && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-300 text-xs flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
            <span>Successfully dispatched {successCount} orders into processing queue!</span>
          </div>
        )}

        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 text-xs text-slate-300 space-y-2 font-mono">
          <div className="text-amber-400 font-bold font-sans flex items-center space-x-1.5">
            <Info className="w-4 h-4 inline" />
            <span>Format Strict Mandate (One order per line):</span>
          </div>
          <p className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 text-indigo-300 select-all">
            service_id | link | quantity<br />
            101 | https://instagram.com/p/C8921a | 1000<br />
            201 | https://youtube.com/watch?v=dQw4w9WgXcQ | 5000<br />
            301 | https://tiktok.com/@user/video/7281 | 10000
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <textarea
              rows={8}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="101 | https://instagram.com/profile | 2000&#10;103 | https://instagram.com/p/reel_link | 500&#10;301 | https://tiktok.com/video | 25000"
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-xs font-mono text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          <div className="flex justify-between items-center pt-2">
            <div className="text-xs font-mono text-slate-400">
              Estimated Bulk Cost: <span className="font-bold text-emerald-400 text-sm">${estimatedTotal.toFixed(2)}</span>
            </div>
            <button
              type="submit"
              disabled={parsedLines.length === 0 || estimatedTotal > balance}
              className={`py-3 px-8 rounded-xl font-bold text-xs flex items-center space-x-2 transition-all shadow-lg ${
                parsedLines.length === 0 || estimatedTotal > balance
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
              }`}
            >
              <Rocket className="w-4 h-4" />
              <span>Submit Batch Queue</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
