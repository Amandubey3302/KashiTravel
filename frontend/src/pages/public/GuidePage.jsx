import React from 'react';
import { Clock, ShieldAlert, Sparkles, MapPin, Calendar, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GuidePage() {
  const aartiTimings = [
    { name: 'Mangala Aarti', time: '3:00 AM - 4:00 AM', desc: 'The most sacred awakening aarti. Must be pre-booked 1-2 months in advance.' },
    { name: 'Bhog Aarti (Mid-day)', time: '11:15 AM - 12:20 PM', desc: 'Sacred naivedyam offering to the Jyotirlinga.' },
    { name: 'Sandhya Aarti (Dusk)', time: '7:00 PM - 8:15 PM', desc: 'Magnificent evening flower and sandalwood shringar.' },
    { name: 'Shayan Aarti (Night)', time: '10:30 PM - 11:00 PM', desc: 'Concluding night aarti putting Mahadev to rest.' },
  ];

  const mandatoryGuidelines = [
    { title: 'Sparsh Darshan Dress Code', desc: 'For touching the Shiva Linga during Rudrabhishek or morning Sparsh Darshan, men must wear unstitched Dhoti (traditional pitambar/white) without leather belts, and women must wear traditional Saree or unstitched Salwar.' },
    { title: 'Electronic Devices Prohibited', desc: 'Mobile phones, smartwatches, cameras, leather belts, and wallets are strictly prohibited inside the inner security cordon. Free secure lockers are available near Gate 4 and Vishwanath Corridor entry.' },
    { title: 'Sugam Darshan VIP Pass', desc: 'Devotees wishing to avoid general waiting queues can book a Sugam Darshan pass (₹300 government fee per person), which our Yatra coordinators facilitate directly through the Shri Kashi Vishwanath Temple Trust portal.' },
    { title: 'Order of Darshan', desc: 'Traditional Vedic protocol dictates visiting Shri Kaal Bhairav (the divine magistrate and Kotwal of Kashi) after taking Kashi Vishwanath darshan to receive authorization for your stay in holy Kashi.' }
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
              Kashi Darshan & Pilgrimage Guide
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
              Essential temple timings, dress codes, Aarti schedules, and Vedic customs to make your pilgrimage smooth, sacred, and spiritually fruitful.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Visual Corridor Showcase */}
        <div className="rounded-3xl overflow-hidden shadow-lg border-2 border-gold-300 relative h-64 sm:h-80">
          <img
            src="/images/vishwanath-temple.jpg"
            alt="Shri Kashi Vishwanath Temple Corridor and Darshan Pathway"
            onError={(e) => {
              e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/85 via-maroon-950/20 to-transparent flex items-end p-6 sm:p-8">
            <div>
              <span className="text-xs uppercase font-bold tracking-widest text-gold-400 bg-maroon-900/80 px-3 py-1 rounded-full border border-gold-400/40">
                Varanasi Dham Corridor
              </span>
              <p className="font-playfair text-2xl sm:text-3xl font-bold text-white mt-2">
                Shri Kashi Vishwanath Sanctum Sanctorum Guidelines
              </p>
            </div>
          </div>
        </div>

        {/* Shri Kashi Vishwanath Aarti Timings Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200">
          <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gold-100">
            <Clock className="w-6 h-6 text-gold-600" />
            <div>
              <h2 className="font-playfair font-bold text-2xl text-maroon-900">
                Kashi Vishwanath Temple Aarti Schedule
              </h2>
              <p className="text-xs text-stone-500">Official timings subject to lunar phases & temple trust regulations.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {aartiTimings.map((aarti, idx) => (
              <div key={idx} className="bg-cream-100 p-5 rounded-2xl border border-gold-300/80 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-gold-800 uppercase tracking-wider block">
                    {aarti.time}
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
            <span>Important Pilgrimage Protocol & Rules</span>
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
              <span>How to Reach Varanasi</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
              <li>
                <strong>By Air:</strong> Lal Bahadur Shastri International Airport (VNS) is located at Babatpur, 26 km from Varanasi city. Direct flights connect from Delhi, Mumbai, Bengaluru, Hyderabad, and Kolkata.
              </li>
              <li>
                <strong>By Train:</strong> Varanasi Junction (VBS), Banaras Railway Station (BSBS), and Pt. Deen Dayal Upadhyaya Junction (DDU - 18 km) connect all corners of India via Vande Bharat, Rajdhani, and Superfast express trains.
              </li>
              <li>
                <strong>By Highway:</strong> Well connected via NH-19 (Golden Quadrilateral) and Purvanchal Expressway to Prayagraj, Lucknow, Ayodhya, and Patna.
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 space-y-4">
            <h3 className="font-playfair font-bold text-xl text-maroon-900 flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-saffron-600" />
              <span>Best Time to Visit</span>
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
              <li>
                <strong>October to March (Ideal Weather):</strong> Pleasant winter weather ranging between 12°C to 25°C. Perfect for sunrise boat rides, temple walks, and full-day excursions.
              </li>
              <li>
                <strong>Dev Deepawali (Kartik Purnima):</strong> 15 days after Diwali when all 84 ghats are illuminated with over 1 million earthen diyas. Advance bookings essential!
              </li>
              <li>
                <strong>Mahashivratri & Shravan Maas:</strong> Peak spiritual fervor when Lord Shiva is worshipped with extraordinary devotion and special Ganga Jal abhishek.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

