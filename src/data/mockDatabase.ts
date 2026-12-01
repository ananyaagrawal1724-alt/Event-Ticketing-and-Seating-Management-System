import { 
  Venue, 
  Event, 
  Seat, 
  Booking, 
  Ticket, 
  CheckInLog, 
  TicketTier 
} from '../types/dbms';

// Generated image assets
import musicFestivalImg from '../assets/images/event_music_festival_1791703424665.jpg';
import techSummitImg from '../assets/images/event_tech_summit_1791703437999.jpg';
import symphonyHallImg from '../assets/images/event_symphony_hall_1791703455357.jpg';
import esportsArenaImg from '../assets/images/event_esports_arena_1791703469875.jpg';

// Initial Venues
export const INITIAL_VENUES: Venue[] = [
  {
    venue_id: 'ven-01',
    name: 'CyberPulse Grand Amphitheater',
    city: 'San Francisco, CA',
    address: '450 Innovation Blvd, Waterfront District',
    total_capacity: 4800,
    layout_type: 'Arena',
    amenities: ['VIP Lounge & Bar', 'Assistive Hearing', 'Valet Parking', 'Wheelchair Ramps']
  },
  {
    venue_id: 'ven-02',
    name: 'Metropolis Civic Symphony Hall',
    city: 'New York, NY',
    address: '120 West Lincoln Plaza, Manhattan',
    total_capacity: 2600,
    layout_type: 'Concert Hall',
    amenities: ['Acoustic Chamber Tuning', 'Coat Check', 'Orchestra Boxes', 'Private Terrace']
  },
  {
    venue_id: 'ven-03',
    name: 'TechNexus Innovation Auditorium',
    city: 'Austin, TX',
    address: '880 Silicon Way, Downtown Austin',
    total_capacity: 3200,
    layout_type: 'Auditorium',
    amenities: ['High-speed Fiber WiFi', 'Power Ports on Every Seat', 'Simultaneous Translation', 'Broadcast Studio']
  },
  {
    venue_id: 'ven-04',
    name: 'Apex Esports Dome',
    city: 'Seattle, WA',
    address: '210 Stadium Way, Pioneer Square',
    total_capacity: 5500,
    layout_type: 'Arena',
    amenities: ['360-degree LED Halo', 'Surround Dolby Atmos', 'Player Meet & Greet Zone', 'Rapid Security Lanes']
  }
];

// Helper to generate a realistic seating layout for an event
export function generateEventSeats(eventId: string, tiers: TicketTier[]): Seat[] {
  const seats: Seat[] = [];
  const vipTier = tiers.find(t => t.name.includes('VIP')) || tiers[0];
  const orchestraTier = tiers.find(t => t.name.includes('Orchestra') || t.name.includes('Premium')) || tiers[1] || tiers[0];
  const balconyTier = tiers.find(t => t.name.includes('Balcony') || t.name.includes('Standard')) || tiers[tiers.length - 1];

  const sections = [
    { name: 'VIP Center', rows: ['A', 'B'], seatsPerRow: 12, tier: vipTier },
    { name: 'Orchestra Left', rows: ['C', 'D', 'E'], seatsPerRow: 8, tier: orchestraTier },
    { name: 'Orchestra Right', rows: ['C', 'D', 'E'], seatsPerRow: 8, tier: orchestraTier },
    { name: 'Balcony', rows: ['F', 'G', 'H'], seatsPerRow: 14, tier: balconyTier }
  ];

  sections.forEach(section => {
    section.rows.forEach(row => {
      for (let s = 1; s <= section.seatsPerRow; s++) {
        // Deterministic pseudo-random status distribution for realistic initial state
        const hash = (eventId.charCodeAt(0) * 17 + row.charCodeAt(0) * 31 + s * 7) % 100;
        let status: 'available' | 'held' | 'booked' = 'available';

        if (hash < 18) {
          status = 'booked';
        } else if (hash >= 18 && hash < 24) {
          status = 'held';
        }

        seats.push({
          seat_id: `${eventId}-${section.name.replace(/\s+/g, '')}-${row}${s}`,
          event_id: eventId,
          tier_id: section.tier.tier_id,
          section: section.name,
          row_letter: row,
          seat_number: s,
          price: section.tier.price,
          status,
          held_until: status === 'held' ? Date.now() + 8 * 60 * 1000 : undefined
        });
      }
    });
  });

  return seats;
}

