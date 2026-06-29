import React, { useState, useMemo } from 'react';
import { SMMService, PlatformType } from '../types';
import { PLATFORMS_LIST } from '../data/mockData';
import { Rocket, Calculator, ShieldCheck, Zap, Info, ArrowRight, CheckCircle2, Star } from 'lucide-react';

interface NewOrderProps {
  services: SMMService[];
  onPlaceOrder: (order: { serviceId: number; link: string; quantity: number }) => void;
  balance: number;
  prefillOrder?: { serviceId: number; quantity?: number; link?: string } | null;
  onClearPrefill?: () => void;
  favorites?: number[];
  onToggleFavorite?: (serviceId: number) => void;
}

export const NewOrder: React.FC<NewOrderProps> = ({ services, onPlaceOrder, balance, prefillOrder, onClearPrefill, favorites = [], onToggleFavorite }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('instagram');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<number>(0);
  const [link, setLink] = useState('');
  const [quantity, setQuantity] = useState<number>(1000);
  const [orderSuccess, setOrderSuccess] = useState<number | null>(null);

  React.useEffect(() => {
    if (prefillOrder) {
      const target = services.find(s => s.id === prefillOrder.serviceId);
      if (target) {
        setSelectedPlatform(target.platform);
        setSelectedCategory(target.category);
        setSelectedServiceId(target.id);
        if (prefillOrder.quantity) setQuantity(prefillOrder.quantity);
        if (prefillOrder.link !== undefined) setLink(prefillOrder.link);
      }
      onClearPrefill?.();
    }
  }, [prefillOrder, services, onClearPrefill]);

  // Filter services by platform
  const platformServices = useMemo(() => {
    if (selectedPlatform === 'favorites') {
      return services.filter(s => favorites.includes(s.id));
    }
    return services.filter(s => s.platform === selectedPlatform);
  }, [services, selectedPlatform, favorites]);

  // Categories for selected platform
  const categories = useMemo(() => {
    const cats = Array.from(new Set(platformServices.map(s => s.category)));
    return cats;
  }, [platformServices]);

  // Set default category & service when platform changes
  React.useEffect(() => {
    if (categories.length > 0 && !categories.includes(selectedCategory)) {
      setSelectedCategory(categories[0]);
    }
  }, [categories, selectedCategory]);

  const categoryServices = useMemo(() => {
    return platformServices.filter(s => s.category === selectedCategory);
  }, [platformServices, selectedCategory]);

  React.useEffect(() => {
    if (categoryServices.length > 0 && !categoryServices.some(s => s.id === selectedServiceId)) {
      setSelectedServiceId(categoryServices[0].id);
      setQuantity(categoryServices[0].minOrder);
    }
  }, [categoryServices, selectedServiceId]);

  const currentService = useMemo(() => {
    return services.find(s => s.id === Number(selectedServiceId)) || categoryServices[0];
  }, [services, selectedServiceId, categoryServices]);

  const totalCharge = useMemo(() => {
    if (!currentService || !quantity) return 0;
    return (quantity / 1000) * currentService.ratePer1k;
  }, [currentService, quantity]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentService || !link || !quantity) return;
    if (totalCharge > balance) {
      alert('Insufficient balance. Please add funds first!');
      return;
    }
    onPlaceOrder({
      serviceId: currentService.id,
      link,
      quantity: Number(quantity),
    });
    setOrderSuccess(Math.floor(10000 + Math.random() * 90000));
    setLink('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Platform Tabs Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
        <h2 className="text-sm font-bold text-slate-300 mb-3 flex items-center space-x-2">
          <span>1. Choose Social Media Platform</span>
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-10 gap-2">
          <button
            type="button"
            onClick={() => setSelectedPlatform('favorites')}
            className={`py-3 px-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center space-y-1 transition-all border ${
              selectedPlatform === 'favorites'
                ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20 scale-105 font-bold'
                : 'bg-slate-800/80 text-amber-400 border-amber-500/30 hover:bg-slate-800 hover:text-amber-300'
            }`}
          >
            <Star className="w-4 h-4 fill-current mb-0.5" />
            <span className="text-xs leading-none">Pinned ({favorites.length})</span>
          </button>
          {PLATFORMS_LIST.map((plat) => {
            const isSelected = selectedPlatform === plat.id;
            return (
              <button
                key={plat.id}
                onClick={() => setSelectedPlatform(plat.id)}
                className={`py-3 px-2 rounded-xl text-xs font-semibold flex flex-col items-center justify-center space-y-1.5 transition-all border ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-500/30 scale-105'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700/60 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <span className="text-base leading-none capitalize">{plat.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {orderSuccess && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center justify-between text-emerald-300 animate-in fade-in">
          <div className="flex items-center space-x-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <div>
              <div className="font-bold text-sm">Order Placed Successfully!</div>
              <div className="text-xs text-emerald-400/80">Order ID: #{orderSuccess} — Dispatched to wholesale instant routing server.</div>
            </div>
          </div>
          <button 
            onClick={() => setOrderSuccess(null)}
            className="px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 rounded-lg text-xs font-bold transition-colors"
          >
            Place Another
          </button>
        </div>
      )}

      {/* Main Order Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Form Controls */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
          <h2 className="text-base font-bold text-white flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="flex items-center space-x-2">
              <Rocket className="w-5 h-5 text-indigo-400" />
              <span>Configure Campaign Parameters</span>
            </span>
            <span className="text-xs font-mono text-slate-400">Step 2 of 3</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Service Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Service Item */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Specific Service
                </label>
                {currentService && (
                  <button
                    type="button"
                    onClick={() => onToggleFavorite?.(currentService.id)}
                    className="flex items-center space-x-1 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    <Star className={`w-3.5 h-3.5 ${favorites.includes(currentService.id) ? 'fill-amber-400 text-amber-400' : 'text-slate-500'}`} />
                    <span>{favorites.includes(currentService.id) ? 'Pinned ⭐' : 'Pin to Favs'}</span>
                  </button>
                )}
              </div>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {categoryServices.map(srv => (
                  <option key={srv.id} value={srv.id}>
                    {srv.id} — {srv.name} (${srv.ratePer1k.toFixed(2)} / 1000)
                  </option>
                ))}
              </select>
            </div>

            {/* Link Input */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                Target URL / Username / Post Link
              </label>
              <input
                type="text"
                required
                placeholder="https://www.instagram.com/p/C9f8a21..."
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
            </div>

            {/* Quantity Controls */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Order Quantity
                </label>
                {currentService && (
                  <span className="text-[11px] font-mono text-slate-500">
                    Min: {currentService.minOrder.toLocaleString()} | Max: {currentService.maxOrder.toLocaleString()}
                  </span>
                )}
              </div>
              <input
                type="number"
                required
                min={currentService?.minOrder || 10}
                max={currentService?.maxOrder || 100000}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-base font-mono font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              />
              
              {/* Quick Quantity Buttons */}
              <div className="flex space-x-2 mt-2">
                {[500, 1000, 5000, 10000].map(q => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className="flex-1 py-1 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-lg text-[11px] font-mono text-slate-300 hover:text-white transition-colors"
                  >
                    +{q.toLocaleString()}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={!currentService || totalCharge > balance}
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2 transition-all shadow-lg ${
                  totalCharge > balance
                    ? 'bg-rose-600/50 text-white cursor-not-allowed border border-rose-500/30'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30 hover:scale-[1.01]'
                }`}
              >
                <span>{totalCharge > balance ? 'Insufficient Balance' : 'Submit Instant Order'}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              {totalCharge > balance && (
                <p className="text-[11px] text-rose-400 text-center mt-2">
                  You need ${(totalCharge - balance).toFixed(2)} more to place this order.
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Right: Live Cost Calculator & Service Specification */}
        <div className="lg:col-span-5 space-y-6">
          {/* Live Cost Box */}
          <div className="bg-gradient-to-br from-indigo-900/60 via-slate-900 to-slate-900 border border-indigo-500/40 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Calculator className="w-32 h-32 text-indigo-400" />
            </div>
            
            <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1">
              Live Order Charge
            </h3>
            <div className="text-4xl sm:text-5xl font-extrabold font-mono tracking-tight text-white mb-4">
              ${totalCharge.toFixed(4)}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Wholesale Rate:</span>
                <span className="font-mono font-bold text-slate-200">${currentService?.ratePer1k.toFixed(2)} per 1k</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Estimated Speed:</span>
                <span className="text-emerald-400 font-semibold">{currentService?.avgTime || 'Instant'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Refill Guarantee:</span>
                <span className="text-indigo-400 font-semibold">{currentService?.refill ? `${currentService.refillDays} Days Auto` : 'No Refill'}</span>
              </div>
            </div>
          </div>

          {/* Service Specs Card */}
          {currentService && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase">
                <Info className="w-4 h-4" />
                <span>Service Specifications</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/50 p-3 rounded-xl border border-slate-800">
                {currentService.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 block">Server Quality</span>
                  <span className="font-bold text-white flex items-center space-x-1 mt-0.5">
                    <Zap className="w-3 h-3 text-amber-400 inline" />
                    <span>{currentService.speed} Routing</span>
                  </span>
                </div>
                <div className="bg-slate-800/80 p-2.5 rounded-xl border border-slate-700/50">
                  <span className="text-slate-400 block">Drop Ratio</span>
                  <span className="font-bold text-emerald-400 block mt-0.5">
                    {currentService.dropRate}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
