import React from 'react';
import { Rocket, Layers, ListOrdered, Clock, Wallet, Sparkles, Code, HelpCircle, Flame } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  const menuItems = [
    { id: 'new_order', label: 'New Order', icon: Rocket, badge: null },
    { id: 'ai_booster', label: 'AI Viral Booster', icon: Sparkles, badge: 'AI / NEW', special: true },
    { id: 'mass_order', label: 'Mass Order', icon: Layers, badge: null },
    { id: 'services', label: 'Services Catalog', icon: ListOrdered, badge: '25+' },
    { id: 'orders', label: 'Orders History', icon: Clock, badge: null },
    { id: 'add_funds', label: 'Add Funds', icon: Wallet, badge: '+5% Bonus' },
    { id: 'api', label: 'API Docs V2', icon: Code, badge: null },
    { id: 'support', label: 'Support & FAQ', icon: HelpCircle, badge: null },
  ];

  return (
    <aside className="w-full md:w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 p-3 sm:p-4 flex md:flex-col justify-between overflow-x-auto md:overflow-y-auto">
      <div className="flex md:flex-col space-x-1.5 md:space-x-0 md:space-y-1.5 w-full">
        <div className="hidden md:block px-3 py-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Navigation Menu
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all whitespace-nowrap md:w-full ${
                isActive
                  ? item.special
                    ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 text-white shadow-md shadow-indigo-500/25 border border-white/10'
                    : 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 font-semibold'
                  : item.special
                  ? 'bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.special ? 'text-purple-400 animate-pulse' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    item.special
                      ? 'bg-pink-500 text-white animate-bounce'
                      : isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Reseller VIP Promo Banner */}
      <div className="hidden md:block mt-6 p-4 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-850 border border-slate-700/80 shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center space-x-2 mb-2 text-amber-400">
          <Flame className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Wholesale API</span>
        </div>
        <p className="text-xs text-slate-300 mb-3 leading-relaxed">
          Connect your custom panel or SMM store directly. Instant status updates & 99.9% uptime.
        </p>
        <button 
          onClick={() => onNavigate('api')}
          className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl text-xs font-bold transition-colors border border-slate-600"
        >
          Reseller Keys →
        </button>
      </div>
    </aside>
  );
};