// Initial Events
export const INITIAL_EVENTS: Event[] = [
  {
    event_id: 'evt-101',
    venue_id: 'ven-01',
    title: 'Neon Horizon: Global Electronic & Synthwave Festival',
    category: 'Concerts',
    description: 'Experience an unforgettable sensory spectacle featuring headlining electronic synth producers, mesmerizing laser choreography, spatial soundscapes, and interactive visual installations under the night sky.',
    event_date: '2026-11-20T20:00:00Z',
    doors_open: '18:30',
    duration: '3h 30m',
    organizer: 'Vanguard Live Productions',
    image_url: musicFestivalImg,
    featured: true,
    min_price: 65,
    max_price: 240,
    status: 'published',
    tiers: [
      {
        tier_id: 'tier-101-vip',
        event_id: 'evt-101',
        name: 'VIP Front Stage & Lounge',
        price: 240,
        description: 'Prime front rows, lounge access, complimentary artisan beverage & fast-track admission',
        color: '#8b5cf6',
        total_seats: 24,
        available_seats: 18
      },
      {
        tier_id: 'tier-101-orch',
        event_id: 'evt-101',
        name: 'Premium Orchestra Bowl',
        price: 135,
        description: 'Unobstructed acoustic sightlines and centered audio sweet-spot seating',
        color: '#6366f1',
        total_seats: 48,
        available_seats: 38
      },
      {
        tier_id: 'tier-101-balc',
        event_id: 'evt-101',
        name: 'Standard Panoramic Balcony',
        price: 65,
        description: 'Elevated wide-angle amphitheater overview of the stage and light displays',
        color: '#3b82f6',
        total_seats: 42,
        available_seats: 34
      }
    ]
  },
  {
    event_id: 'evt-102',
    venue_id: 'ven-03',
    title: 'Future Forward: Global Tech Summit & AI Keynote',
    category: 'Conferences',
    description: 'The premier annual gathering of world-class software engineers, database architects, and AI researchers. Featuring hands-on architectural deep dives, distributed systems masterclasses, and executive panels.',
    event_date: '2026-11-28T09:00:00Z',
    doors_open: '08:00',
    duration: '8h 00m',
    organizer: 'NextGen Engineering Council',
    image_url: techSummitImg,
    featured: true,
    min_price: 110,
    max_price: 380,
    status: 'published',
    tiers: [
      {
        tier_id: 'tier-102-vip',
        event_id: 'evt-102',
        name: 'VIP Speaker Circle & Dinner',
        price: 380,
        description: 'Front 2 rows reserved, speaker dinner invitation, and private breakout access',
        color: '#8b5cf6',
        total_seats: 24,
        available_seats: 19
      },
      {
        tier_id: 'tier-102-orch',
        event_id: 'evt-102',
        name: 'Main Stage Reserved',
        price: 220,
        description: 'Centrally positioned table rows with high-power outlets and conference gift kit',
        color: '#6366f1',
        total_seats: 48,
        available_seats: 35
      },
      {
        tier_id: 'tier-102-balc',
        event_id: 'evt-102',
        name: 'General Delegate Tier',
        price: 110,
        description: 'Auditorium tiered seating with full keynote, exhibition & replay stream access',
        color: '#3b82f6',
        total_seats: 42,
        available_seats: 36
      }
    ]
  },
  {
    event_id: 'evt-103',
    venue_id: 'ven-02',
    title: 'Vienna Philharmonic: Masterworks in Symphony',
    category: 'Theater',
    description: 'An illustrious evening celebrating legendary classical compositions conducted by maestro Elena Vance. Experience pristine acoustic resonances in the historic gilded auditorium.',
    event_date: '2026-12-05T19:30:00Z',
    doors_open: '18:45',
    duration: '2h 15m',
    organizer: 'Metropolis Arts Foundation',
    image_url: symphonyHallImg,
    featured: false,
    min_price: 55,
    max_price: 195,
    status: 'published',
    tiers: [
      {
        tier_id: 'tier-103-vip',
        event_id: 'evt-103',
        name: 'VIP Royal Box & Conductor Tier',
        price: 195,
        description: 'Elite center viewing boxes with champagne reception and program brochure',
        color: '#8b5cf6',
        total_seats: 24,
        available_seats: 16
      },
      {
        tier_id: 'tier-103-orch',
        event_id: 'evt-103',
        name: 'Orchestra Stalls Center',
        price: 120,
        description: 'Direct acoustic path to brass and strings with plush velvet seating',
        color: '#6366f1',
        total_seats: 48,
        available_seats: 39
      },
      {
        tier_id: 'tier-103-balc',
        event_id: 'evt-103',
        name: 'Upper Promenade Balcony',
        price: 55,
        description: 'Steep theatrical sightlines with clear auditorium acoustics',
        color: '#3b82f6',
        total_seats: 42,
        available_seats: 32
      }
    ]
  },
  {
    event_id: 'evt-104',
    venue_id: 'ven-04',
    title: 'Apex Valorant Champions: World Grand Finals',
    category: 'Esports',
    description: 'Watch the top 2 global tactical shooter squads battle in a Best-of-Five championship clash. Immersive circular stage lighting, soundproof player pods, and thunderous crowd energy.',
    event_date: '2026-12-12T17:00:00Z',
    doors_open: '15:30',
    duration: '5h 00m',
    organizer: 'Apex Esports Global',
    image_url: esportsArenaImg,
    featured: true,
    min_price: 50,
    max_price: 210,
    status: 'published',
    tiers: [
      {
        tier_id: 'tier-104-vip',
        event_id: 'evt-104',
        name: 'VIP Stage Floor & Jersey Pass',
        price: 210,
        description: 'Floor seating 10ft from stage pods, official jersey voucher & player signing',
        color: '#8b5cf6',
        total_seats: 24,
        available_seats: 15
      },
      {
        tier_id: 'tier-104-orch',
        event_id: 'evt-104',
        name: 'Lower Arena Ringside',
        price: 115,
        description: 'Direct sightline to 360-degree suspended jumbo scoreboard screens',
        color: '#6366f1',
        total_seats: 48,
        available_seats: 37
      },
      {
        tier_id: 'tier-104-balc',
        event_id: 'evt-104',
        name: 'Upper Arena Tier',
        price: 50,
        description: 'General arena grandstand with full viewing angle of stage and lighting effects',
        color: '#3b82f6',
        total_seats: 42,
        available_seats: 35
      }
    ]
  }
];

