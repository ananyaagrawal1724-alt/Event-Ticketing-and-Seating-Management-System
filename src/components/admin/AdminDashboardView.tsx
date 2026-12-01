import React, { useState } from 'react';
import { Event, Venue, Booking, TicketTier, Seat } from '../../types/dbms';
import { db } from '../../data/mockDatabase';
import { MYSQL_SCHEMA_SQL, DBMS_RELATIONSHIPS } from '../../data/mysqlSchema';
import { 
  Calendar, 
  Building2, 
  Armchair, 
  Receipt, 
  DollarSign, 
  Database, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Check, 
  X, 
  AlertCircle,
  Copy,
  ChevronDown
} from 'lucide-react';

interface AdminDashboardViewProps {
  events: Event[];
  venues: Venue[];
  bookings: Booking[];
  onRefreshData: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  events,
  venues,
  bookings,
  onRefreshData
}) => {
  const [activeTab, setActiveTab] = useState<'events' | 'seats' | 'bookings' | 'pricing' | 'schema'>('events');
  const [searchBookingQuery, setSearchBookingQuery] = useState('');
  
  // Create Event Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<'Concerts' | 'Conferences' | 'Theater' | 'Esports'>('Concerts');
  const [newVenueId, setNewVenueId] = useState(venues[0]?.venue_id || 'ven-01');
  const [newDate, setNewDate] = useState('2026-12-24T19:00:00Z');
  const [newDoors, setNewDoors] = useState('18:00');
  const [newOrganizer, setNewOrganizer] = useState('Campus Cultural Society');
  const [newVipPrice, setNewVipPrice] = useState(180);
  const [newGenPrice, setNewGenPrice] = useState(60);

  // Seat Management selected event
  const [selectedSeatEventId, setSelectedSeatEventId] = useState<string>(events[0]?.event_id || '');

  // Schema copy notification
  const [copiedSql, setCopiedSql] = useState(false);

  const handleCopySql = () => {
    navigator.clipboard.writeText(MYSQL_SCHEMA_SQL);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    db.createEvent({
      title: newTitle,
      venue_id: newVenueId,
      category: newCategory,
      description: `Official ${newCategory.toLowerCase()} presented at the premier venue. Fully synced with MySQL relational tables.`,
      event_date: newDate,
      doors_open: newDoors,
      duration: '2h 30m',
      organizer: newOrganizer,
      image_url: events[0]?.image_url || '',
      featured: false,
      min_price: newGenPrice,
      max_price: newVipPrice,
      status: 'published',
      tiers: [
        {
          name: 'VIP Front Tier',
          price: Number(newVipPrice),
          description: 'Premium front row admission',
          color: '#8b5cf6',
          total_seats: 24,
          available_seats: 24
        },
        {
          name: 'General Admission Tier',
          price: Number(newGenPrice),
          description: 'Standard tiered hall seating',
          color: '#3b82f6',
          total_seats: 42,
          available_seats: 42
        }
      ]
    });

    setIsCreateModalOpen(false);
    setNewTitle('');
    onRefreshData();
  };

  const handleToggleEventStatus = (eventId: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';
    db.updateEventStatus(eventId, nextStatus);
    onRefreshData();
  };

  const handleUpdatePrice = (eventId: string, tierId: string, currentPrice: number, delta: number) => {
    const nextPrice = Math.max(10, currentPrice + delta);
    db.updateTierPrice(eventId, tierId, nextPrice);
    onRefreshData();
  };

  const handleSeatStatusChange = (eventId: string, seatId: string, status: 'available' | 'held' | 'booked') => {
    db.toggleSeatAdminStatus(eventId, seatId, status);
    onRefreshData();
  };

  const filteredBookings = bookings.filter(b => 
    b.booking_ref.toLowerCase().includes(searchBookingQuery.toLowerCase()) ||
    b.customer_name.toLowerCase().includes(searchBookingQuery.toLowerCase()) ||
    b.customer_email.toLowerCase().includes(searchBookingQuery.toLowerCase())
  );

  const eventSeats = selectedSeatEventId ? db.getSeatsForEvent(selectedSeatEventId) : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono uppercase tracking-wider text-violet-400">
              Admin & Database Console
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-xs text-slate-400 font-mono">DBMS Relational Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            EventFlow Management Console
          </h1>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-violet-900/30 transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Event</span>
        </button>
      </div>

      {/* Navigation Tabs (5 clean sections) */}
      <div className="flex items-center gap-2 border-b border-slate-800 overflow-x-auto pb-1 text-xs font-medium">
        <button
          onClick={() => setActiveTab('events')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'events'
              ? 'text-white border-b-2 border-violet-500 bg-slate-900/60 font-semibold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Calendar className="w-4 h-4 text-violet-400" />
          <span>Events Catalog ({events.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('seats')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'seats'
              ? 'text-white border-b-2 border-violet-500 bg-slate-900/60 font-semibold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Armchair className="w-4 h-4 text-violet-400" />
          <span>Seat Status Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'bookings'
              ? 'text-white border-b-2 border-violet-500 bg-slate-900/60 font-semibold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Receipt className="w-4 h-4 text-violet-400" />
          <span>Bookings & Ledger ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('pricing')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'pricing'
              ? 'text-white border-b-2 border-violet-500 bg-slate-900/60 font-semibold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <DollarSign className="w-4 h-4 text-violet-400" />
          <span>Dynamic Pricing Tiers</span>
        </button>

        <button
          onClick={() => setActiveTab('schema')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg transition-colors whitespace-nowrap cursor-pointer ${
            activeTab === 'schema'
              ? 'text-white border-b-2 border-violet-500 bg-slate-900/60 font-semibold'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Database className="w-4 h-4 text-violet-400" />
          <span>MySQL Relational Schema (DBMS)</span>
        </button>
      </div>

      {/* Tab 1: Events Management */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                  <tr>
                    <th className="py-3.5 px-4">Event & Category</th>
                    <th className="py-3.5 px-4">Venue & City</th>
                    <th className="py-3.5 px-4">Date & Time</th>
                    <th className="py-3.5 px-4">Pricing Range</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {events.map(evt => (
                    <tr key={evt.event_id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-4">
                        <div className="font-bold text-white text-sm">{evt.title}</div>
                        <div className="text-slate-400 text-[11px]">{evt.category} · by {evt.organizer}</div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="text-slate-200">{evt.venue?.name}</div>
                        <div className="text-slate-400 text-[11px]">{evt.venue?.city}</div>
                      </td>
                      <td className="py-4 px-4 font-mono text-[11px]">
                        <div>{new Date(evt.event_date).toLocaleDateString()}</div>
                        <div className="text-slate-400">Doors {evt.doors_open}</div>
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums text-violet-300 font-semibold">
                        ${evt.min_price} - ${evt.max_price}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                          evt.status === 'published' 
                            ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/60'
                            : 'bg-amber-950/60 text-amber-400 border border-amber-800/60'
                        }`}>
                          {evt.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => handleToggleEventStatus(evt.event_id, evt.status)}
                          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
                        >
                          {evt.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Seat Status Matrix */}
      {activeTab === 'seats' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold text-slate-300">Select Event:</label>
              <select
                value={selectedSeatEventId}
                onChange={(e) => setSelectedSeatEventId(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-violet-500 cursor-pointer"
              >
                {events.map(e => (
                  <option key={e.event_id} value={e.event_id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="text-xs text-slate-400">
              Click any seat below to cycle status between: <strong className="text-emerald-400">Available</strong> → <strong className="text-amber-400">Held</strong> → <strong className="text-slate-400">Booked</strong>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white">Live Seat State Inspector</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {eventSeats.map(seat => {
                const nextStatus: 'available' | 'held' | 'booked' = 
                  seat.status === 'available' ? 'held' : seat.status === 'held' ? 'booked' : 'available';

                return (
                  <button
                    key={seat.seat_id}
                    onClick={() => handleSeatStatusChange(selectedSeatEventId, seat.seat_id, nextStatus)}
                    className={`p-2 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                      seat.status === 'available'
                        ? 'border-emerald-600/60 bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/40'
                        : seat.status === 'held'
                        ? 'border-amber-600/60 bg-amber-950/40 text-amber-300 hover:bg-amber-900/40'
                        : 'border-slate-700 bg-slate-800/80 text-slate-400 line-through'
                    }`}
                  >
                    <div className="font-mono font-bold">
                      {seat.row_letter}{seat.seat_number}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {seat.section}
                    </div>
                    <div className="text-[10px] uppercase font-mono mt-1 font-semibold">
                      {seat.status}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Bookings & Transactions */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchBookingQuery}
              onChange={(e) => setSearchBookingQuery(e.target.value)}
              placeholder="Search reference (EF-...), name, email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-950/80 text-slate-400 uppercase tracking-wider font-mono border-b border-slate-800">
                  <tr>
                    <th className="py-3.5 px-4">Booking Ref</th>
                    <th className="py-3.5 px-4">Customer Details</th>
                    <th className="py-3.5 px-4">Seats Allocated</th>
                    <th className="py-3.5 px-4">Total Amount</th>
                    <th className="py-3.5 px-4">Payment Method</th>
                    <th className="py-3.5 px-4">Timestamp</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredBookings.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        No bookings matching query.
                      </td>
                    </tr>
                  ) : (
                    filteredBookings.map(b => (
                      <tr key={b.booking_id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-4 px-4 font-mono font-bold text-violet-400">
                          {b.booking_ref}
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-white">{b.customer_name}</div>
                          <div className="text-slate-400 text-[11px]">{b.customer_email}</div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex flex-wrap gap-1">
                            {b.seats.map((s, idx) => (
                              <span key={idx} className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px] font-mono text-slate-300">
                                {s.row_letter}{s.seat_number}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono font-bold text-white tabular-nums">
                          ${b.total_amount.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 font-mono uppercase text-[11px] text-slate-400">
                          {b.payment_method}
                        </td>
                        <td className="py-4 px-4 font-mono text-[11px] text-slate-400">
                          {new Date(b.booking_time).toLocaleString()}
                        </td>
                        <td className="py-4 px-4">
                          <span className="bg-emerald-950/60 text-emerald-400 border border-emerald-800/80 px-2 py-0.5 rounded text-[10px] font-mono uppercase">
                            {b.payment_status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Dynamic Pricing Tiers */}
      {activeTab === 'pricing' && (
        <div className="space-y-6">
          <p className="text-xs text-slate-400">
            Modify ticket tier base prices. Changes immediately recalculate seats and reflect in the ticket checkout calculations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map(evt => (
              <div key={evt.event_id} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                <div className="pb-3 border-b border-slate-800">
                  <h3 className="font-bold text-white text-sm">{evt.title}</h3>
                  <span className="text-xs text-slate-400">{evt.venue?.name}</span>
                </div>

                <div className="space-y-3">
                  {evt.tiers.map(tier => (
                    <div key={tier.tier_id} className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-white block">{tier.name}</span>
                        <span className="text-[11px] text-slate-400">{tier.total_seats} seats quota</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdatePrice(evt.event_id, tier.tier_id, tier.price, -10)}
                          className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono flex items-center justify-center font-bold"
                        >
                          -
                        </button>
                        <span className="w-14 text-center font-mono font-bold text-sm text-violet-300 tabular-nums">
                          ${tier.price}
                        </span>
                        <button
                          onClick={() => handleUpdatePrice(evt.event_id, tier.tier_id, tier.price, 10)}
                          className="w-7 h-7 rounded bg-slate-800 hover:bg-slate-700 text-white font-mono flex items-center justify-center font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: MySQL Relational Schema (DBMS Academic Presentation) */}
      {activeTab === 'schema' && (
        <div className="space-y-6">
          
          {/* Relational Mapping Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-xs font-mono text-violet-400 uppercase tracking-wider block mb-1">Normalization</span>
              <h4 className="text-base font-bold text-white">3NF & BCNF Compliant</h4>
              <p className="text-xs text-slate-400 mt-1">Zero transitive functional dependencies across venue, seat, and transaction tables.</p>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">Concurrency</span>
              <h4 className="text-base font-bold text-white">Pessimistic Locking</h4>
              <p className="text-xs text-slate-400 mt-1">`SELECT ... FOR UPDATE` prevents double-booking race condition during seat hold.</p>
            </div>

            <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider block mb-1">Turnstile Security</span>
              <h4 className="text-base font-bold text-white">Unique Hash & Audit Log</h4>
              <p className="text-xs text-slate-400 mt-1">Strict status transition: `active` → `checked_in`. Second attempt logs duplicate breach.</p>
            </div>
          </div>

          {/* Relational Table Relationships */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-violet-400" />
              <span>Entity Relationship Cardinalities (MySQL Foreign Keys)</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {DBMS_RELATIONSHIPS.map((rel, idx) => (
                <div key={idx} className="p-3 bg-slate-950/70 border border-slate-800 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-mono text-violet-300 font-bold">{rel.from}</span>
                    <span className="mx-2 text-slate-500 font-mono">──{rel.relation}──▶</span>
                    <span className="font-mono text-indigo-300 font-bold">{rel.to}</span>
                    <p className="text-[11px] text-slate-400 mt-1">{rel.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Raw DDL Script Box with Copy Action */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold font-mono text-slate-200 uppercase tracking-wider">
                  MySQL 8.0 InnoDB DDL Script
                </h4>
                <p className="text-[11px] text-slate-400">Complete SQL schema script ready for MySQL Workbench / phpMyAdmin execution.</p>
              </div>

              <button
                onClick={handleCopySql}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSql ? 'Copied to Clipboard' : 'Copy SQL Script'}</span>
              </button>
            </div>

            <pre className="p-4 bg-[#050811] border border-slate-800/80 rounded-xl text-slate-300 font-mono text-[11px] overflow-x-auto max-h-[360px] leading-relaxed">
              {MYSQL_SCHEMA_SQL}
            </pre>
          </div>

        </div>
      )}

      {/* Modal: Publish New Event */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">Create & Publish New Event</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. AI & Distributed Systems Summit 2026"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
                  >
                    <option value="Concerts">Concerts</option>
                    <option value="Conferences">Conferences</option>
                    <option value="Theater">Theater</option>
                    <option value="Esports">Esports</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Venue (Foreign Key)</label>
                  <select
                    value={newVenueId}
                    onChange={(e) => setNewVenueId(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
                  >
                    {venues.map(v => (
                      <option key={v.venue_id} value={v.venue_id}>
                        {v.name} ({v.city})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Date & Time</label>
                  <input
                    type="text"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Doors Open</label>
                  <input
                    type="text"
                    value={newDoors}
                    onChange={(e) => setNewDoors(e.target.value)}
                    placeholder="18:30"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">VIP Tier Base Price ($)</label>
                  <input
                    type="number"
                    value={newVipPrice}
                    onChange={(e) => setNewVipPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">General Tier Base Price ($)</label>
                  <input
                    type="number"
                    value={newGenPrice}
                    onChange={(e) => setNewGenPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-lg shadow-md transition-colors"
                >
                  Commit & Generate Seating
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
