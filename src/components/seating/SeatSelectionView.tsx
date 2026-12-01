import React, { useState, useEffect } from 'react';
import { Event, Seat, SeatStatus } from '../../types/dbms';
import { 
  ArrowLeft, 
  Clock, 
  Trash2, 
  ShieldCheck, 
  Info, 
  Check, 
  X, 
  AlertCircle,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface SeatSelectionViewProps {
  event: Event;
  seats: Seat[];
  selectedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
  onClearSelectedSeats: () => void;
  onProceedToCheckout: () => void;
  onBack: () => void;
}

export const SeatSelectionView: React.FC<SeatSelectionViewProps> = ({
  event,
  seats,
  selectedSeatIds,
  onToggleSeat,
  onClearSelectedSeats,
  onProceedToCheckout,
  onBack
}) => {
  const [activeSection, setActiveSection] = useState<string>('all');
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(480); // 8 minutes hold

  // Timer countdown for held seats
  useEffect(() => {
    if (selectedSeatIds.length === 0) {
      setRemainingSeconds(480);
      return;
    }

    const interval = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          onClearSelectedSeats();
          return 480;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedSeatIds.length, onClearSelectedSeats]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Group seats by sections and rows
  const sections = Array.from(new Set(seats.map(s => s.section)));
  const filteredSeats = activeSection === 'all' 
    ? seats 
    : seats.filter(s => s.section === activeSection);

  // Selected seats objects
  const selectedSeatObjects = seats.filter(s => selectedSeatIds.includes(s.seat_id));
  const subtotal = selectedSeatObjects.reduce((acc, s) => acc + s.price, 0);
  const facilityFee = selectedSeatObjects.length > 0 ? 5.00 : 0;
  const grandTotal = subtotal + facilityFee;

  // Count states for legend
  const availableCount = seats.filter(s => s.status === 'available' && !selectedSeatIds.includes(s.seat_id)).length;
  const selectedCount = selectedSeatIds.length;
  const heldCount = seats.filter(s => s.status === 'held' && !selectedSeatIds.includes(s.seat_id)).length;
  const bookedCount = seats.filter(s => s.status === 'booked').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Top Navigation & Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-2 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Event Details</span>
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span>Seat Reservation Map</span>
            <span className="text-xs font-normal text-slate-400">· {event.title}</span>
          </h1>
        </div>

        {/* Hold Countdown Timer */}
        {selectedSeatIds.length > 0 && (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-950/40 border border-amber-600/50 text-amber-300 text-xs font-mono">
            <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Hold expires in: <strong className="font-bold text-amber-200">{formatTimer(remainingSeconds)}</strong></span>
          </div>
        )}
      </div>

      {/* Main Seating Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
        
        {/* Left: Interactive Canvas & Section Selector (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Section Filter Control Buttons */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto max-w-full">
              <button
                onClick={() => setActiveSection('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeSection === 'all'
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Full Venue View
              </button>
              {sections.map(sec => (
                <button
                  key={sec}
                  onClick={() => setActiveSection(sec)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    activeSection === sec
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-400 font-mono">
              Hover over seats to preview price & tier
            </div>
          </div>

          {/* Seating Legend Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs">
            {/* Available */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md border border-emerald-500/80 bg-emerald-950/40 flex items-center justify-center text-[10px] text-emerald-400 font-bold font-mono">
                ✓
              </div>
              <div>
                <span className="text-slate-200 font-medium block">Available</span>
                <span className="text-[11px] text-slate-400 font-mono tabular-nums">{availableCount} seats</span>
              </div>
            </div>

            {/* Selected */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-violet-600 text-white flex items-center justify-center text-[10px] font-bold shadow-sm shadow-violet-500/50">
                ★
              </div>
              <div>
                <span className="text-violet-300 font-medium block">Selected</span>
                <span className="text-[11px] text-slate-400 font-mono tabular-nums">{selectedCount} seats</span>
              </div>
            </div>

            {/* Held */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md border border-amber-500 bg-amber-950/60 flex items-center justify-center text-[10px] text-amber-400 font-bold">
                ⌛
              </div>
              <div>
                <span className="text-amber-300 font-medium block">Held / In Cart</span>
                <span className="text-[11px] text-slate-400 font-mono tabular-nums">{heldCount} seats</span>
              </div>
            </div>

            {/* Booked */}
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-md bg-slate-800 border border-slate-700/60 text-slate-600 flex items-center justify-center text-[10px] font-bold">
                ✕
              </div>
              <div>
                <span className="text-slate-400 font-medium block">Booked / Sold</span>
                <span className="text-[11px] text-slate-400 font-mono tabular-nums">{bookedCount} seats</span>
              </div>
            </div>
          </div>

          {/* Interactive Seating Layout Canvas */}
          <div className="relative bg-[#060a15] border border-slate-800 rounded-2xl p-6 sm:p-8 overflow-x-auto shadow-inner">
            
            {/* Stage Indicator Bar */}
            <div className="max-w-md mx-auto mb-10 text-center">
              <div className="relative py-2.5 px-6 rounded-lg bg-gradient-to-r from-violet-950/60 via-slate-800 to-violet-950/60 border border-slate-700/80 shadow-md">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
                  STAGE / PERFORMANCE AREA
                </span>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-violet-500/60 rounded-full blur-[1px]"></div>
              </div>
              <span className="text-[10px] text-slate-400 block mt-1.5 uppercase tracking-wider">
                Audience Facing Stage
              </span>
            </div>

            {/* Sections Display */}
            <div className="space-y-8 min-w-[560px]">
              {(activeSection === 'all' ? sections : [activeSection]).map(secName => {
                const sectionSeats = seats.filter(s => s.section === secName);
                const rows = Array.from(new Set(sectionSeats.map(s => s.row_letter)));

                return (
                  <div key={secName} className="space-y-2">
                    <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/80 text-xs">
                      <span className="font-bold text-slate-300 uppercase tracking-wider">
                        {secName}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {sectionSeats.filter(s => s.status === 'available').length} available
                      </span>
                    </div>

                    <div className="space-y-2 pt-2">
                      {rows.map(rowLetter => {
                        const rowSeats = sectionSeats.filter(s => s.row_letter === rowLetter);

                        return (
                          <div key={rowLetter} className="flex items-center justify-center gap-2">
                            {/* Row Identifier Left */}
                            <span className="w-5 text-right font-mono text-xs font-bold text-slate-400">
                              {rowLetter}
                            </span>

                            {/* Seats in Row */}
                            <div className="flex items-center gap-1.5 flex-wrap justify-center">
                              {rowSeats.map(seat => {
                                const isSelected = selectedSeatIds.includes(seat.seat_id);
                                const isHeld = seat.status === 'held' && !isSelected;
                                const isBooked = seat.status === 'booked';
                                const isAvailable = seat.status === 'available' || isSelected;

                                return (
                                  <button
                                    key={seat.seat_id}
                                    disabled={!isAvailable}
                                    onClick={() => onToggleSeat(seat.seat_id)}
                                    onMouseEnter={() => setHoveredSeat(seat)}
                                    onMouseLeave={() => setHoveredSeat(null)}
                                    title={`Row ${seat.row_letter}, Seat ${seat.seat_number} - $${seat.price}`}
                                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg text-xs font-mono font-medium transition-all duration-150 flex items-center justify-center cursor-pointer select-none ${
                                      isSelected
                                        ? 'bg-violet-600 text-white font-bold ring-2 ring-violet-400 ring-offset-2 ring-offset-[#060a15] scale-110 shadow-lg shadow-violet-600/40 z-10'
                                        : isHeld
                                        ? 'bg-amber-950/40 border border-amber-600/60 text-amber-400 cursor-not-allowed opacity-80'
                                        : isBooked
                                        ? 'bg-slate-800/70 border border-slate-700/40 text-slate-600 cursor-not-allowed line-through'
                                        : 'bg-slate-900 border border-emerald-500/60 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-950/40 hover:scale-105'
                                    }`}
                                  >
                                    {seat.seat_number}
                                  </button>
                                );
                              })}
                            </div>

                            {/* Row Identifier Right */}
                            <span className="w-5 text-left font-mono text-xs font-bold text-slate-400">
                              {rowLetter}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hovered Seat Tooltip Preview */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-violet-400" />
                {hoveredSeat ? (
                  <span>
                    Inspecting: <strong className="text-white">{hoveredSeat.section}</strong> · Row <strong className="text-white">{hoveredSeat.row_letter}</strong>, Seat <strong className="text-white">{hoveredSeat.seat_number}</strong>
                    <span className="mx-2 text-slate-400">|</span>
                    Price: <strong className="text-violet-300 font-mono">${hoveredSeat.price}</strong>
                    <span className="mx-2 text-slate-400">|</span>
                    Status: <span className="uppercase font-semibold">{hoveredSeat.status}</span>
                  </span>
                ) : (
                  <span>Click an available green seat to lock and reserve</span>
                )}
              </div>

              <div className="text-[11px] font-mono text-slate-400">
                MySQL Row Lock Simulation
              </div>
            </div>

          </div>

        </div>

        {/* Right: Selected Seats Cart & Purchase Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                Selected Seats ({selectedSeatIds.length})
              </h2>
              {selectedSeatIds.length > 0 && (
                <button
                  onClick={onClearSelectedSeats}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {/* Selected seats list */}
            <div className="py-4 space-y-2.5 max-h-[260px] overflow-y-auto">
              {selectedSeatObjects.length === 0 ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  <p>No seats selected yet.</p>
                  <p className="mt-1 text-slate-400">Click on available green seats on the map to begin.</p>
                </div>
              ) : (
                selectedSeatObjects.map(seat => (
                  <div
                    key={seat.seat_id}
                    className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">
                        {seat.section} · Row {seat.row_letter}, Seat {seat.seat_number}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Tier Price
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-violet-300 tabular-nums">
                        ${seat.price}
                      </span>
                      <button
                        onClick={() => onToggleSeat(seat.seat_id)}
                        className="text-slate-400 hover:text-rose-400 transition-colors p-1"
                        title="Remove seat"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Financial Ledger Calculation */}
            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Seats Subtotal</span>
                <span className="font-mono text-slate-200 tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Venue Facility & Booking Fee</span>
                <span className="font-mono text-slate-200 tabular-nums">
                  {selectedSeatObjects.length > 0 ? `$${facilityFee.toFixed(2)}` : '$0.00'}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm font-bold text-white pt-2 border-t border-slate-800/80">
                <span>Grand Total</span>
                <span className="font-mono text-violet-300 tabular-nums">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Primary Action Button */}
            <div className="mt-5">
              <button
                disabled={selectedSeatObjects.length === 0}
                onClick={onProceedToCheckout}
                className={`w-full py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-lg ${
                  selectedSeatObjects.length > 0
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-violet-900/40 cursor-pointer'
                    : 'bg-slate-800 text-slate-400 cursor-not-allowed border border-slate-700/50'
                }`}
              >
                <span>Proceed to Checkout</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Reservation Guarantee Note */}
            <div className="mt-4 p-3 bg-slate-950/50 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
              <p>
                Selected seats are temporarily held under your session to prevent duplicate bookings across concurrent users.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
