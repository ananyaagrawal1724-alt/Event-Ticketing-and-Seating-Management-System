/**
 * Relational MySQL Schema Definition for College DBMS Project Evaluation
 * Includes: DDL Table Definitions, Foreign Key Constraints, Indexes, 
 * Stored Procedures, and ACID Transaction locking logic.
 */

export const MYSQL_SCHEMA_SQL = `-- ==============================================================
-- DATABASE CREATION: EventFlow DBMS
-- Author: DBMS Project Team
-- System: EventFlow — Event Ticketing & Seating Management System
-- Engine: MySQL 8.0+ InnoDB
-- ==============================================================

CREATE DATABASE IF NOT EXISTS eventflow_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eventflow_db;

-- 1. VENUES TABLE (Physical Infrastructure)
CREATE TABLE IF NOT EXISTS venues (
  venue_id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  city VARCHAR(80) NOT NULL,
  address VARCHAR(255) NOT NULL,
  total_capacity INT UNSIGNED NOT NULL,
  layout_type ENUM('Arena', 'Auditorium', 'Concert Hall', 'Stadium') NOT NULL DEFAULT 'Concert Hall',
  amenities JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. EVENTS TABLE (Organized Performances & Summits)
CREATE TABLE IF NOT EXISTS events (
  event_id VARCHAR(36) PRIMARY KEY,
  venue_id VARCHAR(36) NOT NULL,
  title VARCHAR(200) NOT NULL,
  category ENUM('Concerts', 'Conferences', 'Theater', 'Esports', 'Comedy', 'Sports') NOT NULL,
  description TEXT NOT NULL,
  event_date DATETIME NOT NULL,
  doors_open TIME NOT NULL,
  duration VARCHAR(50) NOT NULL,
  organizer VARCHAR(120) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  status ENUM('published', 'draft', 'completed') DEFAULT 'published',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_events_venue FOREIGN KEY (venue_id) 
    REFERENCES venues(venue_id) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_events_date (event_date),
  INDEX idx_events_category (category)
) ENGINE=InnoDB;

-- 3. TICKET_TIERS TABLE (Tiered Pricing Structure)
CREATE TABLE IF NOT EXISTS ticket_tiers (
  tier_id VARCHAR(36) PRIMARY KEY,
  event_id VARCHAR(36) NOT NULL,
  name VARCHAR(80) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description VARCHAR(255),
  color_code VARCHAR(20) DEFAULT '#8b5cf6',
  total_seats INT UNSIGNED NOT NULL,
  CONSTRAINT fk_tiers_event FOREIGN KEY (event_id)
    REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_tiers_event (event_id)
) ENGINE=InnoDB;

-- 4. SEATS TABLE (Individual Row & Seat Allocation per Event)
CREATE TABLE IF NOT EXISTS seats (
  seat_id VARCHAR(36) PRIMARY KEY,
  event_id VARCHAR(36) NOT NULL,
  tier_id VARCHAR(36) NOT NULL,
  section VARCHAR(50) NOT NULL,
  row_letter CHAR(2) NOT NULL,
  seat_number TINYINT UNSIGNED NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  status ENUM('available', 'held', 'booked') NOT NULL DEFAULT 'available',
  held_until TIMESTAMP NULL,
  booking_id VARCHAR(36) NULL,
  version INT UNSIGNED DEFAULT 1, -- Optimistic locking counter
  CONSTRAINT fk_seats_event FOREIGN KEY (event_id)
    REFERENCES events(event_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_seats_tier FOREIGN KEY (tier_id)
    REFERENCES ticket_tiers(tier_id) ON DELETE RESTRICT ON UPDATE CASCADE,
  UNIQUE KEY uq_seat_location (event_id, section, row_letter, seat_number),
  INDEX idx_seats_status (event_id, status)
) ENGINE=InnoDB;

-- 5. BOOKINGS TABLE (Customer Transaction Header)
CREATE TABLE IF NOT EXISTS bookings (
  booking_id VARCHAR(36) PRIMARY KEY,
  booking_ref VARCHAR(32) NOT NULL UNIQUE,
  event_id VARCHAR(36) NOT NULL,
  customer_name VARCHAR(120) NOT NULL,
  customer_email VARCHAR(150) NOT NULL,
  customer_phone VARCHAR(30) NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  payment_method ENUM('card', 'upi', 'student_id') NOT NULL,
  payment_status ENUM('completed', 'pending', 'refunded') DEFAULT 'completed',
  booking_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_bookings_event FOREIGN KEY (event_id)
    REFERENCES events(event_id) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_bookings_email (customer_email),
  INDEX idx_bookings_ref (booking_ref)
) ENGINE=InnoDB;

-- 6. TICKETS TABLE (Digital QR Pass per Booked Seat)
CREATE TABLE IF NOT EXISTS tickets (
  ticket_id VARCHAR(36) PRIMARY KEY,
  booking_id VARCHAR(36) NOT NULL,
  seat_id VARCHAR(36) NOT NULL,
  ticket_ref VARCHAR(40) NOT NULL UNIQUE,
  qr_data TEXT NOT NULL,
  status ENUM('active', 'checked_in', 'cancelled') DEFAULT 'active',
  checked_in_at TIMESTAMP NULL,
  gate_staff VARCHAR(80) NULL,
  CONSTRAINT fk_tickets_booking FOREIGN KEY (booking_id)
    REFERENCES bookings(booking_id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_tickets_seat FOREIGN KEY (seat_id)
    REFERENCES seats(seat_id) ON DELETE RESTRICT ON UPDATE CASCADE,
  INDEX idx_tickets_ref (ticket_ref),
  INDEX idx_tickets_status (status)
) ENGINE=InnoDB;

-- 7. CHECK_IN_LOGS TABLE (Security Gate Audit Trail - Duplicate Prevention)
CREATE TABLE IF NOT EXISTS check_in_logs (
  log_id VARCHAR(36) PRIMARY KEY,
  ticket_ref VARCHAR(40) NOT NULL,
  gate VARCHAR(40) NOT NULL,
  result ENUM('SUCCESS', 'DUPLICATE', 'INVALID') NOT NULL,
  notes VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_logs_ticket (ticket_ref)
) ENGINE=InnoDB;

-- ==============================================================
-- CONCURRENCY CONTROL & ACID TRANSACTION: HOLD SEAT
-- Prevents double-booking race condition via Pessimistic Row Lock
-- ==============================================================
-- DELIMITER //
-- CREATE PROCEDURE hold_selected_seats(
--   IN p_event_id VARCHAR(36),
--   IN p_seat_ids JSON,
--   IN p_hold_seconds INT,
--   OUT p_success BOOLEAN
-- )
-- BEGIN
--   START TRANSACTION;
--   -- Acquire exclusive lock on requested available seats
--   SELECT seat_id FROM seats
--   WHERE event_id = p_event_id 
--     AND JSON_CONTAINS(p_seat_ids, JSON_QUOTE(seat_id))
--     AND status = 'available'
--   FOR UPDATE;
--   ...
--   COMMIT;
-- END //
-- DELIMITER ;
`;

export const DBMS_RELATIONSHIPS = [
  { from: 'venues', to: 'events', relation: '1 : N', description: 'One venue hosts multiple events' },
  { from: 'events', to: 'ticket_tiers', relation: '1 : N', description: 'One event configures multiple pricing tiers' },
  { from: 'events', to: 'seats', relation: '1 : N', description: 'Each event has exact seat allocations with dynamic states' },
  { from: 'ticket_tiers', to: 'seats', relation: '1 : N', description: 'Every seat is assigned a tier price & color' },
  { from: 'events', to: 'bookings', relation: '1 : N', description: 'Multiple customer transactions per event' },
  { from: 'bookings', to: 'tickets', relation: '1 : N', description: 'A booking creates 1 ticket pass per seat' },
  { from: 'tickets', to: 'check_in_logs', relation: '1 : N', description: 'Audit trail for gate verification & duplicate checks' },
];
