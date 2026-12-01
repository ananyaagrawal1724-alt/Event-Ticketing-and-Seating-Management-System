import React from 'react';
import { ActivePage } from '../../types/dbms';
import { Database, TicketCheck, ShieldCheck, BarChart3, Calendar, Sparkles } from 'lucide-react';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  selectedSeatsCount: number;
  onOpenDbmsSchema: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  selectedSeatsCount,
  onOpenDbmsSchema
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#090d1a]/95 backdrop-blur border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        
        {/* Zone 1: Single Wordmark Brand */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none group whitespace-nowrap shrink-0"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-violet-900/30 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-violet-200 transition-colors">
              Event<span className="text-violet-400">Flow</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] tracking-wider uppercase text-violet-400/80 font-medium font-mono">
              DBMS 8.0
            </span>
          </div>
        </button>

        {/* Zone 2: 4-5 single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <button
            onClick={() => onNavigate('home')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activePage === 'home' || activePage === 'event-details' || activePage === 'seat-selection'
                ? 'text-violet-400 font-semibold'
                : 'text-slate-300'
            }`}
          >
            Explore Events
          </button>

          <button
            onClick={() => onNavigate('validation')}
            className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activePage === 'validation' ? 'text-violet-400 font-semibold' : 'text-slate-300'
            }`}
          >
            <TicketCheck className="w-4 h-4 text-violet-400" />
            Gate Scanner
          </button>

          <button
            onClick={() => onNavigate('admin')}
            className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activePage === 'admin' ? 'text-violet-400 font-semibold' : 'text-slate-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-violet-400" />
            Admin Portal
          </button>

          <button
            onClick={() => onNavigate('analytics')}
            className={`flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              activePage === 'analytics' ? 'text-violet-400 font-semibold' : 'text-slate-300'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-violet-400" />
            Analytics
          </button>

          <button
            onClick={onOpenDbmsSchema}
            className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-violet-300 transition-colors whitespace-nowrap shrink-0 px-2.5 py-1 rounded border border-slate-700/60 bg-slate-900/60 hover:border-violet-500/50"
          >
            <Database className="w-3.5 h-3.5 text-violet-400" />
            MySQL Schema
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {selectedSeatsCount > 0 ? (
            <button
              onClick={() => onNavigate('seat-selection')}
              className="px-4 py-2 text-xs font-medium text-white bg-violet-600 rounded-lg hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 shadow-lg shadow-violet-900/30"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              {selectedSeatsCount} Seat{selectedSeatsCount > 1 ? 's' : ''} in Hold
            </button>
          ) : (
            <button
              onClick={() => onNavigate('home')}
              className="px-4 py-2 text-xs font-medium text-white bg-violet-600 rounded-lg hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-md shadow-violet-900/20"
            >
              <Calendar className="w-3.5 h-3.5" />
              Find Tickets
            </button>
          )}
        </div>

      </div>

      {/* Mobile nav bar row */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-800/60 bg-[#070b16] py-2 px-3 text-xs text-slate-400">
        <button 
          onClick={() => onNavigate('home')} 
          className={`flex flex-col items-center gap-1 ${activePage === 'home' ? 'text-violet-400' : ''}`}
        >
          <Calendar className="w-4 h-4" />
          <span>Events</span>
        </button>
        <button 
          onClick={() => onNavigate('validation')} 
          className={`flex flex-col items-center gap-1 ${activePage === 'validation' ? 'text-violet-400' : ''}`}
        >
          <TicketCheck className="w-4 h-4" />
          <span>Scanner</span>
        </button>
        <button 
          onClick={() => onNavigate('admin')} 
          className={`flex flex-col items-center gap-1 ${activePage === 'admin' ? 'text-violet-400' : ''}`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Admin</span>
        </button>
        <button 
          onClick={() => onNavigate('analytics')} 
          className={`flex flex-col items-center gap-1 ${activePage === 'analytics' ? 'text-violet-400' : ''}`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Analytics</span>
        </button>
        <button 
          onClick={onOpenDbmsSchema} 
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-violet-300"
        >
          <Database className="w-4 h-4" />
          <span>Schema</span>
        </button>
      </div>
    </header>
  );
};
