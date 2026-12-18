import React from 'react';
import { Clock, ShieldAlert, Sparkles, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GuidePage() {
  const visitChecks = [
    { name: 'Temple timings', label: 'Check before travel', desc: 'Temple schedules may change. Confirm the latest timings through current official temple information.' },
    { name: 'Darshan arrangements', label: 'Confirm availability', desc: 'Check the current entry and booking process, including whether any arrangement requires advance registration.' },
    { name: 'Items and entry rules', label: 'Review current guidance', desc: 'Check the temple’s current rules for permitted items, dress and entry procedures before your visit.' },
    { name: 'Aarti schedule', label: 'Verify for your date', desc: 'Confirm the aarti schedule for your travel date rather than relying on an old timetable.' },
  ];

  const mandatoryGuidelines = [
    { title: 'Confirm entry requirements', desc: 'Review the current official guidance for entry, darshan arrangements and any registration needed for your visit.' },
    { title: 'Check permitted items', desc: 'Rules for belongings and security procedures can change. Check the latest temple instructions and plan what to carry accordingly.' },
    { title: 'Ask about darshan assistance', desc: 'If a package mentions darshan assistance, confirm what it covers and whether any arrangements depend on availability or temple rules.' },
    { title: 'Plan nearby visits separately', desc: 'If you also want to visit other temples or ghats, check their locations, opening information and access arrangements for your travel date.' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-12 text-cream-100 shadow-xl border-2 border-gold-400">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Devotee Hand-Book</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Kashi Vishwanath Sugam Darshan Booking Guide
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
              Planning Kashi Vishwanath Sugam Darshan booking? Check the temple’s current official booking guidance, timings and entry rules before you travel. A package enquiry is separate from a temple-entry reservation.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Visual Corridor Showcase */}
        <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-gold-300 relative h-64 sm:h-80">
          <img
            src="/images/vishwanath-temple-480.webp"
            alt="Shri Kashi Vishwanath Temple Corridor and Darshan Pathway"
            width="480"
            height="360"
            fetchPriority="high"
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = '/images/assi-ghat-ganga-aarti-480.webp';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/85 via-maroon-950/20 to-transparent flex items-end p-6 sm:p-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-gold-400 bg-maroon-900/80 px-3 py-1 rounded-full border border-gold-400/40">
                Varanasi Dham Corridor
              </span>
              <p className="font-playfair text-2xl sm:text-3xl font-bold text-white mt-2">
                Kashi Vishwanath Temple Visit Planning
              </p>
            </div>
          </div>
        </div>

        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
          <h2 className="font-playfair font-bold text-2xl text-maroon-900 mb-4">
            Kashi Vishwanath Sugam Darshan Booking: What to Check
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            For Kashi Vishwanath Sugam Darshan booking, check the temple’s current official guidance for availability, timings and any required registration. These arrangements can change, so confirm details directly with the temple before travelling.
          </p>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed mt-3">
            The 3-day Divine Kashi Darshan itinerary lists assistance with VIP Sugam Darshan. A Make You Kashi Trip booking request is for the travel package, not an official temple ticket or entry reservation; confirm the assistance and its availability for your dates.
          </p>
          <Link
            to="/packages/divine-kashi-darshan-3d2n"
            className="inline-block mt-4 text-sm font-semibold text-maroon-800 underline underline-offset-4"
          >
            View the Kashi Vishwanath tour package
          </Link>
        </section>

        {/* Shri Kashi Vishwanath Aarti Timings Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
          <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gold-100">
            <Clock className="w-6 h-6 text-gold-600" />
            <div>
              <h2 className="font-playfair font-bold text-2xl text-maroon-900">
                Kashi Vishwanath Darshan &amp; Aarti Planning
              </h2>
              <p className="text-xs text-stone-500">Schedules and entry arrangements can change. Confirm current information through official temple channels.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {visitChecks.map((aarti, idx) => (
              <div key={idx} className="bg-cream-100 p-5 rounded-2xl border border-gold-300/80 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gold-800 uppercase tracking-wider block">
                    {aarti.label}
                  </span>
                  <h4 className="font-playfair font-bold text-lg text-maroon-900 mt-1 mb-2">
                    {aarti.name}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {aarti.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mandatory Guidelines & Dress Code */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
          <h2 className="font-playfair font-bold text-2xl text-maroon-900 mb-6 pb-4 border-b border-gold-100 flex items-center space-x-2">
            <ShieldAlert className="w-6 h-6 text-saffron-600" />
            <span>Before Your Temple Visit</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mandatoryGuidelines.map((g, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <h3 className="font-playfair font-bold text-base text-maroon-900 flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{g.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How to Reach & Best Time */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 space-y-4">
            <h3 className="font-playfair font-bold text-xl text-maroon-900 flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-saffron-600" />
              <span>Plan Your Arrival in Varanasi</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
              <li>
                <strong>Arrival point:</strong> Check the pickup and drop locations on your selected package and share your arrival details when you send a booking request.
              </li>
              <li>
                <strong>Transfers:</strong> Review the listed inclusions to see whether transfers are included. Confirm the pickup point and timing for your travel date.
              </li>
              <li>
                <strong>Multi-city routes:</strong> For a journey that includes Ayodhya or Prayagraj, check the package itinerary for route order, travel days and stated transfers.
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 space-y-4">
            <h3 className="font-playfair font-bold text-xl text-maroon-900 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-saffron-600" />
              <span>Choose Your Travel Dates</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
              <li>
                <strong>Check the schedule:</strong> Temple timings and local arrangements may vary by date. Verify current information before confirming travel.
              </li>
              <li>
                <strong>Festival dates:</strong> If you are travelling for a festival or special observance, check the confirmed dates, local advisories and package availability.
              </li>
              <li>
                <strong>Allow flexibility:</strong> Consider time for temple visits, local travel and any schedule changes when planning your itinerary.
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap justify-center gap-4 lg:col-span-2">
            <Link to="/packages" className="rounded-xl bg-maroon-800 px-6 py-3 text-sm font-semibold text-gold-200">
              Compare Kashi and Varanasi tour packages
            </Link>
            <Link to="/contact" className="rounded-xl border border-maroon-800 px-6 py-3 text-sm font-semibold text-maroon-800">
              Ask about darshan and pickup details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

