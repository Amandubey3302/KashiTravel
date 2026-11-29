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
              <span>Our Sacred Lineage</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              About Make You Kashi Trip
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-4 leading-relaxed">
              Bridging ancient Sanatan Vedic hospitality with modern pilgrim comfort. Helping thousands of seekers witness Lord Shiva’s eternal abode without stress or commercial exploitation.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gold-200">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-700 bg-saffron-100 px-3 py-1 rounded-full">
              Born on the Sacred Ghats
            </span>
            <h2 className="font-playfair font-bold text-3xl text-maroon-900">
              Preserving Vedic Sanstha & Sincere Yatri Seva
            </h2>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Make You Kashi Trip was established by generational residents and scholars of Kashi who recognized that while millions journey to Varanasi with deep devotional aspirations, they often encounter confusion, crowded alleys, unverified middlemen, and logistical stress.
            </p>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Our sacred vow (Sankalp) is simple: treat every pilgrim as an incarnation of Lord Shiva visiting our home. From pre-booking VIP Sugam Darshans to ensuring elderly parents walk with comfortable assistance, we manage every microscopic detail.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border-2 border-gold-300 h-80 sm:h-96">
            <img
              src="/images/assi-ghat-ganga-aarti.jpg"
              alt="Devotees experiencing the sacred Ganga Aarti in Varanasi"
              onError={(e) => {
                e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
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
            <h4 className="font-playfair font-bold text-lg text-maroon-900">Transparent Pricing</h4>
            <p className="text-xs text-stone-600">
              No hidden fees, no unsolicited commissions, and clear breakdowns for accommodation, boats, and temple poojas.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6 text-gold-600" />
            </div>
            <h4 className="font-playfair font-bold text-lg text-maroon-900">Verified Purohits</h4>
            <p className="text-xs text-stone-600">
              Our Vedic priests hail from traditional Kashi gurukuls and guide Rudrabhishek, Tarpan, and Pind Daan with authenticity.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <HeartHandshake className="w-6 h-6 text-gold-600" />
            </div>
            <h4 className="font-playfair font-bold text-lg text-maroon-900">Senior Care & Comfort</h4>
            <p className="text-xs text-stone-600">
              Specialized battery rickshaws, wheelchair escorts, and patient pacing tailored for venerable grandparents.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gold-200 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-gold-100 text-maroon-800 flex items-center justify-center mx-auto">
              <BookOpen className="w-6 h-6 text-gold-600" />
            </div>
            <h4 className="font-playfair font-bold text-lg text-maroon-900">Sacred Storytelling</h4>
            <p className="text-xs text-stone-600">
              Learn the profound Puranic legends, architectural secrets, and saints' histories behind every ghat and lingam.
            </p>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-maroon-900 rounded-3xl p-8 sm:p-12 text-cream-100 text-center border-2 border-gold-400 space-y-4">
          <h3 className="font-playfair font-bold text-2xl sm:text-3xl text-gold-300">
            Let Us Serve Your Family on This Auspicious Pilgrimage
          </h3>
          <p className="text-stone-300 text-sm max-w-xl mx-auto">
            Reach out directly to our pilgrimage director for bespoke itineraries, customized family packages, or corporate spiritual retreats.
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

