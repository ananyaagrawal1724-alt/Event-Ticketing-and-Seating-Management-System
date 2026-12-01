import React, { useState, useEffect } from 'react';
import { db } from './data/mockDatabase';
import { ActivePage, Event, Seat, Booking, Ticket } from './types/dbms';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { EventCard } from './components/home/EventCard';
import { EventDetailsView } from './components/events/EventDetailsView';
import { SeatSelectionView } from './components/seating/SeatSelectionView';
import { CheckoutView } from './components/checkout/CheckoutView';
import { BookingConfirmationView } from './components/confirmation/BookingConfirmationView';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { TicketValidationView } from './components/validation/TicketValidationView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { DbmsNoticeModal } from './components/common/DbmsNoticeModal';
import { Sparkles, Calendar, Database, ShieldCheck, ArrowRight } from 'lucide-react';

export default function App() {
  // Navigation & Page State
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [events, setEvents] = useState<Event[]>(db.getEvents());
  const [venues, setVenues] = useState(db.getVenues());
  const [bookings, setBookings] = useState(db.getBookings());

  // Active Event Context
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(events[0] || null);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);

  // Confirmed Transaction State
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [confirmedTickets, setConfirmedTickets] = useState<Ticket[]>([]);

  // Gate Scanner initial reference
  const [scannerPreloadedRef, setScannerPreloadedRef] = useState<string>('');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('All Cities');

  // DBMS Schema Modal
  const [isDbmsModalOpen, setIsDbmsModalOpen] = useState(false);

  // Sync data whenever admin changes something
  const refreshDatabaseData = () => {
    setEvents([...db.getEvents()]);
    setVenues([...db.getVenues()]);
    setBookings([...db.getBookings()]);
    if (selectedEvent) {
      const refreshed = db.getEventById(selectedEvent.event_id);
      if (refreshed) setSelectedEvent(refreshed);
    }
  };

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  // Handlers
  const handleSelectEvent = (event: Event) => {
    setSelectedEvent(event);
    setSelectedSeatIds([]);
    setActivePage('event-details');
  };

  const handleProceedToSeating = () => {
    setActivePage('seat-selection');
  };

  const handleToggleSeat = (seatId: string) => {
    if (selectedSeatIds.includes(seatId)) {
      setSelectedSeatIds(prev => prev.filter(id => id !== seatId));
      if (selectedEvent) {
        db.releaseSeats(selectedEvent.event_id, [seatId]);
      }
    } else {
      if (selectedEvent) {
        const holdResult = db.holdSeats(selectedEvent.event_id, [seatId]);
        if (holdResult.success) {
          setSelectedSeatIds(prev => [...prev, seatId]);
        }
      }
    }
  };

  const handleClearSelectedSeats = () => {
    if (selectedEvent && selectedSeatIds.length > 0) {
      db.releaseSeats(selectedEvent.event_id, selectedSeatIds);
    }
    setSelectedSeatIds([]);
  };

  const handleProceedToCheckout = () => {
    if (selectedSeatIds.length > 0) {
      setActivePage('checkout');
    }
  };

  const handleCompleteBooking = (customerData: {
    name: string;
    email: string;
    phone: string;
    paymentMethod: 'card' | 'upi' | 'student_id';
  }) => {
    if (!selectedEvent || selectedSeatIds.length === 0) return;

    const outcome = db.processBooking({
      eventId: selectedEvent.event_id,
      seatIds: selectedSeatIds,
      customerName: customerData.name,
      customerEmail: customerData.email,
      customerPhone: customerData.phone,
      paymentMethod: customerData.paymentMethod
    });

    if (outcome.success && outcome.booking && outcome.tickets) {
      setConfirmedBooking(outcome.booking);
      setConfirmedTickets(outcome.tickets);
      setSelectedSeatIds([]);
      refreshDatabaseData();
      setActivePage('confirmation');
    }
  };

  const handleGoToScannerWithTicket = (ticketRef?: string) => {
    if (ticketRef) {
      setScannerPreloadedRef(ticketRef);
    }
    setActivePage('validation');
  };

  // Filter events for Home view
  const filteredEvents = events.filter(evt => {
    const matchesSearch = 
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.venue?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.organizer.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || evt.category === selectedCategory;
    const matchesCity = selectedCity === 'All Cities' || evt.venue?.city === selectedCity;

    return matchesSearch && matchesCategory && matchesCity;
  });

  const featuredEvents = events.filter(e => e.featured);

  // Available seats for selected event
  const currentEventSeats: Seat[] = selectedEvent 
    ? db.getSeatsForEvent(selectedEvent.event_id) 
    : [];

  const selectedSeatObjects = currentEventSeats.filter(s => selectedSeatIds.includes(s.seat_id));

  return (
    <div className="min-h-screen flex flex-col bg-[#090d1a] text-slate-100 selection:bg-violet-600 selection:text-white">
      
      {/* 3-Zone Top Bar Navigation */}
      <Navbar
        activePage={activePage}
        onNavigate={(page) => setActivePage(page)}
        selectedSeatsCount={selectedSeatIds.length}
        onOpenDbmsSchema={() => setIsDbmsModalOpen(true)}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        
        {/* 1. HOME PAGE */}
        {activePage === 'home' && (
          <div className="space-y-12 pb-16">
            
            {/* Hero Section */}
            <Hero
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategorySelect={setSelectedCategory}
              selectedCity={selectedCity}
              onCitySelect={setSelectedCity}
              onExploreClick={() => {
                const el = document.getElementById('events-catalog');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* Featured Events Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-violet-400" />
                    <span>Featured Premiere Performances</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    High-demand arenas with active seat reservation tables
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredEvents.map(evt => (
                  <EventCard
                    key={evt.event_id}
                    event={evt}
                    onSelectEvent={handleSelectEvent}
                  />
                ))}
              </div>
            </section>

            {/* Academic DBMS Presentation Feature Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-violet-950/60 via-slate-900 to-[#0e162e] border border-violet-800/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-violet-900/60 text-violet-300 text-[11px] font-mono uppercase tracking-wider">
                    <Database className="w-3.5 h-3.5 text-violet-400" />
                    <span>College DBMS Relational Model</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Built for MySQL 8.0 & 3NF Normalization
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Designed for college DBMS coursework with explicit relational schema (`venues`, `events`, `ticket_tiers`, `seats`, `bookings`, `tickets`). Implements pessimistic row locks (`SELECT ... FOR UPDATE`) to prevent concurrent seat overbooking.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setIsDbmsModalOpen(true)}
                    className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-violet-900/30 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Database className="w-4 h-4" />
                    <span>Inspect MySQL DDL & ER</span>
                  </button>
                  <button
                    onClick={() => setActivePage('admin')}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors cursor-pointer"
                  >
                    <span>Admin Console</span>
                  </button>
                </div>
              </div>
            </section>

            {/* All Upcoming Events Catalog */}
            <section id="events-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-800">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-violet-400" />
                    <span>Upcoming Events & Ticket Booking</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Showing {filteredEvents.length} events matching current query
                  </p>
                </div>

                {/* Reset Filters if filtered */}
                {(searchQuery || selectedCategory !== 'all' || selectedCity !== 'All Cities') && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedCity('All Cities');
                    }}
                    className="text-xs text-violet-400 hover:text-violet-300 underline"
                  >
                    Reset filters
                  </button>
                )}
              </div>

              {filteredEvents.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
                  <Calendar className="w-10 h-10 text-slate-600 mx-auto" />
                  <h3 className="text-base font-semibold text-white">No Events Found</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Try searching for another keyword, changing the city filter, or clearing the active category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedCity('All Cities');
                    }}
                    className="px-4 py-2 bg-slate-800 text-xs text-white rounded-lg hover:bg-slate-700"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredEvents.map(evt => (
                    <EventCard
                      key={evt.event_id}
                      event={evt}
                      onSelectEvent={handleSelectEvent}
                    />
                  ))}
                </div>
              )}
            </section>

          </div>
        )}

        {/* 2. EVENT DETAILS PAGE */}
        {activePage === 'event-details' && selectedEvent && (
          <EventDetailsView
            event={selectedEvent}
            onBack={() => setActivePage('home')}
            onProceedToSeating={handleProceedToSeating}
          />
        )}

        {/* 3. SEAT SELECTION PAGE */}
        {activePage === 'seat-selection' && selectedEvent && (
          <SeatSelectionView
            event={selectedEvent}
            seats={currentEventSeats}
            selectedSeatIds={selectedSeatIds}
            onToggleSeat={handleToggleSeat}
            onClearSelectedSeats={handleClearSelectedSeats}
            onProceedToCheckout={handleProceedToCheckout}
            onBack={() => setActivePage('event-details')}
          />
        )}

        {/* 4. CHECKOUT PAGE */}
        {activePage === 'checkout' && selectedEvent && (
          <CheckoutView
            event={selectedEvent}
            selectedSeats={selectedSeatObjects}
            onBack={() => setActivePage('seat-selection')}
            onCompleteBooking={handleCompleteBooking}
          />
        )}

        {/* 5. BOOKING CONFIRMATION & DIGITAL PASS PAGE */}
        {activePage === 'confirmation' && confirmedBooking && (
          <BookingConfirmationView
            booking={confirmedBooking}
            tickets={confirmedTickets}
            onGoToScanner={handleGoToScannerWithTicket}
            onGoHome={() => setActivePage('home')}
          />
        )}

        {/* 6. ADMIN DASHBOARD */}
        {activePage === 'admin' && (
          <AdminDashboardView
            events={events}
            venues={venues}
            bookings={bookings}
            onRefreshData={refreshDatabaseData}
          />
        )}

        {/* 7. TICKET VALIDATION & GATE SCANNER */}
        {activePage === 'validation' && (
          <TicketValidationView
            initialTicketRef={scannerPreloadedRef}
          />
        )}

        {/* 8. ANALYTICS DASHBOARD */}
        {activePage === 'analytics' && (
          <AnalyticsView />
        )}

      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={(page) => setActivePage(page)}
        onOpenDbmsSchema={() => setIsDbmsModalOpen(true)}
      />

      {/* College DBMS Presentation Modal */}
      <DbmsNoticeModal
        isOpen={isDbmsModalOpen}
        onClose={() => setIsDbmsModalOpen(false)}
      />

    </div>
  );
}