// Initial bookings and tickets for demo & check-in verification
export const INITIAL_BOOKINGS: Booking[] = [
  {
    booking_id: 'bk-801',
    booking_ref: 'EF-2026-9812',
    event_id: 'evt-101',
    customer_name: 'Sophia Patel',
    customer_email: 'sophia.patel@example.com',
    customer_phone: '+1 (555) 234-5678',
    total_amount: 375,
    payment_method: 'card',
    payment_status: 'completed',
    booking_time: '2026-10-09T14:22:00Z',
    seats: [
      {
        seat_id: 'evt-101-VIPCenter-A5',
        section: 'VIP Center',
        row_letter: 'A',
        seat_number: 5,
        tier_name: 'VIP Front Stage & Lounge',
        price: 240
      },
      {
        seat_id: 'evt-101-OrchestraLeft-C3',
        section: 'Orchestra Left',
        row_letter: 'C',
        seat_number: 3,
        tier_name: 'Premium Orchestra Bowl',
        price: 135
      }
    ]
  },
  {
    booking_id: 'bk-802',
    booking_ref: 'EF-2026-4409',
    event_id: 'evt-102',
    customer_name: 'Marcus Vance',
    customer_email: 'marcus.vance@example.edu',
    customer_phone: '+1 (555) 987-6543',
    total_amount: 380,
    payment_method: 'student_id',
    payment_status: 'completed',
    booking_time: '2026-10-10T09:15:00Z',
    seats: [
      {
        seat_id: 'evt-102-VIPCenter-B7',
        section: 'VIP Center',
        row_letter: 'B',
        seat_number: 7,
        tier_name: 'VIP Speaker Circle & Dinner',
        price: 380
      }
    ]
  }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    ticket_id: 'tkt-801-1',
    booking_id: 'bk-801',
    booking_ref: 'EF-2026-9812',
    event_id: 'evt-101',
    event_title: 'Neon Horizon: Global Electronic & Synthwave Festival',
    venue_name: 'CyberPulse Grand Amphitheater',
    event_date: '2026-11-20T20:00:00Z',
    seat_id: 'evt-101-VIPCenter-A5',
    seat_label: 'VIP Center · Row A, Seat 5',
    tier_name: 'VIP Front Stage & Lounge',
    customer_name: 'Sophia Patel',
    ticket_ref: 'TKT-9812-A05',
    qr_data: 'EVENTFLOW:TKT-9812-A05:evt-101:A5:HASH_9A8F',
    status: 'checked_in',
    checked_in_at: '2026-10-10T19:42:15Z',
    gate_staff: 'Staff Officer James (Gate A)'
  },
  {
    ticket_id: 'tkt-801-2',
    booking_id: 'bk-801',
    booking_ref: 'EF-2026-9812',
    event_id: 'evt-101',
    event_title: 'Neon Horizon: Global Electronic & Synthwave Festival',
    venue_name: 'CyberPulse Grand Amphitheater',
    event_date: '2026-11-20T20:00:00Z',
    seat_id: 'evt-101-OrchestraLeft-C3',
    seat_label: 'Orchestra Left · Row C, Seat 3',
    tier_name: 'Premium Orchestra Bowl',
    customer_name: 'Sophia Patel',
    ticket_ref: 'TKT-9812-C03',
    qr_data: 'EVENTFLOW:TKT-9812-C03:evt-101:C3:HASH_4B2C',
    status: 'active'
  },
  {
    ticket_id: 'tkt-802-1',
    booking_id: 'bk-802',
    booking_ref: 'EF-2026-4409',
    event_id: 'evt-102',
    event_title: 'Future Forward: Global Tech Summit & AI Keynote',
    venue_name: 'TechNexus Innovation Auditorium',
    event_date: '2026-11-28T09:00:00Z',
    seat_id: 'evt-102-VIPCenter-B7',
    seat_label: 'VIP Center · Row B, Seat 7',
    tier_name: 'VIP Speaker Circle & Dinner',
    customer_name: 'Marcus Vance',
    ticket_ref: 'TKT-4409-B07',
    qr_data: 'EVENTFLOW:TKT-4409-B07:evt-102:B7:HASH_8F1D',
    status: 'active'
  }
];

