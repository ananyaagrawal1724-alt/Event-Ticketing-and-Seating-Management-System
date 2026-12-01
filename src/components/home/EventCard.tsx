import React from 'react';
import { Event } from '../../types/dbms';
import { MapPin, Calendar, Users, ArrowUpRight } from 'lucide-react';

interface EventCardProps {
  event: Event;
  onSelectEvent: (event: Event) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSelectEvent }) => {
  const formattedDate = new Date(event.event_date).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div 
      onClick={() => onSelectEvent(event)}
      className="group bg-slate-900/70 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/20 transition-all duration-200 flex flex-col cursor-pointer"
    >
      {/* Event Image Container (65% visual weight) */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        <img
          src={event.image_url}
          alt={event.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Unboxed subtle category kicker */}
        <div className="absolute top-3 left-3 text-xs font-semibold tracking-wider uppercase text-violet-300 bg-slate-950/70 backdrop-blur px-2.5 py-1 rounded">
          {event.category}
        </div>

        {/* Pricing badge */}
        <div className="absolute bottom-3 right-3 text-xs font-semibold bg-slate-900/90 backdrop-blur px-2.5 py-1 rounded border border-slate-700/60 text-white font-mono tabular-nums">
          From ${event.min_price}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Unboxed metadata row with typographic separators */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>{formattedDate}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{event.doors_open} Doors</span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors line-clamp-1 mb-2">
            {event.title}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
            {event.description}
          </p>
        </div>

        <div>
          {/* Venue & Location */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4 pb-4 border-b border-slate-800/80">
            <MapPin className="w-3.5 h-3.5 text-violet-400 shrink-0" />
            <span className="truncate">{event.venue?.name || 'Metropolis Arena'}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-400 shrink-0">{event.venue?.city}</span>
          </div>

          {/* Bottom Action strip */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400">
              <span className="font-mono font-medium text-violet-300 tabular-nums">
                {event.tiers.length}
              </span> Tiered Pricing Plans
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectEvent(event);
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 px-3.5 py-2 rounded-lg transition-colors shadow-sm"
            >
              <span>View & Select Seats</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
