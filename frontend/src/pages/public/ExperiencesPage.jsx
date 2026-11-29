import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Compass, Flame, Sunrise, HeartHandshake, Eye, ArrowRight } from 'lucide-react';

export default function ExperiencesPage() {
  const experiences = [
    {
      title: 'Dashashwamedh Maha Ganga Aarti',
      tagline: 'The Grand Cosmic Invocation of Mother Ganga',
      image: '/images/assi-ghat-ganga-aarti.jpg',
      description: 'Every evening at dusk, young Vedic priests in saffron robes perform a rhythmic ritual with multi-tiered brass lamps weighing several kilograms. The synchrony of conch shells (shankha), bells, brass lamps, and devotional chants creates an electric aura that echoes across the dark waters of Mother Ganga.',
      highlights: ['VIP private boat vantage point away from the crowded stairs', 'Floating deepdaan (flower lamps) offered to Ganga', 'Explanations by our resident Vedic scholar on the mantras']
    },
    {
      title: 'Subah-e-Banaras Dawn Boat Odyssey',
      tagline: 'When the Sun Blesses Lord Shiva’s Abode',
      image: '/images/assi-ghat.jpg',
      description: 'At 5:00 AM, the sacred city wakes to the resonance of morning Ragas, Shehnai music, and Surya Pranam at Assi Ghat. Cruising past 84 historic stone ghats built by Marathas, Rajputs, and Scindias as the golden sun rises over the eastern horizon is an awakening that devotees remember for lifetimes.',
      highlights: ['Private hand-rowed wooden or electric bajra boat', 'Panoramic cruise covering Assi, Tulsi, Harishchandra, and Manikarnika', 'Authentic Banarasi morning breakfast of hot Kachori and Jalebi']
    },
    {
      title: 'Shri Kashi Vishwanath Jyotirlinga Darshan',
      tagline: 'The Axis Mundi of Hindu Spiritual Geography',
      image: '/images/vishwanath-temple.jpg',
      description: 'As one of the twelve sacred Jyotirlingas, Kashi Vishwanath is the eternal abode of Lord Shiva. The newly expanded 50,000 sq. meter Vishwanath Dham corridor seamlessly connects the temple to the banks of Ganga, creating a grand pathway of red sandstone pillars, fountains, and spiritual halls.',
      highlights: ['Sugam Darshan queue assistance without long waits', 'Personalized Rudrabhishek pooja inside the Garbhagriha', 'Visit to Mata Annapurna and Kotwal Kaal Bhairav']
    },
    {
      title: 'Sarnath Deer Park & Dhamek Stupa',
      tagline: 'Where the Wheel of Dharma First Turned',
      image: '/images/varanasi.jpg',
      description: 'Just 10 km from Varanasi lies the serene deer park of Sarnath, where Gautama Buddha delivered his first discourse after attaining enlightenment. The colossal 5th-century Dhamek Stupa and the Ashoka Pillar with India’s National Emblem radiate ancient meditative peace.',
      highlights: ['Guided tour of Dhamek Stupa and Mulagandha Kuti Vihara', 'Visit to the Sarnath Archeological Museum (Lion Capital of Ashoka)', 'Quiet meditation garden walk']
    },
    {
      title: 'Manikarnika & Harishchandra Ghats',
      tagline: 'The Gateway to Mukti (Spiritual Liberation)',
      image: '/images/manikarnikaghat.jpg',
      description: 'In Kashi, death is not feared—it is revered as the ultimate liberation (Mahamashan). According to the Puranas, Lord Shiva whispers the Taraka Mantra into the ears of all who transition here. Observing the eternal pyres from a boat brings a profound, humbling peace about the transient nature of life.',
      highlights: ['Respectful boat observation with philosophical discourse', 'Historical context of King Harishchandra’s sacrifice', 'Profound spiritual contemplation on detachment']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-maroon-950 via-maroon-900 to-maroon-950 rounded-3xl p-8 sm:p-14 text-cream-100 shadow-2xl border-2 border-gold-400 relative overflow-hidden">
          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sacred Living Traditions</span>
            </div>
            <h1 className="font-playfair font-bold text-3xl sm:text-5xl text-white tracking-tight">
              Spiritual Experiences of Kashi
            </h1>
            <p className="text-stone-300 text-sm sm:text-base mt-4 leading-relaxed">
              Varanasi is not merely a geographic location; it is an energetic vortex where time bends, rituals endure unbroken for millennia, and the divine meets human consciousness.
            </p>
          </div>
        </div>
      </div>

      {/* Experiences Showcase */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-200 ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image (5 cols) */}
            <div className={`lg:col-span-5 h-64 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-md border border-gold-300 ${
              idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
            }`}>
              <img
                src={exp.image}
                alt={`${exp.title} - ${exp.tagline}`}
                onError={(e) => {
                  e.currentTarget.src = '/images/assi-ghat-ganga-aarti.jpg';
                }}
                className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Description & Points (7 cols) */}
            <div className={`lg:col-span-7 space-y-4 ${
              idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
            }`}>
              <div className="inline-flex items-center space-x-2 text-gold-700 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-gold-600" />
                <span>{exp.tagline}</span>
              </div>
              <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-maroon-900">
                {exp.title}
              </h2>
              <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                {exp.description}
              </p>

              <div className="pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  What Make You Kashi Trip Arranges:
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-stone-600">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="text-gold-600 font-bold">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link
                  to="/packages"
                  className="inline-flex items-center space-x-2 bg-maroon-800 hover:bg-maroon-900 text-gold-200 px-5 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>Explore Yatras with this Experience</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