export const INITIAL_LOGS: CheckInLog[] = [
  {
    log_id: 'log-001',
    ticket_ref: 'TKT-9812-A05',
    event_title: 'Neon Horizon: Global Electronic & Synthwave Festival',
    attendee_name: 'Sophia Patel',
    seat_label: 'VIP Center · Row A, Seat 5',
    scan_time: '2026-10-10 19:42:15',
    gate: 'Gate A - Fast Track',
    result: 'SUCCESS',
    notes: 'Primary admission approved'
  }
];

/**
 * In-Memory DBMS Database Store
 * Implements relational constraints, foreign keys, transaction holds, and check-in safeguards.
 */
class EventFlowDatabase {
  private venues: Venue[] = [...INITIAL_VENUES];
  private events: Event[] = [...INITIAL_EVENTS];
  private seats: Map<string, Seat[]> = new Map();
  private bookings: Booking[] = [...INITIAL_BOOKINGS];
  private tickets: Ticket[] = [...INITIAL_TICKETS];
  private logs: CheckInLog[] = [...INITIAL_LOGS];

  constructor() {
    // Initialize seats for each event
    this.events.forEach(evt => {
      this.seats.set(evt.event_id, generateEventSeats(evt.event_id, evt.tiers));
    });
  }

  // --- VENUES & EVENTS ---
  getVenues(): Venue[] {
    return this.venues;
  }

  getVenueById(id: string): Venue | undefined {
    return this.venues.find(v => v.venue_id === id);
  }

  getEvents(): Event[] {
    return this.events.map(e => ({
      ...e,
      venue: this.getVenueById(e.venue_id)
    }));
  }

  getEventById(id: string): Event | undefined {
    const e = this.events.find(evt => evt.event_id === id);
    if (!e) return undefined;
    return {
      ...e,
      venue: this.getVenueById(e.venue_id)
    };
  }

