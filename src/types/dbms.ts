/**
 * Relational DBMS schema types corresponding to MySQL tables
 * Table structure: venues, events, ticket_tiers, seats, bookings, tickets
 */

export type SeatStatus = 'available' | 'selected' | 'held' | 'booked';
export type TicketStatus = 'active' | 'checked_in' | 'cancelled';
export type PaymentStatus = 'completed' | 'pending' | 'refunded';
export type EventCategory = 'Concerts' | 'Conferences' | 'Theater' | 'Esports' | 'Comedy' | 'Sports';

export interface Venue {
  venue_id: string;
  name: string;
  city: string;
  address: string;
  total_capacity: number;
  layout_type: 'Arena' | 'Auditorium' | 'Concert Hall' | 'Stadium';
  amenities: string[];
}

export interface TicketTier {
  tier_id: string;
  event_id: string;
  name: string;
  price: number;
  description: string;
  color: string;
  total_seats: number;
  available_seats: number;
}

export interface Event {
  event_id: string;
  venue_id: string;
  venue?: Venue;
  title: string;
  category: EventCategory;
  description: string;
  event_date: string; // ISO date string e.g. 2026-11-15T19:30:00Z
  doors_open: string; // e.g. "18:00"
  duration: string; // e.g. "2h 45m"
  organizer: string;
  image_url: string;
  featured: boolean;
  min_price: number;
  max_price: number;
  status: 'published' | 'draft' | 'completed';
  tiers: TicketTier[];
}

export interface Seat {
  seat_id: string;
  event_id: string;
  tier_id: string;
  section: string; // 'VIP Center', 'Orchestra Left', 'Orchestra Right', 'Balcony'
  row_letter: string; // A, B, C...
  seat_number: number; // 1 to 14
  price: number;
  status: SeatStatus;
  held_until?: number; // timestamp
  booking_id?: string;
}

export interface Booking {
  booking_id: string;
  booking_ref: string; // e.g. "EF-2026-9481"
  event_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  total_amount: number;
  payment_method: 'card' | 'upi' | 'student_id';
  payment_status: PaymentStatus;
  booking_time: string;
  seats: {
    seat_id: string;
    section: string;
    row_letter: string;
    seat_number: number;
    tier_name: string;
    price: number;
  }[];
}

export interface Ticket {
  ticket_id: string;
  booking_id: string;
  booking_ref: string;
  event_id: string;
  event_title: string;
  venue_name: string;
  event_date: string;
  seat_id: string;
  seat_label: string; // e.g. "VIP Center - Row A, Seat 6"
  tier_name: string;
  customer_name: string;
  ticket_ref: string; // e.g. "TKT-8291-A06"
  qr_data: string;
  status: TicketStatus;
  checked_in_at?: string;
  gate_staff?: string;
}

export interface CheckInLog {
  log_id: string;
  ticket_ref: string;
  event_title: string;
  attendee_name: string;
  seat_label: string;
  scan_time: string;
  gate: string;
  result: 'SUCCESS' | 'DUPLICATE' | 'INVALID';
  notes?: string;
}

export type ActivePage = 
  | 'home' 
  | 'event-details' 
  | 'seat-selection' 
  | 'checkout' 
  | 'confirmation' 
  | 'admin' 
  | 'validation' 
  | 'analytics';
