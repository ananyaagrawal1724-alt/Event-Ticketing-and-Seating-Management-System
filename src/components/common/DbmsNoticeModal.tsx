import React, { useState } from 'react';
import { MYSQL_SCHEMA_SQL, DBMS_RELATIONSHIPS } from '../../data/mysqlSchema';
import { Database, X, Copy, Check, ShieldCheck, Terminal, Layers } from 'lucide-react';

interface DbmsNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DbmsNoticeModal: React.FC<DbmsNoticeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(MYSQL_SCHEMA_SQL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#090d1c] border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-violet-600/30 border border-violet-500/50 flex items-center justify-center">
              <Database className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>MySQL Relational Architecture</span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-700/60 px-2 py-0.5 rounded">
                  InnoDB 8.0+
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Course Project Specification · Normalized 3NF Schema & Concurrency Locks
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300">
          
          {/* Architecture Status Alert */}
          <div className="p-4 bg-violet-950/40 border border-violet-600/40 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-violet-300 font-bold text-sm">
              <Terminal className="w-4 h-4 text-violet-400" />
              <span>Project Architecture Notice</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-xs">
              This preview simulates all 7 relational tables in a memory-backed relational model that maps 1-to-1 with your MySQL DDL schema. When deployed to your Node.js/Express server, simply run the DDL script below and bind the Express REST routes to your live MySQL connection pool (`mysql2`). No third-party clouds or mock abstractions required.
            </p>
          </div>

          {/* Relational Tables Grid */}
          <div className="space-y-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Relational Tables & Cardinalities (Foreign Keys)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DBMS_RELATIONSHIPS.map((rel, idx) => (
                <div key={idx} className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                  <div className="font-mono text-xs">
                    <span className="text-violet-400 font-bold">{rel.from}</span>
                    <span className="text-slate-500 mx-2">──{rel.relation}──▶</span>
                    <span className="text-indigo-400 font-bold">{rel.to}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{rel.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ACID Concurrency Protection Feature */}
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Double-Booking & Race Condition Prevention</span>
            </div>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              During the 8-minute seat reservation hold, the system implements a pessimistic row-level lock:
            </p>
            <pre className="p-3 bg-slate-950 rounded-lg text-emerald-300 font-mono text-[11px] overflow-x-auto">
{`SELECT seat_id, status FROM seats 
WHERE event_id = ? AND seat_id IN (?) 
  AND status = 'available' 
FOR UPDATE;`}
            </pre>
          </div>

          {/* SQL Script Viewer */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white">Full MySQL DDL Script</span>
              <button
                onClick={handleCopy}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy DDL'}</span>
              </button>
            </div>

            <pre className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-slate-300 font-mono text-[11px] overflow-x-auto max-h-[220px]">
              {MYSQL_SCHEMA_SQL}
            </pre>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 flex justify-end bg-slate-900/60">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer"
          >
            Close Schema Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
