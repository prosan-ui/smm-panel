import React, { useState } from 'react';
import { Wallet, CreditCard, QrCode, CheckCircle2, ArrowRight, ShieldCheck, Gift } from 'lucide-react';

interface AddFundsProps {
  onAddFunds: (amount: number, method: string) => void;
}

export const AddFunds: React.FC<AddFundsProps> = ({ onAddFunds }) => {
  const [amount, setAmount] = useState<string>('50.00');
  const [method, setMethod] = useState<'crypto' | 'card' | 'binance'>('crypto');
  const [success, setSuccess] = useState<string | null>(null);

  const numAmount = Number(amount) || 0;
  const bonus = method === 'crypto' && numAmount >= 100 ? numAmount * 0.05 : 0;
  const totalReceived = numAmount + bonus;

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (numAmount <= 0) return;
    onAddFunds(totalReceived, method === 'crypto' ? 'Crypto (USDT/BTC Automator)' : method === 'card' ? 'Credit Card (Stripe)' : 'Binance Pay');
    setSuccess(`Successfully credited $${totalReceived.toFixed(2)} to your wholesale SMM balance!`);
    setAmount('50.00');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Add Account Funds</h2>
            <p className="text-xs text-slate-400">Instant automatic gateway processing with zero hidden fees</p>
          </div>
        </div>

        {success && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-300 text-xs flex items-center justify-between animate-in fade-in">
            <div className="flex items-center space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span className="font-bold">{success}</span>
            </div>
            <button 
              onClick={() => setSuccess(null)}
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 px-2 py-1"
            >
              Close
            </button>
          </div>
        )}

        {/* Gateway Method Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'crypto', label: 'Crypto (USDT / BTC)', sub: '+5% Bonus over $100', icon: QrCode },
            { id: 'card', label: 'Credit Card / Apple Pay', sub: 'Instant Stripe Express', icon: CreditCard },
            { id: 'binance', label: 'Binance Pay Automator', sub: 'Zero Gas Fees', icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = method === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id as any)}
                className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-indigo-600/20 to-emerald-600/20 border-emerald-500 ring-2 ring-emerald-500/30'
                    : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 text-slate-300'
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-emerald-400' : 'text-slate-400'}`} />
                  {item.id === 'crypto' && (
                    <span className="text-[10px] bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded font-black uppercase">
                      Best
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-bold text-xs text-white mb-0.5">{item.label}</div>
                  <div className="text-[10px] text-slate-400">{item.sub}</div>
                </div>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleDeposit} className="space-y-6 pt-2">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Deposit Amount (USD)
            </label>
            <input
              type="number"
              step="1"
              min="10"
              max="50000"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3.5 text-2xl font-mono font-black text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
            />
            <div className="flex space-x-2 mt-3">
              {[25, 50, 100, 250, 500].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setAmount(b.toString())}
                  className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl text-xs font-mono font-bold text-slate-300"
                >
                  ${b}
                </button>
              ))}
            </div>
          </div>

          {/* Receipt Breakdown */}
          <div className="bg-slate-850/80 border border-slate-750 rounded-2xl p-4 text-xs space-y-2 font-mono text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal Deposit:</span>
              <span className="font-bold">${numAmount.toFixed(2)}</span>
            </div>
            {bonus > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span className="flex items-center space-x-1">
                  <Gift className="w-3.5 h-3.5 inline" />
                  <span>VIP Crypto Bonus (+5%):</span>
                </span>
                <span className="font-bold">+${bonus.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-slate-700/80 text-sm text-white font-bold">
              <span>Total Credited Balance:</span>
              <span className="text-emerald-400">${totalReceived.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold rounded-2xl text-sm flex items-center justify-center space-x-2 transition-all shadow-xl shadow-emerald-600/25"
          >
            <span>Proceed to Payment Gateway</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};
