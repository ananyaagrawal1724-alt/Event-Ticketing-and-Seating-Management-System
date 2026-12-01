import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockDatabase';
import { Ticket, CheckInLog } from '../../types/dbms';
import { 
  TicketCheck, 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Scan, 
  Clock, 
  User, 
  MapPin, 
  Armchair,
  History,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface TicketValidationViewProps {
  initialTicketRef?: string;
}

export const TicketValidationView: React.FC<TicketValidationViewProps> = ({ initialTicketRef = '' }) => {
  const [ticketRefInput, setTicketRefInput] = useState(initialTicketRef);
  const [selectedGate, setSelectedGate] = useState('Gate A - Fast Track');
  const [isScanning, setIsScanning] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    result: 'SUCCESS' | 'DUPLICATE' | 'INVALID' | null;
    message: string;
    ticket?: Ticket;
    previousCheckIn?: { time: string; staff?: string };
  }>({
    result: null,
    message: ''
  });

  const [logs, setLogs] = useState<CheckInLog[]>(db.getCheckInLogs());

  useEffect(() => {
    if (initialTicketRef) {
      setTicketRefInput(initialTicketRef);
      handleScan(initialTicketRef);
    }
  }, [initialTicketRef]);

  const handleScan = (refToScan?: string) => {
    const targetRef = (refToScan || ticketRefInput).trim();
    if (!targetRef) return;

    setIsScanning(true);

    setTimeout(() => {
      const outcome = db.validateTicketScan(targetRef, selectedGate);
      setValidationResult(outcome);
      setLogs([...db.getCheckInLogs()]);
      setIsScanning(false);
    }, 400);
  };

  const handleQuickTest = (ref: string) => {
    setTicketRefInput(ref);
    handleScan(ref);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Turnstile Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              Active Gate Validator
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-xs text-slate-400 font-mono">Anti-Duplicate Protection</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Turnstile Ticket Verification Terminal
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-slate-300">Scanner Online:</span>
          <select
            value={selectedGate}
            onChange={(e) => setSelectedGate(e.target.value)}
            className="bg-transparent text-violet-400 font-semibold focus:outline-none cursor-pointer"
          >
            <option value="Gate A - Fast Track" className="bg-slate-900">Gate A - Fast Track</option>
            <option value="Gate B - Main Turnstile" className="bg-slate-900">Gate B - Main Turnstile</option>
            <option value="Gate C - VIP Terrace" className="bg-slate-900">Gate C - VIP Terrace</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Scanner Terminal (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Scan className="w-4 h-4 text-violet-400" />
                <span>Ticket Reference Scanner</span>
              </h2>
              <span className="text-[11px] font-mono text-slate-400">Camera / Barcode Reader</span>
            </div>

            {/* Input & Scan Button */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleScan();
              }}
              className="space-y-3"
            >
              <div className="relative">
                <input
                  type="text"
                  value={ticketRefInput}
                  onChange={(e) => setTicketRefInput(e.target.value)}
                  placeholder="Enter Ticket Reference, e.g. TKT-9812-C03"
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-700/80 rounded-xl text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 uppercase"
                />
              </div>

              <button
                type="submit"
                disabled={isScanning || !ticketRefInput.trim()}
                className="w-full py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-violet-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Scan className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
                <span>{isScanning ? 'Verifying with Database...' : 'Validate Ticket & Check-In'}</span>
              </button>
            </form>

            {/* Quick Test Preset Buttons */}
            <div className="pt-4 border-t border-slate-800 space-y-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block font-mono">
                DBMS Evaluation Test Scenarios (Click to test):
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                {/* 1. Valid Active Ticket */}
                <button
                  type="button"
                  onClick={() => handleQuickTest('TKT-9812-C03')}
                  className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-600/50 hover:bg-emerald-900/50 text-emerald-300 text-left transition-colors cursor-pointer"
                >
                  <span className="font-bold block flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Valid Pass
                  </span>
                  <span className="text-[10px] font-mono text-slate-300">TKT-9812-C03</span>
                </button>

                {/* 2. Duplicate Check-in */}
                <button
                  type="button"
                  onClick={() => handleQuickTest('TKT-9812-A05')}
                  className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-600/50 hover:bg-rose-900/50 text-rose-300 text-left transition-colors cursor-pointer"
                >
                  <span className="font-bold block flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Duplicate Check-in
                  </span>
                  <span className="text-[10px] font-mono text-slate-300">TKT-9812-A05</span>
                </button>

                {/* 3. Fake / Non-existent Ticket */}
                <button
                  type="button"
                  onClick={() => handleQuickTest('TKT-FAKE-9999')}
                  className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700 hover:bg-slate-700 text-slate-300 text-left transition-colors cursor-pointer"
                >
                  <span className="font-bold block flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5 text-slate-400" />
                    Invalid / Fake
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">TKT-FAKE-9999</span>
                </button>
              </div>
            </div>

          </div>

          {/* Verification Result Display Box */}
          {validationResult.result && (
            <div className={`p-6 rounded-2xl border shadow-xl transition-all duration-300 ${
              validationResult.result === 'SUCCESS'
                ? 'bg-emerald-950/40 border-emerald-500/80 text-emerald-100 shadow-emerald-950/30'
                : validationResult.result === 'DUPLICATE'
                ? 'bg-rose-950/60 border-rose-500 text-rose-100 shadow-rose-950/40 animate-shake'
                : 'bg-slate-900 border-amber-500/80 text-amber-100 shadow-amber-950/30'
            }`}>
              
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-xl shrink-0 ${
                  validationResult.result === 'SUCCESS'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : validationResult.result === 'DUPLICATE'
                    ? 'bg-rose-500/20 text-rose-400'
                    : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {validationResult.result === 'SUCCESS' && <CheckCircle2 className="w-8 h-8" />}
                  {validationResult.result === 'DUPLICATE' && <ShieldAlert className="w-8 h-8" />}
                  {validationResult.result === 'INVALID' && <XCircle className="w-8 h-8" />}
                </div>

                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest font-bold">
                      {validationResult.result === 'SUCCESS' && 'VALID PASS · ADMISSION GRANTED'}
                      {validationResult.result === 'DUPLICATE' && 'SECURITY BREACH · DUPLICATE REJECTED'}
                      {validationResult.result === 'INVALID' && 'LOOKUP FAILED · INVALID TICKET'}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {new Date().toLocaleTimeString()}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-tight">
                    {validationResult.message}
                  </h3>

                  {/* Previous Check-in Details for Duplicates */}
                  {validationResult.result === 'DUPLICATE' && validationResult.previousCheckIn && (
                    <div className="mt-3 p-3 bg-black/40 border border-rose-700/60 rounded-xl text-xs space-y-1 font-mono">
                      <div className="text-rose-300 font-bold flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Previous Admission Timestamp:</span>
                      </div>
                      <div className="text-white pl-5">
                        {validationResult.previousCheckIn.time.replace('T', ' ').substring(0, 19)} UTC
                      </div>
                      <div className="text-slate-400 text-[11px] pl-5">
                        Recorded By: {validationResult.previousCheckIn.staff || 'Staff Official'}
                      </div>
                    </div>
                  )}

                  {/* Ticket Payload if found */}
                  {validationResult.ticket && (
                    <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Attendee</span>
                        <span className="font-semibold text-white">{validationResult.ticket.customer_name}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[11px]">Seat Location</span>
                        <span className="font-semibold text-violet-300">{validationResult.ticket.seat_label}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-400 block text-[11px]">Event</span>
                        <span className="font-semibold text-white">{validationResult.ticket.event_title}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Right: Real-time Check-In Audit Logs Table (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <History className="w-4 h-4 text-violet-400" />
                <span>Live Gate Audit Trail</span>
              </h3>
              <span className="text-xs font-mono text-slate-400 tabular-nums">
                {logs.length} Scans Logged
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Every turnstile attempt is committed with an immutable timestamp and security gate identifier to prevent duplicate barcode passes.
            </p>

            <div className="space-y-2.5 max-h-[460px] overflow-y-auto">
              {logs.map((log) => (
                <div
                  key={log.log_id}
                  className={`p-3.5 rounded-xl border text-xs space-y-1 transition-all ${
                    log.result === 'SUCCESS'
                      ? 'bg-slate-950/70 border-slate-800 hover:border-emerald-500/40'
                      : log.result === 'DUPLICATE'
                      ? 'bg-rose-950/30 border-rose-700/60 text-rose-200'
                      : 'bg-slate-950/70 border-slate-800 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-white">
                      {log.ticket_ref}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                      log.result === 'SUCCESS'
                        ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/80'
                        : log.result === 'DUPLICATE'
                        ? 'bg-rose-950/80 text-rose-400 border border-rose-800/80'
                        : 'bg-amber-950/80 text-amber-400 border border-amber-800/80'
                    }`}>
                      {log.result}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-slate-400 text-[11px]">
                    <span className="text-slate-300 font-medium truncate max-w-[200px]">
                      {log.attendee_name} · {log.seat_label}
                    </span>
                    <span className="font-mono text-slate-400 shrink-0">
                      {log.scan_time}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                    <span>{log.gate}</span>
                    {log.notes && <span className="text-slate-400 italic">{log.notes}</span>}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
