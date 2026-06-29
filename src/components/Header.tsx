import React, { useState } from 'react';
import { Wallet, Bell, Sparkles, User, ChevronDown, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  balance: number;
  onNavigate: (tab: string) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({ balance, onNavigate, activeTab }) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'Order Completed', text: 'Order #ORD-89421 (Instagram Followers) finished!', time: '10m ago' },
    { id: 2, title: 'Server Upgrade', text: 'TikTok Instant Views server rate lowered to $0.05/k.', time: '2h ago' },
    { id: 3, title: 'Deposit Bonus Active', text: 'Get +5% instant bonus on all Crypto deposits over $100.', time: '1d ago' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between transition-all">
      {/* Brand & Status */}
      <div className="flex items-center space-x-3 sm:space-x-6">
        <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => onNavigate('new_order')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              APEX<span className="text-indigo-400">SMM</span>
            </span>
            <div className="flex items-center space-x-1.5 text-[10px] text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>API V2.4 ONLINE</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-2 bg-slate-800/60 border border-slate-700/60 rounded-full px-3 py-1 text-xs text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span>Tier-1 Wholesale Routing</span>
        </div>
      </div>

      {/* Right Action Widgets */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Balance Card */}
        <div 
          onClick={() => onNavigate('add_funds')}
          className="group flex items-center space-x-2.5 bg-gradient-to-r from-slate-800/90 to-slate-800/50 hover:from-slate-750 hover:to-slate-800 border border-slate-700/80 hover:border-indigo-500/50 rounded-xl px-3.5 py-1.5 cursor-pointer transition-all shadow-sm"
        >
          <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center group-hover:scale-105 transition-transform">
            <Wallet className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-medium leading-none mb-0.5">Balance</div>
            <div className="text-sm font-bold font-mono text-emerald-400 leading-none">
              ${balance.toFixed(2)}
            </div>
          </div>
          <div className="bg-indigo-600 group-hover:bg-indigo-500 text-white text-[11px] font-bold px-2 py-1 rounded-lg transition-colors hidden sm:block">
            + Add
          </div>
        </div>

        {/* Notifications Bell */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-750 border border-slate-700 text-slate-300 hover:text-white transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-pink-500 ring-2 ring-slate-900" />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-3 bg-slate-800/90 border-b border-slate-700 flex items-center justify-between">
                <span className="font-bold text-sm text-white">System Notifications</span>
                <span className="text-[11px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full">3 New</span>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/80">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3.5 hover:bg-slate-800/40 transition-colors">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-xs text-indigo-300">{n.title}</span>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{n.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Account Pill */}
        <div className="flex items-center space-x-2 bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-200">
          <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
            GH
          </div>
          <span className="hidden lg:inline">GrowthHacker</span>
          <ChevronDown className="w-3 h-3 text-slate-400" />
        </div>
      </div>
    </header>
  );
};
