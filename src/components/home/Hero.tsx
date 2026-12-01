import React from 'react';
import { Search, MapPin, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { EventCategory } from '../../types/dbms';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onCategorySelect: (cat: string) => void;
  selectedCity: string;
  onCitySelect: (city: string) => void;
  onExploreClick: () => void;
}

const CATEGORIES: { label: string; value: string }[] = [
  { label: 'All Categories', value: 'all' },
  { label: 'Concerts', value: 'Concerts' },
  { label: 'Conferences', value: 'Conferences' },
  { label: 'Theater', value: 'Theater' },
  { label: 'Esports', value: 'Esports' },
];

const CITIES = ['All Cities', 'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA'];

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  selectedCity,
  onCitySelect,
  onExploreClick
}) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-14 bg-gradient-to-b from-[#0e162e] via-[#0a0f1f] to-[#090d1a] border-b border-slate-800/60">
      {/* Subtle atmospheric violet glow in background */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[720px] h-[480px] bg-violet-600/15 rounded-full blur-[120px] -z-10"
      />
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-1/2 right-10 w-[380px] h-[380px] bg-indigo-600/10 rounded-full blur-[100px] -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Kicker & Title */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-950/60 border border-violet-800/50 text-violet-300 text-xs font-medium mb-5 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Interactive Tiered Seating & Real-Time Booking Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight text-balance">
            Event Ticketing & Precision Seating Management
          </h1>
          
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Reserve verified seats with real-time row locks, instant digital passes, simulated checkout, and security-grade gate validation.
          </p>
        </div>

        {/* Search & Filter Bar Bar (Contiguous interactive module) */}
        <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur border border-slate-700/80 rounded-2xl p-2.5 sm:p-3 shadow-2xl shadow-violet-950/20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-5 relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search artists, summits, or venue..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-colors"
              />
            </div>

            {/* City Dropdown */}
            <div className="md:col-span-3 relative flex items-center">
              <MapPin className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={selectedCity}
                onChange={(e) => onCitySelect(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 appearance-none transition-colors cursor-pointer"
              >
                {CITIES.map(c => (
                  <option key={c} value={c} className="bg-slate-900 text-slate-200">
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-2 relative flex items-center">
              <Calendar className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => onCategorySelect(e.target.value)}
                className="w-full pl-10 pr-3 py-2.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 appearance-none transition-colors cursor-pointer"
              >
                {CATEGORIES.map(c => (
                  <option key={c.value} value={c.value} className="bg-slate-900 text-slate-200">
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Primary Action Button */}
            <div className="md:col-span-2">
              <button
                onClick={onExploreClick}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium text-sm rounded-xl transition-all shadow-md shadow-violet-900/30 flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <span>Find Seats</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Category interactive pill-free filter segment */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map(cat => {
            const isActive = selectedCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => onCategorySelect(cat.value)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-800/50 hover:bg-slate-800 text-slate-300 border border-slate-700/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 4-Item Proof & Trust Metric Strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-slate-800/80 pt-6">
          <div className="text-center">
            <span className="block text-xl font-bold font-mono text-white tabular-nums">4</span>
            <span className="text-xs text-slate-400">Configured Venues</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold font-mono text-violet-400 tabular-nums">8 min</span>
            <span className="text-xs text-slate-400">Real-time Seat Hold</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold font-mono text-emerald-400 tabular-nums">100%</span>
            <span className="text-xs text-slate-400">Duplicate Check-In Block</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold font-mono text-slate-200 tabular-nums">InnoDB</span>
            <span className="text-xs text-slate-400">ACID Transaction Engine</span>
          </div>
        </div>

      </div>
    </div>
  );
};
