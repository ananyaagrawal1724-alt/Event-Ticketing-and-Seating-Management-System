import React, { useState } from 'react';
import { Event, Seat } from '../../types/dbms';
import { 
  ArrowLeft, 
  CreditCard, 
  Smartphone, 
  GraduationCap, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Loader2, 
  Sparkles,
  Zap
} from 'lucide-react';

interface CheckoutViewProps {
  event: Event;
  selectedSeats: Seat[];
  onBack: () => void;
  onCompleteBooking: (customerData: {
    name: string;
    email: string;
    phone: string;
    paymentMethod: 'card' | 'upi' | 'student_id';
  }) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  event,
  selectedSeats,
  onBack,
  onCompleteBooking
}) => {
  // Form State
  const [customerName, setCustomerName] = useState('Ananya Agrawal');
  const [customerEmail, setCustomerEmail] = useState('ananya.agrawal1724@gmail.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 782-9901');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'student_id'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('889');
  const [upiId, setUpiId] = useState('student@university.edu');
  const [studentId, setStudentId] = useState('CS-2026-DBMS-892');

  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState('');

  const subtotal = selectedSeats.reduce((acc, s) => acc + s.price, 0);
  const facilityFee = 5.00;
  const grandTotal = subtotal + facilityFee;

  const handleAutoFillTestCard = () => {
    setCardNumber('4242 4242 4242 4242');
    setCardExpiry('12/28');
    setCardCvc('889');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.trim()) return;

    setIsProcessing(true);
    setProcessingStage('Simulating Payment Authorization...');

    setTimeout(() => {
      setProcessingStage('Acquiring MySQL Row Locks & Committing Transaction...');
      setTimeout(() => {
        setProcessingStage('Minting Digital QR Ticket Passes...');
        setTimeout(() => {
          setIsProcessing(false);
          onCompleteBooking({
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            paymentMethod
          });
        }, 600);
      }, 700);
    }, 700);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top back button */}
      <button
        onClick={onBack}
        disabled={isProcessing}
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors mb-6 group cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
        <span>Return to Seating Selection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Customer & Payment Form (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Customer Contact Information */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-violet-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                <span>Attendee Information</span>
              </h2>

              <div className="space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Full Legal Name (For Gate Verification)
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Email Address (Receives QR Passes)
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="e.g. student@college.edu"
                      className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Phone Number (SMS Gate Alert)
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700/80 rounded-xl text-sm text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-violet-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                  <span>Simulated Test Payment</span>
                </h2>
                <span className="text-[11px] text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-700/40 px-2 py-0.5 rounded">
                  Test Sandbox Mode
                </span>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-violet-500 bg-violet-950/40 text-white ring-1 ring-violet-500'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-violet-400" />
                  <span>Test Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-violet-500 bg-violet-950/40 text-white ring-1 ring-violet-500'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-indigo-400" />
                  <span>Simulated UPI</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('student_id')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                    paymentMethod === 'student_id'
                      ? 'border-violet-500 bg-violet-950/40 text-white ring-1 ring-violet-500'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <GraduationCap className="w-5 h-5 text-emerald-400" />
                  <span>Campus Pass</span>
                </button>
              </div>

              {/* Method Dynamic Details */}
              <div className="p-4 bg-slate-950/70 border border-slate-800/80 rounded-xl space-y-3.5">
                {paymentMethod === 'card' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Card Credentials (Safe Sandbox)</span>
                      <button
                        type="button"
                        onClick={handleAutoFillTestCard}
                        className="inline-flex items-center gap-1 text-[11px] text-violet-400 hover:text-violet-300 font-mono transition-colors"
                      >
                        <Zap className="w-3 h-3" />
                        <span>Auto-fill Test Card</span>
                      </button>
                    </div>

                    <div>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-violet-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-violet-500"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="CVC"
                          className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-violet-500"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'upi' && (
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-400">Simulated Virtual Payment Address (VPA)</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@okhdfcbank"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-violet-500"
                    />
                    <p className="text-[11px] text-slate-400">
                      Simulates instant peer-to-merchant UPI payment authorization with simulated push approval.
                    </p>
                  </div>
                )}

                {paymentMethod === 'student_id' && (
                  <div className="space-y-2">
                    <label className="block text-xs text-slate-400">Student Roll No / Campus ID</label>
                    <input
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="CS-2026-DBMS-892"
                      className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-violet-500"
                    />
                    <p className="text-[11px] text-slate-400">
                      Directly verifies through college campus student registration database table.
                    </p>
                  </div>
                )}
              </div>

              {/* Submit CTA */}
              <div>
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-violet-900/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80 disabled:cursor-wait"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>{processingStage}</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-violet-300" />
                      <span>Authorize Payment (${grandTotal.toFixed(2)}) & Confirm Seats</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-400" />
                <span>Simulated test sandbox for Academic DBMS demonstration</span>
              </div>

            </div>

          </form>
        </div>

        {/* Right: Booking Summary Receipt (5 cols) */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 pb-3 border-b border-slate-800">
              Order Reservation Summary
            </h3>

            {/* Event Overview */}
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white leading-snug">
                {event.title}
              </h4>
              <p className="text-xs text-slate-400">
                {event.venue?.name} · {event.venue?.city}
              </p>
              <p className="text-xs text-violet-400 font-mono">
                {new Date(event.event_date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })} · Doors {event.doors_open}
              </p>
            </div>

            {/* Seats Allocated */}
            <div className="space-y-2 pt-3 border-t border-slate-800/80">
              <span className="text-xs font-semibold text-slate-300 block">
                Reserved Seats ({selectedSeats.length})
              </span>
              <div className="space-y-2">
                {selectedSeats.map(seat => (
                  <div 
                    key={seat.seat_id}
                    className="p-2.5 bg-slate-950/70 border border-slate-800/80 rounded-lg flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-semibold text-white block">
                        {seat.section}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        Row {seat.row_letter}, Seat {seat.seat_number}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-violet-300 tabular-nums">
                      ${seat.price.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 pt-3 border-t border-slate-800 text-xs">
              <div className="flex items-center justify-between text-slate-400">
                <span>Seats Subtotal</span>
                <span className="font-mono text-slate-200 tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-400">
                <span>Facility & Processing Fee</span>
                <span className="font-mono text-slate-200 tabular-nums">${facilityFee.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-white pt-2 border-t border-slate-800">
                <span>Total Due</span>
                <span className="font-mono text-violet-300 tabular-nums">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Security note */}
            <div className="pt-2 text-[11px] text-slate-400 leading-relaxed">
              Upon successful authorization, unique digital tickets with anti-duplicate QR signatures will be generated in the database.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