  createEvent(newEvent: Omit<Event, 'event_id' | 'tiers'> & { tiers: Omit<TicketTier, 'tier_id' | 'event_id'>[] }): Event {
    const event_id = `evt-${Date.now().toString().slice(-4)}`;
    const tiers: TicketTier[] = newEvent.tiers.map((t, idx) => ({
      tier_id: `tier-${event_id}-${idx + 1}`,
      event_id,
      name: t.name,
      price: t.price,
      description: t.description,
      color: t.color || '#8b5cf6',
      total_seats: t.total_seats || 30,
      available_seats: t.available_seats || 30
    }));

    const prices = tiers.map(t => t.price);
    const min_price = Math.min(...prices);
    const max_price = Math.max(...prices);

    const created: Event = {
      ...newEvent,
      event_id,
      min_price,
      max_price,
      tiers,
      status: 'published'
    };

    this.events.unshift(created);
    this.seats.set(event_id, generateEventSeats(event_id, tiers));
    return created;
  }

  updateEventStatus(eventId: string, status: 'published' | 'draft' | 'completed') {
    const evt = this.events.find(e => e.event_id === eventId);
    if (evt) {
      evt.status = status;
    }
  }

  // --- SEATING MANAGEMENT ---
  getSeatsForEvent(eventId: string): Seat[] {
    if (!this.seats.has(eventId)) {
      const evt = this.getEventById(eventId);
      if (evt) {
        this.seats.set(eventId, generateEventSeats(eventId, evt.tiers));
      } else {
        return [];
      }
    }
    return this.seats.get(eventId) || [];
  }

  // Atomic Hold / Reservation (Equivalent to MySQL row lock and status = 'held')
  holdSeats(eventId: string, seatIds: string[]): { success: boolean; message: string } {
    const eventSeats = this.getSeatsForEvent(eventId);
    const targets = eventSeats.filter(s => seatIds.includes(s.seat_id));

    // Ensure all seats are available
    const unavailable = targets.filter(s => s.status !== 'available');
    if (unavailable.length > 0) {
      return { 
        success: false, 
        message: `Seat ${unavailable[0].row_letter}${unavailable[0].seat_number} was just claimed by another user.` 
      };
    }

    const holdExpiry = Date.now() + 8 * 60 * 1000; // 8 minutes hold
    targets.forEach(s => {
      s.status = 'held';
      s.held_until = holdExpiry;
    });

    return { success: true, message: 'Seats held successfully' };
  }

  releaseSeats(eventId: string, seatIds: string[]) {
    const eventSeats = this.getSeatsForEvent(eventId);
    eventSeats.forEach(s => {
      if (seatIds.includes(s.seat_id) && s.status === 'held') {
        s.status = 'available';
        s.held_until = undefined;
      }
    });
  }

  toggleSeatAdminStatus(eventId: string, seatId: string, newStatus: 'available' | 'held' | 'booked') {
    const eventSeats = this.getSeatsForEvent(eventId);
    const seat = eventSeats.find(s => s.seat_id === seatId);
    if (seat) {
      seat.status = newStatus;
    }
  }

  updateTierPrice(eventId: string, tierId: string, newPrice: number) {
    const evt = this.events.find(e => e.event_id === eventId);
    if (evt) {
      const tier = evt.tiers.find(t => t.tier_id === tierId);
      if (tier) {
        tier.price = newPrice;
        // Update all corresponding seats
        const eventSeats = this.getSeatsForEvent(eventId);
        eventSeats.forEach(s => {
          if (s.tier_id === tierId) {
            s.price = newPrice;
          }
        });
        // recalculate min/max
        const prices = evt.tiers.map(t => t.price);
        evt.min_price = Math.min(...prices);
        evt.max_price = Math.max(...prices);
      }
    }
  }

