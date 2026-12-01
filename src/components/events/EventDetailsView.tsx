import React from 'react';
import { Event, TicketTier } from '../../types/dbms';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Building2, 
  ShieldCheck, 
  Users, 
  ArrowLeft, 
  Sparkles, 
  ChevronRight,
  Armchair,
  CheckCircle2
} from 'lucide-react';

interface EventDetailsViewProps {
  event: Event;
  onBack: () => void;
  onProceedToSeating: () => void;
}

export const EventDetailsView: React.FC<EventDetailsViewProps> = ({
  event,
  onBack,
  onProceedToSeating
}) => {
  const formattedDate = new Date(event.event_date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top back navigation */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Events Catalog</span>
      </button>

      {/* Hero Banner Grid (Split 2-column or Hero header + Purchase module) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
        
        {/* Left: Event Media & Comprehensive Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
            <img
              src={event.image_url}
              alt={event.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="text-xs font-semibold tracking-wider uppercase text-violet-300 bg-slate-950/80 px-2.5 py-1 rounded inline-block mb-2">
                {event.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                {event.title}
              </h1>
            </div>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-900/60 border border-slate-800 rounded-xl">
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Date</span>
                <span className="text-xs font-medium text-white">{formattedDate}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Doors & Duration</span>
                <span className="text-xs font-medium text-white">{event.doors_open} · {event.duration}</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Building2 className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
              <div>
                <span className="block text-[11px] text-slate-400 uppercase tracking-wider">Venue Style</span>
                <span className="text-xs font-medium text-white">{event.venue?.layout_type || 'Arena'}</span>
              </div>
            </div>
          </div>

          {/* About Event */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-white">About the Event</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {event.description}
            </p>
            <p className="text-xs text-slate-400">
              Organized by <span className="text-slate-200 font-medium">{event.organizer}</span> in coordination with EventFlow DBMS Ticketing Authority.
            </p>
          </div>

          {/* Venue Infrastructure & Amenities */}
          {event.venue && (
            <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-xl space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-violet-400" />
                    {event.venue.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">{event.venue.address}, {event.venue.city}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Capacity</span>
                  <span className="text-sm font-bold font-mono text-violet-400 tabular-nums">
                    {event.venue.total_capacity.toLocaleString()} Attendees
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-300 mb-2">Venue Amenities & Features</h4>
                <div className="flex flex-wrap gap-2">
                  {event.venue.amenities.map(item => (
                    <span 
                      key={item} 
                      className="text-xs text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Interactive Seating Layout Preview Box */}
          <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Armchair className="w-4 h-4 text-violet-400" />
                Seating Layout Architecture
              </h3>
              <span className="text-xs text-emerald-400 font-mono">Live Availability Enabled</span>
            </div>

            {/* Stylized Section Map Illustration */}
            <div className="bg-[#070b16] rounded-xl p-5 border border-slate-800 text-center">
              <div className="w-48 mx-auto py-1.5 mb-6 bg-slate-800/80 border border-slate-700 rounded text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Performance Stage / Podium
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-xs">
                <div className="col-span-3 p-3 bg-violet-950/40 border border-violet-700/50 rounded-lg">
                  <span className="font-semibold text-violet-300 block">VIP Center Zone</span>
                  <span className="text-[11px] text-slate-400">Rows A - B · Premium Acoustics</span>
                </div>
                <div className="p-2.5 bg-indigo-950/40 border border-indigo-700/50 rounded-lg">
                  <span className="font-semibold text-indigo-300 block">Orchestra Left</span>
                  <span className="text-[10px] text-slate-400">Rows C - E</span>
                </div>
                <div className="p-2.5 bg-slate-800/40 border border-slate-700/50 rounded-lg flex items-center justify-center">
                  <span className="text-[10px] text-slate-500 font-mono">Center Aisle</span>
                </div>
                <div className="p-2.5 bg-indigo-950/40 border border-indigo-700/50 rounded-lg">
                  <span className="font-semibold text-indigo-300 block">Orchestra Right</span>
                  <span className="text-[10px] text-slate-400">Rows C - E</span>
                </div>
                <div className="col-span-3 p-3 bg-blue-950/30 border border-blue-700/40 rounded-lg">
                  <span className="font-semibold text-blue-300 block">Panoramic Balcony</span>
                  <span className="text-[11px] text-slate-400">Rows F - H · Tiered Sightlines</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right: Contiguous Purchase Module (Sticky on desktop) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs text-slate-400">Ticket Range</span>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums">
                  ${event.min_price} <span className="text-sm font-normal text-slate-400">to</span> ${event.max_price}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Instant Pass
                </span>
                <span className="text-[11px] text-slate-400">Zero Hidden Surcharges</span>
              </div>
            </div>

            {/* Pricing Tiers list */}
            <div className="mt-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Configured Seating Tiers ({event.tiers.length})
              </h3>

              {event.tiers.map((tier: TicketTier) => (
                <div 
                  key={tier.tier_id}
                  className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-violet-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-2.5 h-2.5 rounded-full" 
                        style={{ backgroundColor: tier.color }}
                      />
                      <span className="text-sm font-bold text-white">{tier.name}</span>
                    </div>
                    <span className="text-base font-bold font-mono text-violet-300 tabular-nums">
                      ${tier.price}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-normal pl-4.5">
                    {tier.description}
                  </p>
                  <div className="mt-2 text-[11px] text-slate-400 pl-4.5 flex items-center gap-2">
                    <span>{tier.available_seats} of {tier.total_seats} seats ready</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Primary Action Button */}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <button
                onClick={onProceedToSeating}
                className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl transition-all shadow-lg shadow-violet-900/30 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Select Your Seats</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="mt-3 flex items-center justify-center gap-2 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
                <span>Seats locked for 8 minutes once selected</span>
              </div>
            </div>

          </div>

          {/* Admission & Guarantee Note */}
          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 text-xs text-slate-400 space-y-1.5">
            <span className="font-semibold text-slate-300 block">Admission Policy</span>
            <p>
              Digital QR ticket passes are issued immediately upon confirmed checkout. Every ticket is unique and tied to the buyer's name. Duplicate entries are blocked at the turnstiles.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
