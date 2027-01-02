import React from 'react';
import { Sparkles, HeartHandshake, ShieldCheck, Award, Users, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-14 text-cream-100 shadow-xl border-2 border-gold-400">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Approach to Pilgrimage Planning</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              About Make You Kashi Trip &amp; Kashi Pilgrimage Planning
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-4 leading-relaxed">
              Make You Kashi Trip helps travellers with Kashi pilgrimage planning and itineraries for Varanasi and nearby destinations.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gold-200">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-700 bg-saffron-100 px-3 py-1 rounded-full">
              Kashi Pilgrimage Planning
            </span>
            <h2 className="font-playfair font-bold text-3xl text-maroon-900">
              Plan a Varanasi Visit Around Your Needs
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Use the package listings to compare destinations, duration, day-by-day activities, pickup details and inclusions for a Kashi pilgrimage or a wider multi-city journey.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Each package page includes the available itinerary details and a booking request form. For a custom plan, contact the team with your travel dates, group size, destinations and any questions about temple visits.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-sm font-semibold text-maroon-800">
              <Link to="/packages" className="underline underline-offset-4">Compare yatra packages</Link>
              <Link to="/guide" className="underline underline-offset-4">Read the darshan planning guide</Link>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-gold-300 h-80 sm:h-96">
            <img
              src="/images/assi-ghat-ganga-aarti-480.webp"
              alt="Devotees experiencing the sacred Ganga Aarti in Varanasi"
              width="480"
              height="360"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src = '/images/assi-ghat-ganga-aarti-480.webp';
              }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 4 Pillars of Seva */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="font-playfair font-bold text-lg text-maroon-900">Clear Package Details</h3>
            <p className="text-xs text-stone-600">
              Review the listed price, inclusions and exclusions on each package page before sending a booking request.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="font-playfair font-bold text-lg text-maroon-900">Ritual Information</h3>
            <p className="text-xs text-stone-600">
              Some itineraries list specific temple visits and rituals. Check each package page for its details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <HeartHandshake className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="font-playfair font-bold text-lg text-maroon-900">Route &amp; Pickup Details</h3>
            <p className="text-xs text-stone-600">
              Check each itinerary for the stated route and pickup/drop points, and ask about arrangements that are important to your group.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="font-playfair font-bold text-lg text-maroon-900">Experiences Across Kashi</h3>
            <p className="text-xs text-stone-600">
              Explore the ghats, temple visits and local experiences described on the Experiences page and in package itineraries.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-maroon-900 rounded-3xl p-8 sm:p-12 text-cream-100 text-center border-2 border-gold-400 space-y-4">
          <h3 className="font-playfair font-bold text-2xl sm:text-3xl text-gold-300">
            Start Planning Your Kashi Pilgrimage
          </h3>
          <p className="text-stone-300 text-sm max-w-xl mx-auto">
            Share your dates, destinations and travel requirements with the team to ask about a package or custom itinerary.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-block bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-maroon-950 font-bold px-8 py-3 rounded-full text-sm shadow-lg transition-all"
            >
              Contact Our Yatra Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

