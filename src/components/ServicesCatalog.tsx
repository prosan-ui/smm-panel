import React, { useState, useMemo } from 'react';
import { SMMService, PlatformType } from '../types';
import { PLATFORMS_LIST } from '../data/mockData';
import { Search, Filter, Zap, RefreshCw, Check, ArrowUpDown, Star } from 'lucide-react';

interface ServicesCatalogProps {
  services: SMMService[];
  onSelectService: (serviceId: number) => void;
  favorites?: number[];
  onToggleFavorite?: (serviceId: number) => void;
}

export const ServicesCatalog: React.FC<ServicesCatalogProps> = ({ services, onSelectService, favorites = [], onToggleFavorite }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');
  const [speedFilter, setSpeedFilter] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'rate' | 'id'>('id');

  const filteredServices = useMemo(() => {
    return services.filter(s => {
      const matchPlatform = platformFilter === 'all' || 
                            (platformFilter === 'favorites' ? favorites.includes(s.id) : s.platform === platformFilter);
      const matchSpeed = speedFilter === 'all' || s.speed === speedFilter;
      const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.id.toString().includes(searchTerm);
      return matchPlatform && matchSpeed && matchSearch;
    }).sort((a, b) => {
      if (sortOrder === 'rate') return a.ratePer1k - b.ratePer1k;
      return a.id - b.id;
    });
  }, [services, searchTerm, platformFilter, speedFilter, sortOrder, favorites]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Search & Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search by ID, name, or category (e.g. Followers, 101)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
          </div>

          {/* Platform Filter */}
          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 capitalize"
          >
            <option value="all">All Platforms ({services.length})</option>
            <option value="favorites">⭐ Pinned Favorites ({favorites.length})</option>
            {PLATFORMS_LIST.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          {/* Speed Filter */}
          <select
            value={speedFilter}
            onChange={(e) => setSpeedFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">All Delivery Speeds</option>
            <option value="Instant">Instant</option>
            <option value="Fast">Fast</option>
            <option value="Medium">Medium</option>
            <option value="Slow">Slow</option>
          </select>

          {/* Sort Button */}
          <button
            onClick={() => setSortOrder(sortOrder === 'id' ? 'rate' : 'id')}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl text-xs font-bold text-slate-300 flex items-center justify-center space-x-2 transition-colors flex-shrink-0"
          >
            <ArrowUpDown className="w-4 h-4" />
            <span>Sort: {sortOrder === 'id' ? 'Default ID' : 'Cheapest Rate'}</span>
          </button>
        </div>
      </div>

      {/* Catalog Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/80 border-b border-slate-700/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4 w-24">Pin / ID</th>
                <th className="py-3.5 px-4 min-w-[300px]">Service Name & Description</th>
                <th className="py-3.5 px-4">Rate per 1k</th>
                <th className="py-3.5 px-4">Min / Max</th>
                <th className="py-3.5 px-4">Avg Time</th>
                <th className="py-3.5 px-4">Refill</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No services matching your search filter criteria.
                  </td>
                </tr>
              ) : (
                filteredServices.map((srv) => {
                  const platMeta = PLATFORMS_LIST.find(p => p.id === srv.platform);
                  const isFav = favorites.includes(srv.id);
                  return (
                    <tr key={srv.id} className="hover:bg-slate-850/80 transition-colors group">
                      <td className="py-3.5 px-4 font-mono font-bold text-indigo-400 flex items-center space-x-2">
                        <button
                          onClick={() => onToggleFavorite?.(srv.id)}
                          className="p-1 rounded hover:bg-slate-800 transition-colors"
                          title={isFav ? "Unpin Favorite" : "Pin to Favorites"}
                        >
                          <Star className={`w-4 h-4 transition-transform hover:scale-110 ${isFav ? 'text-amber-400 fill-amber-400' : 'text-slate-600 hover:text-slate-400'}`} />
                        </button>
                        <span>#{srv.id}</span>
                      </td>
                      <td className="py-3.5 px-4 space-y-1">
                        <div className="flex items-center space-x-2">
                          {platMeta && (
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${platMeta.bg} ${platMeta.color} ${platMeta.border}`}>
                              {platMeta.name}
                            </span>
                          )}
                          {srv.bestSeller && (
                            <span className="text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold flex items-center space-x-1">
                              <Star className="w-3 h-3 inline fill-amber-400" />
                              <span>HOT</span>
                            </span>
                          )}
                        </div>
                        <div className="font-bold text-white text-sm leading-snug">
                          {srv.name}
                        </div>
                        <div className="text-[11px] text-slate-400 line-clamp-1 group-hover:line-clamp-none transition-all">
                          {srv.description}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-emerald-400 text-sm">
                        ${srv.ratePer1k.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-300">
                        {srv.minOrder.toLocaleString()} / {srv.maxOrder.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-slate-300">
                        <span className="inline-flex items-center space-x-1">
                          <Zap className="w-3 h-3 text-amber-400 inline" />
                          <span>{srv.avgTime}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        {srv.refill ? (
                          <span className="inline-flex items-center space-x-1 text-indigo-300 text-[11px] bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded">
                            <RefreshCw className="w-3 h-3" />
                            <span>{srv.refillDays}d Auto</span>
                          </span>
                        ) : (
                          <span className="text-slate-500 text-[11px]">No Refill</span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onSelectService(srv.id)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-sm transition-all"
                        >
                          Order →
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
