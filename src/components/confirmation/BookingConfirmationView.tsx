import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Booking, Ticket } from '../../types/dbms';
import { 
  CheckCircle2, 
  Download, 
  Printer, 
  Calendar, 
  MapPin, 
  Clock, 
  Sparkles, 
  TicketCheck, 
  ArrowRight,
  ShieldCheck,
  User,
  Share2
} from 'lucide-react';

interface BookingConfirmationViewProps {
  booking: Booking;
  tickets: Ticket[];
  onGoToScanner: (ticketRef?: string) => void;
  onGoHome: () => void;
}

// Authentic SVG QR Code Matrix generator for visual fidelity
const SvgQrCode: React.FC<{ value: string; size?: number }> = ({ value, size = 130 }) => {
  // Deterministic 21x21 pattern generation based on hash of string
  const gridSize = 21;
  const hash = value.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const cells: boolean[][] = [];
  for (let r = 0; r < gridSize; r++) {
    cells[r] = [];
    for (let c = 0; c < gridSize; c++) {
      // Corner detection patterns (7x7)
      const isTopLeft = r < 7 && c < 7;
      const isTopRight = r < 7 && c >= gridSize - 7;
      const isBottomLeft = r >= gridSize - 7 && c < 7;
      
      if (isTopLeft || isTopRight || isBottomLeft) {
        // Standard QR anchor box borders & centers
        const localR = isBottomLeft ? r - (gridSize - 7) : r;
        const localC = isTopRight ? c - (gridSize - 7) : c;
        if (localR === 0 || localR === 6 || localC === 0 || localC === 6) {
          cells[r][c] = true;
        } else if (localR >= 2 && localR <= 4 && localC >= 2 && localC <= 4) {
          cells[r][c] = true;
        } else {
          cells[r][c] = false;
        }
      } else {
        // Pseudo data bits derived deterministically
        const bit = ((r * 13 + c * 7 + hash) % 3 === 0) || ((r + c + hash) % 5 === 0);
        cells[r][c] = bit;
      }
    }
  }

  const cellSize = size / gridSize;

  return (
    <div className="bg-white p-2.5 rounded-xl inline-block shadow-md">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <rect width={size} height={size} fill="#ffffff" />
        {cells.map((row, r) =>
          row.map((active, c) =>
            active ? (
              <rect
                key={`${r}-${c}`}
                x={c * cellSize}
                y={r * cellSize}
                width={cellSize}
                height={cellSize}
                fill="#090d1a"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};

export const BookingConfirmationView: React.FC<BookingConfirmationViewProps> = ({
  booking,
  tickets,
  onGoToScanner,
  onGoHome
}) => {
  useEffect(() => {
    // Fire celebratory confetti on mount
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Success Notification Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-950/80 border border-emerald-500/80 text-emerald-400 mb-2 shadow-lg shadow-emerald-950/50">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Booking Confirmed & Seats Locked!
        </h1>
        <p className="text-sm text-slate-300">
          Confirmation Code: <span className="font-mono font-bold text-violet-400">{booking.booking_ref}</span> · Digital passes issued to <span className="text-slate-200 font-medium">{booking.customer_email}</span>
        </p>
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700/80 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Print / Save PDF</span>
        </button>

        <button
          onClick={() => onGoToScanner(tickets[0]?.ticket_ref)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-violet-900/30 transition-colors flex items-center gap-2 cursor-pointer"
        >
          <TicketCheck className="w-3.5 h-3.5" />
          <span>Test Gate Scanner With This Ticket</span>
        </button>

        <button
          onClick={onGoHome}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800 transition-colors cursor-pointer"
        >
          Explore More Events
        </button>
      </div>

      {/* Digital Tickets Pass Display (Renders high-fidelity pass for each ticket) */}
      <div className="space-y-6">
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span className="font-semibold text-slate-300 uppercase tracking-wider">
            Issued Digital Passes ({tickets.length})
          </span>
          <span className="font-mono">Gate Turnstile Verified · MySQL 8.0</span>
        </div>

        {tickets.map((ticket, idx) => (
          <div
            key={ticket.ticket_id}
            className="relative bg-gradient-to-r from-slate-900 via-slate-900 to-[#0e1428] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl shadow-violet-950/20"
          >
            {/* Boarding Pass Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              
              {/* Main Ticket Area (8 cols) */}
              <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-violet-950/60 border border-violet-700/60 text-violet-300 text-[11px] font-mono uppercase tracking-wider mb-2">
                        <Sparkles className="w-3 h-3 text-violet-400" />
                        <span>Official Digital Admission Pass #{idx + 1}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-white leading-tight">
                        {ticket.event_title}
                      </h2>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-mono">STATUS</span>
                      <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded font-mono">
                        {ticket.status === 'checked_in' ? 'CHECKED IN' : 'ACTIVE / VALID'}
                      </span>
                    </div>
                  </div>

                  {/* Metadata Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Venue</span>
                      <span className="font-semibold text-slate-200">{ticket.venue_name}</span>
                    </div>

                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Date & Time</span>
                      <span className="font-semibold text-slate-200">
                        {new Date(ticket.event_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Attendee</span>
                      <span className="font-semibold text-slate-200 flex items-center gap-1">
                        <User className="w-3 h-3 text-violet-400" />
                        {ticket.customer_name}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Seat Allocation Badge */}
                <div className="p-4 bg-slate-950/70 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">
                      CONFIRMED SEATING ASSIGNMENT
                    </span>
                    <span className="text-lg sm:text-xl font-black text-violet-300">
                      {ticket.seat_label}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-mono">TIER</span>
                    <span className="text-xs font-bold text-white bg-slate-800 px-2.5 py-1 rounded">
                      {ticket.tier_name}
                    </span>
                  </div>
                </div>

                {/* Turnstile Security Disclaimer */}
                <div className="flex items-center gap-2 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>Present this screen or printed voucher at turnstiles. One scan per pass enforced.</span>
                </div>
              </div>

              {/* Perforation Cut Line (Desktop) */}
              <div className="hidden md:flex flex-col items-center justify-between py-4 relative">
                <div className="w-5 h-5 rounded-full bg-[#090d1a] -mt-6"></div>
                <div className="w-0.5 h-full border-r-2 border-dashed border-slate-700/60 my-2"></div>
                <div className="w-5 h-5 rounded-full bg-[#090d1a] -mb-6"></div>
              </div>

              {/* Right: QR Code & Verification Stub (4 cols) */}
              <div className="md:col-span-4 bg-slate-950/90 p-6 sm:p-8 flex flex-col items-center justify-between text-center border-t md:border-t-0 md:border-l border-slate-800 space-y-4">
                <div className="space-y-1">
                  <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">
                    GATE SCANNER QR
                  </span>
                  <div className="mt-2">
                    <SvgQrCode value={ticket.qr_data} size={140} />
                  </div>
                </div>

                <div className="space-y-1 font-mono">
                  <span className="text-[10px] text-slate-400 uppercase block tracking-wider">
                    TICKET REFERENCE
                  </span>
                  <span className="text-sm font-bold text-white bg-slate-900 border border-slate-700 px-3 py-1 rounded-md block">
                    {ticket.ticket_ref}
                  </span>
                </div>

                {/* Simulated Barcode graphic */}
                <div className="w-full pt-2">
                  <div className="h-6 flex items-center justify-center gap-1 opacity-60">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-full bg-slate-300 ${
                          i % 3 === 0 ? 'w-1' : i % 5 === 0 ? 'w-1.5' : 'w-0.5'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono tracking-widest mt-1 block">
                    {ticket.booking_ref}
                  </span>
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
