import React from 'react';
import { db } from '../../data/mockDatabase';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  DollarSign, 
  ShieldCheck, 
  PieChart, 
  Download, 
  Database,
  Armchair,
  CheckCircle2
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const analytics = db.getAnalytics();

  const handleExportCsv = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Event Title,Category,Total Seats,Booked,Occupancy %,Revenue ($)\n"
      + analytics.eventBreakdowns.map(e => 
          `"${e.title}","${e.category}",${e.total_seats},${e.booked_seats},${e.occupancy_rate}%,${e.revenue}`
        ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `eventflow_occupancy_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono uppercase tracking-wider text-violet-400">
              Executive Telemetry
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-xs text-slate-400 font-mono">DBMS Relational Aggregations</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Ticket Sales & Seating Occupancy Analytics
          </h1>
        </div>

        <button
          onClick={handleExportCsv}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV Report</span>
        </button>
      </div>

      {/* Primary KPI Strip (4 Columns) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Revenue */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Gross Revenue</span>
            <DollarSign className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white tabular-nums">
            ${analytics.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>ACID Transaction Settlements</span>
          </div>
        </div>

        {/* KPI 2: Overall Occupancy */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Overall Seating Occupancy</span>
            <Armchair className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-violet-300 tabular-nums">
            {analytics.overallOccupancy}%
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {analytics.bookedSeats} of {analytics.totalSeats} Total Seats Filled
          </div>
        </div>

        {/* KPI 3: Check-in Turnstile Admissions */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Admitted Attendees</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-white tabular-nums">
            {analytics.checkInStats.checked_in}
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            {analytics.checkInStats.active_pending} Pending Admission
          </div>
        </div>

        {/* KPI 4: Security Duplicate Interceptions */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Duplicate Scans Blocked</span>
            <ShieldCheck className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-mono text-rose-400 tabular-nums">
            {analytics.checkInStats.duplicates_prevented}
          </div>
          <div className="text-[11px] text-slate-400 font-mono">
            Fraudulent entries prevented at turnstile
          </div>
        </div>

      </div>

      {/* Event-By-Event Seating Breakdown Table & Visual Bar Gauge */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white">Event Seating Occupancy Breakdown</h2>
            <p className="text-xs text-slate-400">Live seat allocation density per registered venue</p>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-violet-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-violet-600"></span> Booked
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-amber-500"></span> Held
            </span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2.5 h-2.5 rounded-sm bg-slate-700"></span> Available
            </span>
          </div>
        </div>

        <div className="space-y-5">
          {analytics.eventBreakdowns.map(evt => {
            const bookedPct = Math.round((evt.booked_seats / evt.total_seats) * 100);
            const heldPct = Math.round((evt.held_seats / evt.total_seats) * 100);
            const availPct = 100 - bookedPct - heldPct;

            return (
              <div key={evt.event_id} className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white">{evt.title}</h3>
                    <span className="text-xs text-slate-400">{evt.category} · {evt.total_seats} Total Seats</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Occupancy</span>
                      <span className="text-violet-300 font-bold tabular-nums">{evt.occupancy_rate}%</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Gross Revenue</span>
                      <span className="text-emerald-400 font-bold tabular-nums">${evt.revenue.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar representing 3 seat states */}
                <div className="h-3.5 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    style={{ width: `${bookedPct}%` }}
                    className="bg-violet-600 h-full transition-all"
                    title={`Booked: ${evt.booked_seats} seats (${bookedPct}%)`}
                  />
                  <div 
                    style={{ width: `${heldPct}%` }}
                    className="bg-amber-500 h-full transition-all"
                    title={`Held: ${evt.held_seats} seats (${heldPct}%)`}
                  />
                  <div 
                    style={{ width: `${availPct}%` }}
                    className="bg-slate-700/60 h-full transition-all"
                    title={`Available: ${evt.available_seats} seats (${availPct}%)`}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>{evt.booked_seats} Booked</span>
                  <span>{evt.held_seats} In-Cart Hold</span>
                  <span>{evt.available_seats} Available</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SQL Aggregate Query Showcase (for Academic Presentation) */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-violet-400" />
            <h3 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
              Underlying SQL Aggregate Query (MySQL Engine)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400">3-Table INNER JOIN + GROUP BY</span>
        </div>

        <pre className="p-4 bg-[#050811] border border-slate-800/80 rounded-xl text-slate-300 font-mono text-xs overflow-x-auto leading-relaxed">
{`-- MySQL Analytics Aggregation Query
SELECT 
    e.event_id,
    e.title,
    COUNT(s.seat_id) AS total_capacity,
    SUM(CASE WHEN s.status = 'booked' THEN 1 ELSE 0 END) AS booked_count,
    ROUND((SUM(CASE WHEN s.status = 'booked' THEN 1 ELSE 0 END) / COUNT(s.seat_id)) * 100, 1) AS occupancy_percent,
    COALESCE(SUM(b.total_amount), 0.00) AS total_gross_revenue
FROM events e
LEFT JOIN seats s ON e.event_id = s.event_id
LEFT JOIN bookings b ON e.event_id = b.event_id AND b.payment_status = 'completed'
GROUP BY e.event_id, e.title
ORDER BY occupancy_percent DESC;`}
        </pre>
      </div>

    </div>
  );
};