  // --- BOOKING TRANSACTION ---
  // Equivalent to START TRANSACTION; INSERT INTO bookings; INSERT INTO tickets; UPDATE seats; COMMIT;
  processBooking(data: {
    eventId: string;
    seatIds: string[];
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    paymentMethod: 'card' | 'upi' | 'student_id';
  }): { success: boolean; booking?: Booking; tickets?: Ticket[]; error?: string } {
    const evt = this.getEventById(data.eventId);
    if (!evt) return { success: false, error: 'Event not found' };

    const eventSeats = this.getSeatsForEvent(data.eventId);
    const chosenSeats = eventSeats.filter(s => data.seatIds.includes(s.seat_id));

    if (chosenSeats.length !== data.seatIds.length) {
      return { success: false, error: 'Invalid seat selection' };
    }

    const bookingId = `bk-${Date.now().toString().slice(-6)}`;
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const bookingRef = `EF-2026-${randomSuffix}`;

    const bookedSeatsData = chosenSeats.map(s => {
      const tier = evt.tiers.find(t => t.tier_id === s.tier_id);
      return {
        seat_id: s.seat_id,
        section: s.section,
        row_letter: s.row_letter,
        seat_number: s.seat_number,
        tier_name: tier?.name || 'Standard',
        price: s.price
      };
    });

    const totalAmount = bookedSeatsData.reduce((acc, s) => acc + s.price, 0);

    // Create Booking
    const newBooking: Booking = {
      booking_id: bookingId,
      booking_ref: bookingRef,
      event_id: data.eventId,
      customer_name: data.customerName,
      customer_email: data.customerEmail,
      customer_phone: data.customerPhone,
      total_amount: totalAmount,
      payment_method: data.paymentMethod,
      payment_status: 'completed',
      booking_time: new Date().toISOString(),
      seats: bookedSeatsData
    };

    // Mark seats as booked
    chosenSeats.forEach(s => {
      s.status = 'booked';
      s.booking_id = bookingId;
      s.held_until = undefined;
    });

    // Create digital tickets for each seat
    const newTickets: Ticket[] = bookedSeatsData.map((seat, index) => {
      const ticketRef = `TKT-${randomSuffix}-${seat.row_letter}${seat.seat_number.toString().padStart(2, '0')}`;
      return {
        ticket_id: `tkt-${bookingId}-${index + 1}`,
        booking_id: bookingId,
        booking_ref: bookingRef,
        event_id: data.eventId,
        event_title: evt.title,
        venue_name: evt.venue?.name || 'Main Arena',
        event_date: evt.event_date,
        seat_id: seat.seat_id,
        seat_label: `${seat.section} · Row ${seat.row_letter}, Seat ${seat.seat_number}`,
        tier_name: seat.tier_name,
        customer_name: data.customerName,
        ticket_ref: ticketRef,
        qr_data: `EVENTFLOW:${ticketRef}:${data.eventId}:${seat.row_letter}${seat.seat_number}:VERIFIED_MYSQL`,
        status: 'active'
      };
    });

    this.bookings.unshift(newBooking);
    this.tickets.unshift(...newTickets);

    return {
      success: true,
      booking: newBooking,
      tickets: newTickets
    };
  }

  getBookings(): Booking[] {
    return this.bookings;
  }

  getTickets(): Ticket[] {
    return this.tickets;
  }

  getBookingByRef(ref: string): Booking | undefined {
    return this.bookings.find(b => b.booking_ref.toUpperCase() === ref.trim().toUpperCase());
  }

  getTicketsForBooking(bookingId: string): Ticket[] {
    return this.tickets.filter(t => t.booking_id === bookingId);
  }

