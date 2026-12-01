import React from 'react';
import { Database, Terminal, Shield, Sparkles } from 'lucide-react';
import { ActivePage } from '../../types/dbms';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenDbmsSchema: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDbmsSchema }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#060a14] text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & DBMS Context */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md bg-violet-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-base text-white">
                Event<span className="text-violet-400">Flow</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Commercial-grade event ticketing & seat allocation system engineered for College DBMS Coursework. Built with relational MySQL architecture and transactional row locks.
            </p>
            <div className="pt-2">
              <button
                onClick={onOpenDbmsSchema}
                className="inline-flex items-center gap-1.5 text-xs text-violet-400 hover:text-violet-300 font-mono"
              >
                <Database className="w-3.5 h-3.5" />
                View MySQL DDL & ER Diagram
              </button>
            </div>
          </div>

          {/* Col 2: System Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Application Modules
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-violet-400 transition-colors">
                  Live Event Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('validation')} className="hover:text-violet-400 transition-colors">
                  Gate Ticket Validator & Anti-Duplicate
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admin')} className="hover:text-violet-400 transition-colors">
                  Admin Venue & Seating Console
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('analytics')} className="hover:text-violet-400 transition-colors">
                  Occupancy & Sales Analytics
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Relational Database Spec */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              DBMS Specifications
            </h4>
            <ul className="space-y-1.5 text-xs font-mono text-slate-400">
              <li className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-violet-400" />
                <span>Engine: InnoDB (MySQL 8.0+)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-violet-400" />
                <span>ACID: Row Lock (FOR UPDATE)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-violet-400" />
                <span>Schema: 7 Relational Tables</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="text-violet-400">·</span>
                <span>Normalization: 3NF & BCNF</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Academic Project Notice */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200 mb-3">
              Project Architecture
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Designed to connect with a Node.js / Express REST API and a live MySQL instance. Currently demonstrating full relational UI lifecycle in preview mode.
            </p>
            <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800 text-[11px] text-slate-300">
              <span className="font-semibold text-violet-300">Target Schema: </span>
              <span className="font-mono text-slate-400">venues, events, ticket_tiers, seats, bookings, tickets, check_in_logs</span>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 EventFlow. College DBMS Academic Project Demonstration.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">MySQL 8.0 Compatible</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-400">Transactional Seating Engine</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
