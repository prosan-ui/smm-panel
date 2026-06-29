import React, { useState, useMemo } from 'react';
import { Order, OrderStatus } from '../types';
import { Search, Filter, Clock, CheckCircle2, AlertCircle, RefreshCw, ExternalLink, Copy, Check, DollarSign, ShoppingBag, TrendingUp, RotateCw } from 'lucide-react';
import { PLATFORMS_LIST } from '../data/mockData';

interface OrdersHistoryProps {
  orders: Order[];
  onReorder?: (order: Order) => void;
}

export const OrdersHistory: React.FC<OrdersHistoryProps> = ({ orders, onReorder }) => {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [platformFilter, setPlatformFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedOrderId, setCopiedOrderId] = useState<string | null>(null);

  const totalSpent = useMemo(() => orders.reduce((acc, ord) => acc + ord.charge, 0), [orders]);
  const totalOrders = useMemo(() => orders.length, [orders]);
  const successRate = useMemo(() => {
    if (orders.length === 0) return 0;
    const completed = orders.filter(ord => ord.status === 'Completed').length;
    return (completed / orders.length) * 100;
  }, [orders]);

  const handleCopy = (ord: Order) => {
    navigator.clipboard.writeText(ord.link);
    setCopiedOrderId(ord.id);
    setTimeout(() => {
      setCopiedOrderId(prev => (prev === ord.id ? null : prev));
    }, 2500);
  };

  const statuses: string[] = ['All', 'Processing', 'In Progress', 'Completed', 'Pending', 'Partial', 'Canceled'];

  const filteredOrders = useMemo(() => {
    return orders.filter(ord => {
      const matchStatus = statusFilter === 'All' || ord.status.toLowerCase() === statusFilter.toLowerCase();
      const matchPlatform = platformFilter === 'All' || ord.platform === platformFilter;
      const matchSearch = ord.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ord.link.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ord.serviceName.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchPlatform && matchSearch;
    });
  }, [orders, statusFilter, platformFilter, searchTerm]);

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'In Progress':
        return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 animate-pulse';
      case 'Processing':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
      case 'Pending':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Partial':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 relative">
      {copiedOrderId && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/60 text-emerald-300 px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-bottom-3">
          <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div className="text-xs">
            <span className="font-bold block text-white">Link Copied!</span>
            <span>Target service link copied to clipboard.</span>
          </div>
        </div>
      )}

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Total Spent</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-white">${totalSpent.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 flex-shrink-0">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Total Orders</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-white">{totalOrders.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">Success Rate</span>
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-400">{successRate.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      {/* Filter Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-4">
          <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto flex-1">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search by order ID, link, or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <select
              value={platformFilter}
              onChange={(e) => setPlatformFilter(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 capitalize"
            >
              <option value="All">All Platforms</option>
              {PLATFORMS_LIST.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap gap-1.5 justify-start xl:justify-end w-full xl:w-auto">
            {statuses.map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  statusFilter === st
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                    : 'bg-slate-800/80 text-slate-400 border-slate-700/60 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/80 border-b border-slate-700/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4">Order ID</th>
                <th className="py-3.5 px-4">Service & Target Link</th>
                <th className="py-3.5 px-4">Charge</th>
                <th className="py-3.5 px-4">Quantity</th>
                <th className="py-3.5 px-4">Start / Remains</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    No orders found matching your search filter criteria.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-850/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-indigo-400">
                      {ord.id}
                    </td>
                    <td className="py-3.5 px-4 space-y-1 max-w-sm">
                      <div className="font-bold text-white text-xs truncate">
                        {ord.serviceName}
                      </div>
                      <div className="flex items-center space-x-2">
                        <a
                          href={ord.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-mono text-slate-400 hover:text-indigo-400 flex items-center space-x-1 truncate flex-1"
                        >
                          <span>{ord.link}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0 inline" />
                        </a>
                        <button
                          onClick={() => handleCopy(ord)}
                          className="px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 border border-slate-700 text-[10px] font-mono text-slate-300 hover:text-white flex items-center space-x-1 transition-colors flex-shrink-0"
                          title="Copy Target Link"
                        >
                          {copiedOrderId === ord.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400 inline" />
                              <span className="text-emerald-400 font-bold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 inline" />
                              <span>Copy Link</span>
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-emerald-400">
                      ${ord.charge.toFixed(2)}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                      {ord.quantity.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">
                      {ord.startCount.toLocaleString()} / <span className="text-amber-400 font-semibold">{ord.remains.toLocaleString()}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border ${getStatusBadge(ord.status)}`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500 font-mono text-[11px]">
                      {ord.createdAt}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {onReorder && (
                        <button
                          onClick={() => onReorder(ord)}
                          className="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 rounded-xl text-xs font-bold transition-all inline-flex items-center space-x-1.5 shadow-sm ml-auto"
                          title="Reorder exact same service & quantity"
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                          <span>Reorder</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