  // --- TICKET VALIDATION & GATE SCANNER ---
  // Implements strict Duplicate Check-In Prevention
  validateTicketScan(ticketRef: string, gate = 'Gate A'): {
    result: 'SUCCESS' | 'DUPLICATE' | 'INVALID';
    message: string;
    ticket?: Ticket;
    previousCheckIn?: { time: string; staff?: string };
  } {
    const cleanRef = ticketRef.trim().toUpperCase();
    const ticket = this.tickets.find(t => t.ticket_ref.toUpperCase() === cleanRef);

    if (!ticket) {
      // Record failed invalid attempt
      const invalidLog: CheckInLog = {
        log_id: `log-${Date.now()}`,
        ticket_ref: cleanRef,
        event_title: 'Unknown / Unrecognized',
        attendee_name: 'Unknown',
        seat_label: 'N/A',
        scan_time: new Date().toISOString().replace('T', ' ').substring(0, 19),
        gate,
        result: 'INVALID',
        notes: 'Ticket reference does not exist in MySQL tickets table'
      };
      this.logs.unshift(invalidLog);

      return {
        result: 'INVALID',
        message: `Ticket "${cleanRef}" does not exist in the database.`
      };
    }

    if (ticket.status === 'checked_in') {
      // DUPLICATE DETECTED!
      const duplicateLog: CheckInLog = {
        log_id: `log-${Date.now()}`,
        ticket_ref: ticket.ticket_ref,
        event_title: ticket.event_title,
        attendee_name: ticket.customer_name,
        seat_label: ticket.seat_label,
        scan_time: new Date().toISOString().replace('T', ' ').substring(0, 19),
        gate,
        result: 'DUPLICATE',
        notes: `Duplicate attempt! Previously scanned at ${ticket.checked_in_at}`
      };
      this.logs.unshift(duplicateLog);

      return {
        result: 'DUPLICATE',
        message: `DUPLICATE SCAN PREVENTED! This ticket was already checked in at ${ticket.checked_in_at?.replace('T', ' ').substring(0, 19)}.`,
        ticket,
        previousCheckIn: {
          time: ticket.checked_in_at || 'Unknown',
          staff: ticket.gate_staff
        }
      };
    }

    // SUCCESS - Valid first scan
    ticket.status = 'checked_in';
    ticket.checked_in_at = new Date().toISOString();
    ticket.gate_staff = `Staff Official (${gate})`;

    const successLog: CheckInLog = {
      log_id: `log-${Date.now()}`,
      ticket_ref: ticket.ticket_ref,
      event_title: ticket.event_title,
      attendee_name: ticket.customer_name,
      seat_label: ticket.seat_label,
      scan_time: new Date().toISOString().replace('T', ' ').substring(0, 19),
      gate,
      result: 'SUCCESS',
      notes: 'Admitted successfully'
    };
    this.logs.unshift(successLog);

    return {
      result: 'SUCCESS',
      message: 'Access Granted! Ticket successfully checked in.',
      ticket
    };
  }

  getCheckInLogs(): CheckInLog[] {
    return this.logs;
  }

  // --- ANALYTICS ---
  getAnalytics() {
    const totalRevenue = this.bookings.reduce((acc, b) => acc + (b.payment_status === 'completed' ? b.total_amount : 0), 0);
    const totalBookingsCount = this.bookings.length;

    let totalSeatsAcrossEvents = 0;
    let bookedSeatsAcrossEvents = 0;

    const eventBreakdowns = this.events.map(evt => {
      const seats = this.getSeatsForEvent(evt.event_id);
      const booked = seats.filter(s => s.status === 'booked').length;
      const held = seats.filter(s => s.status === 'held').length;
      const available = seats.filter(s => s.status === 'available').length;
      const total = seats.length;
      const occupancy = total > 0 ? Math.round((booked / total) * 100) : 0;
      const revenue = this.bookings
        .filter(b => b.event_id === evt.event_id && b.payment_status === 'completed')
        .reduce((sum, b) => sum + b.total_amount, 0);

      totalSeatsAcrossEvents += total;
      bookedSeatsAcrossEvents += booked;

      return {
        event_id: evt.event_id,
        title: evt.title,
        category: evt.category,
        total_seats: total,
        booked_seats: booked,
        held_seats: held,
        available_seats: available,
        occupancy_rate: occupancy,
        revenue
      };
    });

    const overallOccupancy = totalSeatsAcrossEvents > 0 
      ? Math.round((bookedSeatsAcrossEvents / totalSeatsAcrossEvents) * 100) 
      : 0;

    const checkInStats = {
      total_tickets: this.tickets.length,
      checked_in: this.tickets.filter(t => t.status === 'checked_in').length,
      active_pending: this.tickets.filter(t => t.status === 'active').length,
      logs_count: this.logs.length,
      duplicates_prevented: this.logs.filter(l => l.result === 'DUPLICATE').length
    };

    return {
      totalRevenue,
      totalBookingsCount,
      overallOccupancy,
      totalSeats: totalSeatsAcrossEvents,
      bookedSeats: bookedSeatsAcrossEvents,
      checkInStats,
      eventBreakdowns
    };
  }
}

// Singleton database instance
export const db = new EventFlowDatabase();
