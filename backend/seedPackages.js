require('dotenv').config();
const mongoose = require('mongoose');
const Package = require('./models/Package');

const packagesData = [
  {
    name: 'Divine Kashi Darshan & Ganga Aarti Yatra',
    slug: 'divine-kashi-darshan-3d2n',
    tagline: 'Experience the eternal spiritual rhythm of Lord Shiva’s sacred capital',
    duration: '3 Days / 2 Nights',
    destinations: ['Varanasi (Kashi)', 'Sarnath'],
    price: 8999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kashi & Evening Maha Ganga Aarti at Dashashwamedh',
        description: 'Warm Vedic greeting upon arrival at Varanasi Airport/Railway Station. Transfer to hotel. Afternoon visit to Dashashwamedh Ghat for an exclusive sunset private boat ride to witness the world-renowned Ganga Maha Aarti.',
        activities: ['Airport/Station pick up', 'Check-in & relax', 'Private Bajra boat ride', 'Dashashwamedh Maha Aarti VIP view']
      },
      {
        day: 2,
        title: 'Subah-e-Banaras, Kashi Vishwanath Corridor & Sarnath Excursion',
        description: 'Dawn boat ride soaking in Subah-e-Banaras and sun salutations across 84 ghats. VIP Sugam Darshan at Shri Kashi Vishwanath Jyotirlinga, Annapurna Temple, and Kaal Bhairav (Kotwal of Kashi). Post lunch, drive to Sarnath where Buddha gave his first sermon.',
        activities: ['Dawn Ganga boat ride', 'Kashi Vishwanath VIP Darshan', 'Mata Annapurna temple', 'Kaal Bhairav temple', 'Sarnath Dhamek Stupa & Archeological Museum']
      },
      {
        day: 3,
        title: 'BHU Vishwanath Temple, Sankat Mochan & Departure',
        description: 'Morning visit to Birla Temple (New Kashi Vishwanath) at Banaras Hindu University, Sankat Mochan Hanuman Temple, and Durga Kund. Free time for authentic Banarasi silk saree and brass souvenir shopping before final drop.',
        activities: ['BHU Birla Temple', 'Sankat Mochan Temple', 'Durga Mandir', 'Banarasi Silk & Weaver tour', 'Departure transfer']
      }
    ],
    included: [
      '2 Nights AC accommodation as per selected category',
      'Daily Satvik breakfast and dinner',
      'All transfers and sightseeing in dedicated AC vehicle',
      'Private sunrise & evening boat rides on River Ganga',
      'Assistance for Kashi Vishwanath VIP Sugam Darshan',
      'Experienced English/Hindi speaking Vedic Yatra Guide',
      'Toll tax, parking, and driver allowances'
    ],
    excluded: [
      'Train / Airfare to and from Varanasi',
      'Personal ritual / Puja offerings or priest dakshina',
      'Camera or monument entry tickets not specified',
      'Personal laundry, telephone calls, and room service'
    ],
    images: ['/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg', '/images/varanasi.jpg'],
    featured: true,
    category: 'Kashi Special',
    type: 'Spiritual Yatra',
    overview: 'Immerse yourself in 5,000 years of living spiritual heritage. Experience Lord Shiva’s eternal city through sacred temple corridors, soulful dawn chants on the ghats, and transcendental evening aartis.',
    highlights: [
      'Private evening boat vantage point for Dashashwamedh Maha Aarti',
      'VIP Sugam Darshan at Kashi Vishwanath Jyotirlinga & Kaal Bhairav',
      'Dawn Subah-e-Banaras experiential cruise across Assi to Manikarnika',
      'Guided peaceful excursion to Lord Buddha’s sacred Sarnath deer park'
    ],
    pickupDrop: 'Varanasi Babatpur Airport / Varanasi Cantt Station',
    bestTimeToVisit: 'Throughout the year (Best: Oct to March)'
  },
  {
    name: 'Sacred Triveni: Kashi - Ayodhya - Prayagraj Pilgrimage',
    slug: 'kashi-ayodhya-prayagraj-sangam-5d4n',
    tagline: 'The ultimate holy triangle of Uttar Pradesh sacred geography',
    duration: '5 Days / 4 Nights',
    destinations: ['Varanasi (Kashi)', 'Ayodhya', 'Prayagraj (Allahabad)'],
    price: 17499,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Varanasi & Evening Ganga Aarti',
        description: 'Receive traditional welcome at Varanasi. Check-in and relax. In the evening, witness the divine Aarti at Dashashwamedh Ghat.',
        activities: ['Transfer to hotel', 'Evening Ganga Aarti from boat', 'Ghat walk']
      },
      {
        day: 2,
        title: 'Kashi Vishwanath & Journey to Holy Prayagraj',
        description: 'Early morning Darshan of Kashi Vishwanath Jyotirlinga and Kaal Bhairav. Post breakfast, drive to Prayagraj (125 km). Visit Triveni Sangam (confluence of Ganga, Yamuna & Saraswati) for holy snan and boat ride. Visit Anand Bhavan & Alopi Devi Shaktipeeth.',
        activities: ['Vishwanath Darshan', 'Drive to Prayagraj', 'Triveni Sangam holy dip & boat', 'Alopi Devi Mandir', 'Sleeping Hanuman Ji temple']
      },
      {
        day: 3,
        title: 'Prayagraj to Ayodhya Dham',
        description: 'Morning drive to Ayodhya Dham (165 km). Check into your Ayodhya hotel. In the evening, visit Saryu River Ghats for Sarayu Maha Aarti and explore Ram ki Paidi with musical fountains.',
        activities: ['Scenic drive to Ayodhya', 'Sarayu River Aarti', 'Ram Ki Paidi walk', 'Evening light show']
      },
      {
        day: 4,
        title: 'Grand Shri Ram Janmabhoomi & Ayodhya Heritage',
        description: 'Full day devoted to Maryada Purushottam Shri Ram. Grand Darshan of Ram Lalla at the newly constructed Shri Ram Janmabhoomi Mandir. Visit Hanuman Garhi, Kanak Bhavan, and Sita Ki Rasoi.',
        activities: ['Shri Ram Janmabhoomi Darshan', 'Hanuman Garhi worship', 'Kanak Bhawan divine palace', 'Dashrath Mahal']
      },
      {
        day: 5,
        title: 'Ayodhya to Varanasi / Departure',
        description: 'After breakfast, drive back to Varanasi or Ayodhya Airport/Railway Station for your onward journey carrying holy Prasad and blessings.',
        activities: ['Breakfast', 'Souvenir shopping', 'Transfer to Airport/Station']
      }
    ],
    included: [
      '4 Nights accommodation (2N Varanasi, 1N Prayagraj, 1N Ayodhya)',
      'Daily Satvik breakfast and dinner',
      'All interstate transfers and tours in private AC sedan or Innova',
      'Private boat at Dashashwamedh and Triveni Sangam',
      'Assistance for Ram Mandir & Kashi Vishwanath Darshan',
      'Dedicated Yatra coordinator'
    ],
    excluded: [
      'Airfare or train tickets',
      'Personal expenses & special ritual fees',
      'Anything not listed in inclusions'
    ],
    images: ['/images/ayodhya-ram-mandir.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: true,
    category: 'Ramayana Circuit',
    type: 'Pilgrimage Circuit',
    overview: 'Covering the three holiest pillars of Sanatan Dharma: Kashi (Moksha Puri), Prayagraj (Teerthraj & Triveni Sangam), and Ayodhya (Shri Ram Janmabhoomi). A deeply purifying soul journey.',
    highlights: [
      'Grand Ram Lalla Darshan at the new Ram Mandir Ayodhya',
      'Holy snan at Triveni Sangam in Prayagraj with boat ride',
      'Sugam Darshan at Shri Kashi Vishwanath Jyotirlinga',
      'Evening Aarti on both Ganga & holy Sarayu rivers'
    ],
    pickupDrop: 'Varanasi / Ayodhya Airport or Station',
    bestTimeToVisit: 'September to April'
  },
  {
    name: 'Grand Ramayana Circuit: Ayodhya, Janmabhoomi & Chitrakoot',
    slug: 'ramayana-circuit-ayodhya-chitrakoot-kashi-7d6n',
    tagline: 'Walk the footsteps of Lord Rama across Ayodhya, Chitrakoot, and Kashi',
    duration: '7 Days / 6 Nights',
    destinations: ['Ayodhya', 'Prayagraj', 'Chitrakoot', 'Varanasi (Kashi)'],
    price: 24999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Ayodhya & Sarayu Darshan',
        description: 'Arrive at Maharishi Valmiki International Airport Ayodhya or Ayodhya Dham Junction. Hotel check-in. Evening Sarayu River Aarti and musical laser show at Ram Ki Paidi.',
        activities: ['Arrival transfer', 'Sarayu Aarti', 'Ram Ki Paidi']
      },
      {
        day: 2,
        title: 'Ram Janmabhoomi & Sacred Ayodhya Temples',
        description: 'Morning VIP Darshan of Shri Ram Lalla. Visit Hanuman Garhi to seek Bajrangbali’s blessings, Kanak Bhavan gifted by Kaikeyi to Mata Sita, and Sugriva Kila.',
        activities: ['Ram Mandir Darshan', 'Hanuman Garhi', 'Kanak Bhavan', 'Guptar Ghat sunset']
      },
      {
        day: 3,
        title: 'Ayodhya to Prayagraj - Shringverpur Dham',
        description: 'Drive towards Prayagraj with an en-route halt at holy Shringverpur, where Lord Rama crossed Ganga with Nishadraj. Evening check-in at Prayagraj.',
        activities: ['Shringverpur visit', 'Drive to Prayagraj', 'Alopi Sankari Shaktipeeth']
      },
      {
        day: 4,
        title: 'Prayagraj Sangam to Sacred Chitrakoot',
        description: 'Holy bath at Triveni Sangam. Drive to Chitrakoot (130 km), where Lord Rama, Sita, and Lakshmana spent 11.5 years of exile. Visit Ramghat on Mandakini River.',
        activities: ['Triveni Sangam Snan', 'Drive to Chitrakoot', 'Ramghat Mandakini Aarti']
      },
      {
        day: 5,
        title: 'Chitrakoot Forest Excursion: Kamadgiri, Gupt Godavari & Sphatik Shila',
        description: 'Perform Kamadgiri Parikrama. Explore Gupt Godavari caves, Sati Anusuya Ashram, Hanuman Dhara, and Sphatik Shila having impressions of Lord Rama’s feet.',
        activities: ['Kamadgiri Parikrama', 'Gupt Godavari caves', 'Sphatik Shila', 'Sati Anusuya Ashram']
      },
      {
        day: 6,
        title: 'Chitrakoot to Varanasi (Kashi)',
        description: 'Scenic journey to Varanasi. Check in to your hotel. Evening private boat ride along Dashashwamedh Ghat for Ganga Aarti.',
        activities: ['Drive to Varanasi', 'Evening Ganga Aarti VIP Boat']
      },
      {
        day: 7,
        title: 'Kashi Vishwanath Darshan & Departure',
        description: 'Morning Kashi Vishwanath temple corridor darshan, Mata Annapurna, Kaal Bhairav, and transfer to Varanasi Airport/Station for departure.',
        activities: ['Kashi Vishwanath Darshan', 'Kaal Bhairav', 'Departure transfer']
      }
    ],
    included: [
      '6 Nights hotel accommodation (2N Ayodhya, 1N Prayagraj, 2N Chitrakoot, 1N Varanasi)',
      'Daily breakfast and dinner (pure vegetarian Satvik)',
      'All interstate transfers and sightseeing by dedicated AC cab',
      'Boat rides at Sarayu, Triveni Sangam, and Ganga',
      'Assistance at all major pilgrimage shrines',
      'Vedic guide support in Chitrakoot & Ayodhya'
    ],
    excluded: [
      'Airfare / train journey fare',
      'Special Abhishek charges / dakshina',
      'Personal expenses'
    ],
    images: ['/images/ayodhya-ram-mandir.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: true,
    category: 'Ramayana Circuit',
    type: 'Pilgrimage Circuit',
    overview: 'Trace the divine epic of Ramayana across its sacred epicenters: birthplace Ayodhya, Sangam at Prayag, the deep meditative exile woods of Chitrakoot, and the moksha capital of Kashi.',
    highlights: [
      'Complete Ram Janmabhoomi & Kanak Bhawan pilgrimage',
      'Deep exploration of sacred Chitrakoot caves & Kamadgiri',
      'Triveni Sangam holy bath where 3 sacred rivers unite',
      'Breathtaking Ganga & Sarayu evening aartis'
    ],
    pickupDrop: 'Ayodhya Airport (In) / Varanasi Airport (Out)',
    bestTimeToVisit: 'October to March'
  },
  {
    name: 'Maha Shaktipeeth Yatra: Kashi & Vindhyachal Dham',
    slug: 'kashi-shaktipeeth-vindhyachal-darshan-4d3n',
    tagline: 'Divine blessings of Maa Vindhyavasini, Maa Vishalakshi & Maa Annapurna',
    duration: '4 Days / 3 Nights',
    destinations: ['Varanasi (Kashi)', 'Vindhyachal', 'Chunar'],
    price: 12999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kashi & Vishalakshi Shaktipeeth Darshan',
        description: 'Warm reception at Varanasi. Visit Maa Vishalakshi Shaktipeeth, one of the 51 sacred Shaktipeethas where Mata Sati’s earrings fell. Evening Ganga Aarti.',
        activities: ['Pick-up & check-in', 'Maa Vishalakshi Darshan', 'Dashashwamedh Ganga Aarti']
      },
      {
        day: 2,
        title: 'Excursion to Holy Vindhyachal Trikon Parikrama',
        description: 'Drive to Vindhyachal Dham (70 km). Perform the sacred Trikon Yatra visiting Maa Vindhyavasini Temple, Maa Kali Khoh Temple situated inside a scenic cave, and Maa Ashtabhuja Temple atop the hill. Return to Kashi by evening.',
        activities: ['Maa Vindhyavasini Darshan', 'Kali Khoh cave temple', 'Ashtabhuja temple ropeway/steps', 'Trikon Parikrama completion']
      },
      {
        day: 3,
        title: 'Kashi Vishwanath, Annapurna Swarn Darshan & Sankat Mochan',
        description: 'Morning darshan at Shri Kashi Vishwanath Jyotirlinga, Maa Annapurna (Goddess of nourishment), Durga Kund temple, and Sankat Mochan Hanuman Ji.',
        activities: ['Kashi Vishwanath Jyotirlinga', 'Maa Annapurna temple', 'Durga Mandir', 'Evening boat cruise']
      },
      {
        day: 4,
        title: 'Subah-e-Banaras & Departure',
        description: 'Sunrise boat cruise across the ghats. Enjoy authentic Banarasi breakfast (Kachori Jalebi). Transfer to Airport or Railway Station.',
        activities: ['Dawn boat ride', 'Local breakfast', 'Departure drop']
      }
    ],
    included: [
      '3 Nights AC hotel stay in Varanasi',
      'Daily Satvik breakfast and dinner',
      'Full day private excursion to Vindhyachal Dham in AC vehicle',
      'All local sightseeing and boat rides in Kashi',
      'Priest assistance for Shaktipeeth Darshan',
      'All toll, parking, and driver allowances'
    ],
    excluded: [
      'Air/Train fares',
      'Special Hawan / Chandi Path dakshina',
      'Personal expenses'
    ],
    images: ['/images/vindhyachal.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg'],
    featured: true,
    category: 'Shaktipeeth Yatra',
    type: 'Spiritual Yatra',
    overview: 'Seek the blessings of supreme Divine Mother energy. This package combines the powerful Shaktipeeths of Kashi (Maa Vishalakshi, Maa Annapurna) with the revered hill temple of Maa Vindhyavasini at Vindhyachal.',
    highlights: [
      'Full Trikon Parikrama of Vindhyachal Dham (Vindhyavasini, Kali Khoh, Ashtabhuja)',
      'Sacred darshan of Maa Vishalakshi Shaktipeeth in Kashi',
      'Golden Darshan of Maa Annapurna with Kashi Vishwanath',
      'Peaceful sunrise cruise on holy Mother Ganga'
    ],
    pickupDrop: 'Varanasi Babatpur Airport / Cantt Railway Station',
    bestTimeToVisit: 'Navratri, September to April'
  },
  {
    name: 'Moksha & Pind Daan Special Yatra: Kashi & Gaya',
    slug: 'kashi-gaya-pind-daan-mukti-yatra-4d3n',
    tagline: 'Fulfill your sacred duty towards ancestors at holy Kashi and Vishnupad Gaya',
    duration: '4 Days / 3 Nights',
    destinations: ['Varanasi (Kashi)', 'Gaya', 'Bodh Gaya'],
    price: 14499,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Varanasi & Ganga Rituals',
        description: 'Pick up from Varanasi station/airport. Check in to hotel. Perform initial holy ablution and Pitra Tarpan on Manikarnika or Harishchandra Ghat with authorized Vedic Tirth Purohit. Evening Ganga Aarti.',
        activities: ['Arrival transfer', 'Manikarnika / Harishchandra Ghat Tarpan', 'Dashashwamedh Aarti']
      },
      {
        day: 2,
        title: 'Kashi to Holy Gaya Dham',
        description: 'Early morning departure to Gaya Dham (250 km, approx 5.5 hrs). Check into hotel in Bodh Gaya/Gaya. Evening visit to Vishnupad Temple complex and Falgu River bank.',
        activities: ['Scenic drive to Gaya', 'Vishnupad Temple darshan', 'Falgu River darshan']
      },
      {
        day: 3,
        title: 'Sacred Pind Daan Rituals at Gaya & Bodh Gaya Sightseeing',
        description: 'Complete Vedic Pind Daan rituals under the guidance of Gaya Pandas at Vishnupad, Falgu River, and Akshayavat (the eternal banyan tree). Post lunch, visit the serene Mahabodhi Temple UNESCO World Heritage Site in Bodh Gaya.',
        activities: ['Vedic Pind Daan ritual', 'Akshayavat parikrama', 'Mahabodhi Temple', 'Bodhi Tree meditation']
      },
      {
        day: 4,
        title: 'Gaya to Varanasi Return / Departure',
        description: 'Morning breakfast and return drive to Varanasi for departure flight/train or drop at Gaya Airport/Railway Station as per your choice.',
        activities: ['Breakfast', 'Return journey / Airport drop']
      }
    ],
    included: [
      '3 Nights accommodation (1N Varanasi, 2N Bodh Gaya/Gaya)',
      'Satvik vegetarian meals (Breakfast & Dinner)',
      'Dedicated AC vehicle for all transfers and excursions',
      'Assistance by authentic Tirth Purohit for Pind Daan arrangements',
      'VIP Darshan coordination at Vishnupad temple'
    ],
    excluded: [
      'Samagri kit & Purohit Dakshina (voluntary as per devotee choice)',
      'Train / Air tickets',
      'Personal expenses'
    ],
    images: ['/images/manikarnikaghat.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: true,
    category: 'Rituals & Pind Daan',
    type: 'Spiritual Yatra',
    overview: 'In Hindu scriptures, performing Pind Daan at Kashi and Gaya ensures liberation (Moksha) for 21 generations of ancestors. We provide seamless, respectful, and fully authentic assistance with traditional Vedic priests.',
    highlights: [
      'Full Pind Daan ceremony at Falgu River, Vishnupad & Akshayavat',
      'Authentic Vedic Tirth Purohits with transparent guidance',
      'Kashi Vishwanath Jyotirlinga darshan and Ganga Tarpan',
      'Visit to UNESCO World Heritage Mahabodhi Temple'
    ],
    pickupDrop: 'Varanasi / Gaya Airport or Railway Station',
    bestTimeToVisit: 'Pitru Paksha or anytime throughout the year'
  },
  {
    name: 'Maha Jyotirlinga Conclave: Kashi Vishwanath to Mahakaleshwar',
    slug: 'ujjain-omkareshwar-kashi-maha-jyotirlinga-6d5n',
    tagline: 'Connect the energy centers of Lord Shiva from the Ghats of Ganga to Shipra & Narmada',
    duration: '6 Days / 5 Nights',
    destinations: ['Varanasi (Kashi)', 'Ujjain', 'Omkareshwar'],
    price: 27999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Varanasi & Kashi Vishwanath Darshan',
        description: 'Receive VIP welcome at Varanasi. Check-in and proceed to Shri Kashi Vishwanath Jyotirlinga for evening Abhishek/Darshan, followed by Dashashwamedh Maha Aarti.',
        activities: ['Airport pickup', 'Kashi Vishwanath Darshan', 'Ganga Aarti']
      },
      {
        day: 2,
        title: 'Kaal Bhairav & Flight/Train to Indore/Ujjain',
        description: 'Morning visit to Kotwal of Kashi Kaal Bhairav and BHU Vishwanath Temple. Transfer to airport/station for transit to Indore/Ujjain. Evening check-in at Ujjain.',
        activities: ['Kaal Bhairav temple', 'Transit to Ujjain', 'Check-in hotel']
      },
      {
        day: 3,
        title: 'Mahakaleshwar Bhasma Aarti & Mahakal Lok Corridor',
        description: 'Witness the iconic early morning Bhasma Aarti at Shri Mahakaleshwar Jyotirlinga (Dakshinmukhi). Post breakfast, explore the grand Mahakal Lok corridor, Harsiddhi Shaktipeeth, and Kaal Bhairav temple of Ujjain.',
        activities: ['Bhasma Aarti assistance', 'Mahakal Lok corridor', 'Harsiddhi Shaktipeeth', 'Ram Ghat on Shipra']
      },
      {
        day: 4,
        title: 'Ujjain to Holy Omkareshwar Jyotirlinga',
        description: 'Morning drive to Omkareshwar on the island of Mandhata in holy River Narmada (140 km). Darshan of Omkareshwar & Mamleshwar Jyotirlinga. Sacred boat parikrama on Narmada.',
        activities: ['Drive to Omkareshwar', 'Omkareshwar Jyotirlinga', 'Mamleshwar temple', 'Narmada River boat']
      },
      {
        day: 5,
        title: 'Omkareshwar to Maheshwar Heritage Ghats & Indore',
        description: 'Visit the historic Ahilya Fort and exquisite ghats of Maheshwar. Savor royal Malwa architecture. Evening drive to Indore and experience 56 Dukan & Sarafa night food bazaar.',
        activities: ['Maheshwar fort & temples', 'Narmada ghats', 'Indore food heritage walk']
      },
      {
        day: 6,
        title: 'Indore Departure',
        description: 'Visit Khajrana Ganesh temple in Indore before final drop at Indore Devi Ahilyabai Holkar Airport for return flight.',
        activities: ['Khajrana Ganesh', 'Airport drop']
      }
    ],
    included: [
      '5 Nights premium/standard hotel accommodation',
      'Daily Satvik breakfast and dinner',
      'All local and intercity transport in AC vehicle',
      'Coordination for Mahakaleshwar & Kashi Vishwanath darshans',
      'Boat ride in River Narmada and River Ganga',
      'Driver allowances, toll and parking'
    ],
    excluded: [
      'Flight tickets between Varanasi and Indore',
      'Bhasma Aarti government registration fee',
      'Personal expenses'
    ],
    images: ['/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg', '/images/varanasi.jpg'],
    featured: true,
    category: 'Jyotirlinga Darshan',
    type: 'VIP Darshan',
    overview: 'Combine three of India’s most revered Jyotirlingas in one grand pilgrimage: Kashi Vishwanath in Uttar Pradesh with Mahakaleshwar and Omkareshwar in Madhya Pradesh.',
    highlights: [
      'Darshan of 3 holy Jyotirlingas: Kashi Vishwanath, Mahakaleshwar, Omkareshwar',
      'Bhasma Aarti at Mahakaleshwar temple',
      'Holy rivers confluence: Mother Ganga, Shipra, and Narmada',
      'Grand new Mahakal Lok corridor experience in Ujjain'
    ],
    pickupDrop: 'Varanasi Airport (In) / Indore Airport (Out)',
    bestTimeToVisit: 'August to March'
  },
  {
    name: 'Braj Bhumi to Kashi Divine Circuit: Vrindavan, Mathura & Banaras',
    slug: 'vrindavan-mathura-braj-bhumi-to-kashi-5d4n',
    tagline: 'From Lord Krishna’s Leela Bhumi to Lord Shiva’s Anand Van',
    duration: '5 Days / 4 Nights',
    destinations: ['Mathura', 'Vrindavan', 'Varanasi (Kashi)'],
    price: 18499,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Mathura - Shri Krishna Janmabhoomi',
        description: 'Pick up from Delhi Airport or Mathura Junction. Visit Shri Krishna Janmabhoomi temple complex, Dwarkadhish temple, and Vishram Ghat on Yamuna.',
        activities: ['Krishna Janmabhoomi', 'Dwarkadhish temple', 'Yamuna Aarti at Vishram Ghat']
      },
      {
        day: 2,
        title: 'Vrindavan Dham: Banke Bihari, Prem Mandir & ISKCON',
        description: 'Full day immersed in Vrindavan. Seek darshan at world-renowned Thakur Banke Bihari Ji, Radha Raman Temple, Nidhivan, and evening magnificent illuminated Prem Mandir.',
        activities: ['Banke Bihari Ji Darshan', 'Radha Raman Mandir', 'Nidhivan holy groves', 'Prem Mandir light show']
      },
      {
        day: 3,
        title: 'Govardhan Parikrama & Transit to Varanasi',
        description: 'Morning visit to holy Govardhan Hill and Radha Kund. Afternoon express train (Vande Bharat) or flight to Varanasi. Evening welcome in Kashi.',
        activities: ['Govardhan Darshan', 'Radha Kund', 'Transit to Kashi', 'Check-in hotel']
      },
      {
        day: 4,
        title: 'Kashi Vishwanath, Annapurna & Maha Ganga Aarti',
        description: 'Morning VIP Darshan at Kashi Vishwanath temple corridor. Visit Kaal Bhairav and Sankat Mochan. In evening, private boat ride for Dashashwamedh Aarti.',
        activities: ['Kashi Vishwanath Corridor', 'Kaal Bhairav', 'Sankat Mochan', 'Evening Boat Aarti']
      },
      {
        day: 5,
        title: 'Subah-e-Banaras & Departure',
        description: 'Morning sunrise boat ride admiring ancient ghats architecture. Breakfast and transfer to Varanasi Airport/Station.',
        activities: ['Dawn boat ride', 'Silk market visit', 'Airport drop']
      }
    ],
    included: [
      '4 Nights accommodation (2N Vrindavan/Mathura, 2N Varanasi)',
      'Daily Satvik breakfast and dinner',
      'All local transfers and sightseeing in dedicated AC vehicle',
      'Boat rides on River Yamuna and River Ganga',
      'Temple coordinator support at Banke Bihari & Kashi Vishwanath'
    ],
    excluded: [
      'Intercity train/flight ticket (Mathura/Delhi to Varanasi)',
      'Personal puja dakshina',
      'Personal expenses'
    ],
    images: ['/images/vrindavan.webp', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Heritage & Culture',
    type: 'Pilgrimage Circuit',
    overview: 'Unite the celestial vibrations of Radha-Krishna with Shiva-Shakti. Experience the sweet devotional mood of Vrindavan followed by the deep meditative atmosphere of Banaras.',
    highlights: [
      'Thakur Banke Bihari Ji and Prem Mandir in Vrindavan',
      'Shri Krishna Janmabhoomi sanctum sanctorum in Mathura',
      'Shri Kashi Vishwanath Jyotirlinga and evening Ganga Aarti',
      'Spiritual synergy of holy River Yamuna and holy Mother Ganga'
    ],
    pickupDrop: 'Delhi / Mathura (In) and Varanasi (Out)',
    bestTimeToVisit: 'September to March (Special: Janmashtami / Holi)'
  },
  {
    name: 'Subah-e-Banaras Weekend Spiritual Bliss',
    slug: 'subah-e-banaras-weekend-spiritual-bliss-2d1n',
    tagline: 'Quick 48-hour revitalizing pilgrimage designed for busy devotees',
    duration: '2 Days / 1 Night',
    destinations: ['Varanasi (Kashi)'],
    price: 6499,
    itinerary: [
      {
        day: 1,
        title: 'Arrival, Kashi Vishwanath & Evening Ganga Aarti',
        description: 'Morning arrival at Varanasi. Prompt check-in. Afternoon Darshan at Kashi Vishwanath Corridor and Mata Annapurna. Sunset boat ride to witness Dashashwamedh Maha Aarti.',
        activities: ['Station/Airport pickup', 'Vishwanath VIP Darshan', 'Evening Boat Aarti', 'Ghats stroll']
      },
      {
        day: 2,
        title: 'Subah-e-Banaras, Kaal Bhairav & Departure',
        description: '5:30 AM sunrise boat ride from Assi Ghat to Manikarnika Ghat with live Shehnai music on ghat. Visit Kaal Bhairav, Sankat Mochan, and departure.',
        activities: ['Subah-e-Banaras sunrise cruise', 'Kaal Bhairav temple', 'Sankat Mochan', 'Drop off']
      }
    ],
    included: [
      '1 Night AC hotel stay in central Varanasi',
      'Satvik breakfast and 1 grand traditional dinner',
      'Airport/Railway station pickup and drop',
      'Sunrise and Sunset boat rides on Ganga',
      'Assisted Darshan at Kashi Vishwanath'
    ],
    excluded: ['Train/Airfare', 'Personal purchases', 'Pooja Dakshina'],
    images: ['/images/assi-ghat.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Weekend Spiritual',
    type: 'Spiritual Yatra',
    overview: 'The ideal quick weekend spiritual reset. Recharge your body, mind, and soul in the holy vibrations of Kashi without missing a work day.',
    highlights: [
      'Express VIP Darshan at Kashi Vishwanath Jyotirlinga',
      'Sunrise Subah-e-Banaras private boat cruise',
      'Dashashwamedh Ghat Maha Ganga Aarti from private boat',
      'Taste authentic Banarasi breakfast: Kachori, Jalebi & Malaiyo'
    ],
    pickupDrop: 'Varanasi Babatpur Airport / Cantt Railway Station',
    bestTimeToVisit: 'All year round'
  },
  {
    name: 'Authentic Panchkroshi Parikrama of Sacred Kashi',
    slug: 'panch-kroshi-parikrama-kashi-sacred-walk-3d2n',
    tagline: 'The ancient 50-mile holy circumference path described in Kashi Khand',
    duration: '3 Days / 2 Nights',
    destinations: ['Varanasi (Kashi)', 'Kandawa', 'Bhimchandi', 'Rameshwar', 'Shivpur', 'Kapildhara'],
    price: 9999,
    itinerary: [
      {
        day: 1,
        title: 'Sankalp at Manikarnika & Padhao 1: Kandawa (Kardameshwar)',
        description: 'Take sacred holy bath at Manikarnika Ghat, perform initial Sankalp with Vedic priest. Journey to Kardameshwar Mahadev temple in Kandawa (first stage).',
        activities: ['Manikarnika Sankalp', 'Kardameshwar Mahadev', 'Evening Satsang']
      },
      {
        day: 2,
        title: 'Padhao 2, 3 & 4: Bhimchandi, Rameshwar & Shivpur',
        description: 'Continue the sacred loop: visit Bhimchandi Devi, proceed to Rameshwar Mahadev on the banks of Varuna River, then to Shivpur (Paanch Pandav temple).',
        activities: ['Bhimchandi Darshan', 'Rameshwar Mahadev', 'Shivpur Paanch Pandav', 'Sacred pond ablution']
      },
      {
        day: 3,
        title: 'Padhao 5: Kapildhara & Parikrama Samapan at Kashi Vishwanath',
        description: 'Complete the parikrama at Kapildhara holy reservoir. Return to Dashashwamedh Ghat and conclude at Shri Kashi Vishwanath Jyotirlinga with Panchamrit Abhishek.',
        activities: ['Kapildhara temple', 'Concluding Snan at Dashashwamedh', 'Vishwanath Panchamrit Abhishek']
      }
    ],
    included: [
      '2 Nights accommodation in Varanasi',
      'All transfer by AC vehicle along the ancient Parikrama route',
      'Satvik vegetarian meals throughout',
      'Knowledgeable Vedic Shastri explaining Kashi Khand scriptures',
      'Pooja samagri for 5 stages'
    ],
    excluded: ['Train/Airfare', 'Personal expenses'],
    images: ['/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Rituals & Pind Daan',
    type: 'Spiritual Yatra',
    overview: 'The most sacred pilgrimage circuit within Kashi, performed for centuries by kings, saints, and seekers to wash away lifetimes of karma.',
    highlights: [
      'Complete 5 ancient stages (Padhaos) mapped to Vedic cosmology',
      'Kardameshwar Mahadev - ancient 12th-century stone temple',
      'Guided by authentic Kashi Khand scholars',
      'Final celebratory Abhishek at Kashi Vishwanath'
    ],
    pickupDrop: 'Varanasi Cantt / Airport',
    bestTimeToVisit: 'October to March'
  },
  {
    name: 'Ayodhya Ram Mandir & Kashi Vishwanath Express',
    slug: 'ayodhya-ram-lalla-darshan-kashi-special-3d2n',
    tagline: 'Direct express spiritual corridor connecting Ram Lalla with Mahadev',
    duration: '3 Days / 2 Nights',
    destinations: ['Varanasi (Kashi)', 'Ayodhya'],
    price: 10499,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Varanasi & Kashi Vishwanath',
        description: 'Morning pickup from Varanasi. Afternoon Darshan of Kashi Vishwanath and Kaal Bhairav. Sunset boat ride for Dashashwamedh Maha Aarti.',
        activities: ['Airport pickup', 'Kashi Vishwanath Darshan', 'Ganga Aarti']
      },
      {
        day: 2,
        title: 'Varanasi to Ayodhya Dham & Ram Mandir',
        description: 'Morning scenic 4-hour highway drive to Ayodhya Dham. Check in and proceed for VIP Darshan of Shri Ram Lalla at Ram Janmabhoomi temple. Visit Hanuman Garhi and Kanak Bhavan.',
        activities: ['Drive to Ayodhya', 'Ram Lalla Darshan', 'Hanuman Garhi', 'Sarayu Aarti']
      },
      {
        day: 3,
        title: 'Sarayu Snan, Surya Kund & Departure',
        description: 'Morning holy bath or boat ride at Sarayu River. Visit ancient Surya Kund and Guptar Ghat before transfer to Ayodhya or Varanasi Airport for departure.',
        activities: ['Sarayu boat ride', 'Surya Kund', 'Departure transfer']
      }
    ],
    included: [
      '2 Nights hotel stay (1N Varanasi, 1N Ayodhya)',
      'Satvik breakfast and dinner',
      'All highway and local transport by private AC vehicle',
      'Assistance for Ram Mandir & Kashi Vishwanath darshan',
      'Ganga & Sarayu boat experiences'
    ],
    excluded: ['Flights/Train tickets', 'Personal expenses'],
    images: ['/images/ayodhya-ram-mandir.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Ramayana Circuit',
    type: 'VIP Darshan',
    overview: 'Experience the two epic spiritual milestones of modern India in a smooth 3-day journey: the newly inaugurated Ram Janmabhoomi Mandir and Kashi Vishwanath Corridor.',
    highlights: [
      'Express route connecting Kashi and Ayodhya Dham',
      'Ram Lalla and Hanuman Garhi Darshan',
      'Kashi Vishwanath Jyotirlinga and Ganga Aarti',
      'Hassle-free transfers with dedicated chauffeur'
    ],
    pickupDrop: 'Varanasi Airport / Ayodhya Airport',
    bestTimeToVisit: 'Throughout the year'
  },
  {
    name: 'Vedic Land Yatra: Naimisharanya, Ayodhya & Kashi',
    slug: 'naimisharanya-ayodhya-kashi-vedic-pilgrimage-6d5n',
    tagline: 'Where 88,000 rishis meditated and 18 puranas were composed',
    duration: '6 Days / 5 Nights',
    destinations: ['Lucknow', 'Naimisharanya', 'Ayodhya', 'Varanasi (Kashi)'],
    price: 22999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Lucknow & Drive to Holy Naimisharanya',
        description: 'Pick up from Lucknow Airport. Drive to Naimisharanya (85 km). Visit Chakra Tirth where Lord Brahma’s wheel touched earth, Lalita Devi Shaktipeeth, and Vyas Gaddi where Maharishi Ved Vyas divided the Vedas.',
        activities: ['Chakra Tirth holy bath', 'Maa Lalita Devi Shaktipeeth', 'Vyas Gaddi', 'Soot Gaddi']
      },
      {
        day: 2,
        title: 'Naimisharanya to Ayodhya Dham',
        description: 'Morning prayer at Hanuman Garhi Naimish. Drive to Ayodhya Dham (180 km). Check in and attend Sarayu Maha Aarti.',
        activities: ['Drive to Ayodhya', 'Sarayu River Aarti', 'Ram ki Paidi']
      },
      {
        day: 3,
        title: 'Ayodhya Ram Janmabhoomi Darshan',
        description: 'Complete darshan of Shri Ram Lalla, Hanuman Garhi, Dashrath Mahal, and Kanak Bhavan. Leisurely evening in the holy city.',
        activities: ['Ram Mandir Darshan', 'Hanuman Garhi', 'Kanak Bhavan', 'Local sweet tasting']
      },
      {
        day: 4,
        title: 'Ayodhya to Kashi (Varanasi)',
        description: 'Drive from Ayodhya to Varanasi (200 km). Check in to hotel. Evening boat ride for Dashashwamedh Ganga Aarti.',
        activities: ['Drive to Varanasi', 'Ganga Aarti from VIP boat']
      },
      {
        day: 5,
        title: 'Kashi Vishwanath, Sarnath & Ghats',
        description: 'Morning Darshan at Kashi Vishwanath Corridor, Mata Annapurna, and Kaal Bhairav. Afternoon tour of Sarnath Buddhist peace park.',
        activities: ['Kashi Vishwanath', 'Annapurna temple', 'Sarnath deer park', 'Ghat heritage walk']
      },
      {
        day: 6,
        title: 'Subah-e-Banaras & Departure',
        description: 'Sunrise cruise on Mother Ganga. Departure transfer to Varanasi Airport or Railway Station.',
        activities: ['Sunrise boat ride', 'Airport drop']
      }
    ],
    included: [
      '5 Nights accommodation (1N Naimisharanya/Sitapur, 2N Ayodhya, 2N Varanasi)',
      'Pure vegetarian Satvik meals',
      'All interstate and city travel in private AC vehicle',
      'Boat rides on River Sarayu and River Ganga',
      'Assistance across all sacred sites'
    ],
    excluded: ['Flights / train tickets', 'Special pooja charges', 'Personal expenses'],
    images: ['/images/ayodhya-ram-mandir.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Heritage & Culture',
    type: 'Pilgrimage Circuit',
    overview: 'Step deep into Vedic antiquity. Visit Naimisharanya—the sacred forest where all Puranas were narrated—then proceed to Ayodhya and the eternal light city of Kashi.',
    highlights: [
      'Chakra Tirth & Vyas Gaddi in ancient Naimisharanya',
      'Maa Lalita Devi Shaktipeeth darshan',
      'Shri Ram Janmabhoomi Mandir VIP darshan in Ayodhya',
      'Kashi Vishwanath Jyotirlinga & Sarnath excursion'
    ],
    pickupDrop: 'Lucknow Airport (In) / Varanasi Airport (Out)',
    bestTimeToVisit: 'October to April'
  },
  {
    name: 'Holy Mandakini & Ganga Sangam Sacred Trail',
    slug: 'chitrakoot-mandakini-prayagraj-kashi-spiritual-5d4n',
    tagline: 'From the peaceful hermitage woods of Chitrakoot to the cosmic confluence',
    duration: '5 Days / 4 Nights',
    destinations: ['Chitrakoot', 'Prayagraj', 'Varanasi (Kashi)'],
    price: 16999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Chitrakoot & Ramghat Aarti',
        description: 'Pick up from Prayagraj / Satna / Khajuraho and transfer to holy Chitrakoot. Evening boat ride on Holy Mandakini River and attend serene Ramghat Aarti.',
        activities: ['Check-in Chitrakoot hotel', 'Mandakini River boat', 'Ramghat Aarti']
      },
      {
        day: 2,
        title: 'Sacred Chitrakoot Caves & Kamadgiri',
        description: 'Perform Kamadgiri holy Parikrama. Visit Gupt Godavari caves where stream flows within caverns, Sphatik Shila, and Hanuman Dhara waterfall.',
        activities: ['Kamadgiri Parikrama', 'Gupt Godavari', 'Sphatik Shila', 'Hanuman Dhara']
      },
      {
        day: 3,
        title: 'Chitrakoot to Prayagraj Sangam',
        description: 'Drive to Prayagraj (125 km). Take holy boat to Triveni Sangam for snan. Visit Bade Hanuman Ji (reclining Hanuman), Alopi Devi Shaktipeeth, and Akshayavat.',
        activities: ['Drive to Prayagraj', 'Triveni Sangam holy bath', 'Bade Hanuman Ji temple', 'Alopi Devi']
      },
      {
        day: 4,
        title: 'Prayagraj to Kashi & Evening Maha Aarti',
        description: 'Morning drive to Varanasi (125 km). Check in to hotel. Evening private boat cruise for world-famous Dashashwamedh Ganga Aarti.',
        activities: ['Scenic highway drive', 'Check in Varanasi', 'Ganga Aarti VIP boat vantage']
      },
      {
        day: 5,
        title: 'Kashi Vishwanath Darshan & Departure',
        description: 'Early morning Darshan at Shri Kashi Vishwanath Jyotirlinga, Annapurna temple, and Kaal Bhairav before departure to Varanasi Airport/Station.',
        activities: ['Kashi Vishwanath darshan', 'Kaal Bhairav', 'Departure drop']
      }
    ],
    included: [
      '4 Nights accommodation (2N Chitrakoot, 1N Prayagraj, 1N Varanasi)',
      'Daily Satvik breakfast and dinner',
      'Private AC vehicle for entire itinerary',
      'Boat rides on Mandakini, Triveni Sangam, and Ganga',
      'Local temple assistance'
    ],
    excluded: ['Train/Airfare', 'Personal pooja offerings', 'Personal expenses'],
    images: ['/images/assi-ghat-ganga-aarti.jpg', '/images/vishwanath-temple.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Ramayana Circuit',
    type: 'Spiritual Yatra',
    overview: 'Experience the quiet transcendental peace of Chitrakoot where Lord Rama found solace in the forest, followed by the purifying energy of Prayag and the wisdom of Kashi.',
    highlights: [
      'Quiet meditative banks of Holy Mandakini in Chitrakoot',
      'Natural wonders: Gupt Godavari caves & Sphatik Shila',
      'Holy Triveni Sangam bath in Prayagraj',
      'Kashi Vishwanath Jyotirlinga & Dashashwamedh Aarti'
    ],
    pickupDrop: 'Prayagraj / Varanasi Airport or Station',
    bestTimeToVisit: 'September to March'
  },
  {
    name: 'Kashi Vishwanath VIP Rudrabhishek Special Experience',
    slug: 'kashi-vishwanath-vip-rudrabhishek-special-2d1n',
    tagline: 'Sacred Vedic chanting and special Sanctum Sanctorum Rudrabhishek',
    duration: '2 Days / 1 Night',
    destinations: ['Varanasi (Kashi)'],
    price: 11999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival, Vedic Orientation & Evening Ganga Aarti',
        description: 'VIP pickup from Varanasi airport. Check into premium hotel. Meet your assigned Vedic Acharya for Rudrabhishek orientation. Evening sunset luxury Bajra cruise for Ganga Aarti.',
        activities: ['Luxury airport transfer', 'Vedic briefing', 'Private Bajra boat cruise', 'Dashashwamedh Aarti']
      },
      {
        day: 2,
        title: 'Sanctum Sanctorum Rudrabhishek & Kotwal Kaal Bhairav',
        description: 'Early morning Vedic Rudrabhishek inside Shri Kashi Vishwanath Temple with sacred Panchamrit, bel patra, and Vedic chants by authorized temple priests. Visit Mata Annapurna and Kaal Bhairav. Departure transfer.',
        activities: ['Rudrabhishek inside Vishwanath Garbhagriha', 'Prasad distribution', 'Kaal Bhairav darshan', 'Airport drop']
      }
    ],
    included: [
      '1 Night luxury / premium AC accommodation',
      'Satvik breakfast and special Prasadam feast',
      'Full coordination & booking of Kashi Vishwanath Rudrabhishek ceremony',
      'Pooja samagri, milk, honey, flowers, and holy Ganga jal kit',
      'Assistance by certified senior Vedic priests',
      'Private AC vehicle for all transfers'
    ],
    excluded: ['Air/Train fare', 'Voluntary priest dakshina', 'Personal expenses'],
    images: ['/images/vishwanath-temple.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/assi-ghat.jpg'],
    featured: false,
    category: 'Kashi Special',
    type: 'VIP Darshan',
    overview: 'For devotees seeking an unforgettable intimate prayer experience with Lord Shiva. Includes pre-booked Rudrabhishek pooja inside the holy sanctum sanctorum of Kashi Vishwanath.',
    highlights: [
      'Personalized Rudrabhishek ceremony inside Kashi Vishwanath Garbhagriha',
      'Vedic chants recited exclusively in devotee’s Gotra and name',
      'Blessed Rudraksha and Mahaprasad gift hamper',
      'VIP front-row vantage point for evening Ganga Aarti'
    ],
    pickupDrop: 'Varanasi Babatpur Airport / Cantt Railway Station',
    bestTimeToVisit: 'Mondays, Shravan Maas, Mahashivratri, or all year'
  },
  {
    name: 'Complete Purvanchal Maha Teerth Yatra',
    slug: 'complete-purvanchal-teerth-yatra-8d7n',
    tagline: 'The most comprehensive grand pilgrimage of Eastern Uttar Pradesh',
    duration: '8 Days / 7 Nights',
    destinations: ['Varanasi (Kashi)', 'Sarnath', 'Prayagraj', 'Ayodhya', 'Vindhyachal', 'Sitamarhi'],
    price: 29999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kashi & Evening Ganga Aarti',
        description: 'Vedic reception at Varanasi Airport. Transfer to hotel. Evening boat cruise for Dashashwamedh Maha Aarti.',
        activities: ['Airport pickup', 'Evening boat ride', 'Ghat walk']
      },
      {
        day: 2,
        title: 'Kashi Vishwanath, Sarnath & Heritage Trail',
        description: 'Darshan of Kashi Vishwanath Jyotirlinga, Annapurna, and Kaal Bhairav. Afternoon tour of Sarnath Buddhist monument and museum.',
        activities: ['Vishwanath Darshan', 'Sarnath Stupa', 'Silk weaver heritage walk']
      },
      {
        day: 3,
        title: 'Vindhyachal Shaktipeeth & Sitamarhi',
        description: 'Excursion to Maa Vindhyavasini Shaktipeeth. Visit Sitamarhi where Mata Sita entered mother Earth. Return to Kashi.',
        activities: ['Vindhyachal Trikon yatra', 'Sitamarhi temple', 'Ganga banks at Mirzapur']
      },
      {
        day: 4,
        title: 'Kashi to Holy Prayagraj (Sangam)',
        description: 'Drive to Prayagraj. Snan at Triveni Sangam, Anand Bhavan, Alopi Devi Shaktipeeth, and Bade Hanuman Ji temple.',
        activities: ['Drive to Prayagraj', 'Triveni Sangam boat', 'Hanuman temple', 'Night in Prayagraj']
      },
      {
        day: 5,
        title: 'Prayagraj to Ayodhya Dham',
        description: 'Drive to holy Ayodhya. Check into hotel. Attend Sarayu River Maha Aarti and Ram Ki Paidi laser show.',
        activities: ['Drive to Ayodhya', 'Sarayu Aarti', 'Ram ki Paidi']
      },
      {
        day: 6,
        title: 'Grand Shri Ram Janmabhoomi Darshan',
        description: 'Full day devoted to Ram Lalla darshan, Hanuman Garhi, Kanak Bhavan, and Dashrath Mahal.',
        activities: ['Ram Mandir VIP darshan', 'Hanuman Garhi', 'Kanak Bhavan palace']
      },
      {
        day: 7,
        title: 'Ayodhya to Kashi via Jaunpur',
        description: 'Drive back towards Varanasi with a stopover at historic Jaunpur Shahi Bridge and Sheetla Devi Dham. Evening at leisure on Banaras Ghats.',
        activities: ['Scenic drive', 'Sheetla Mata temple', 'Assi Ghat evening music']
      },
      {
        day: 8,
        title: 'Subah-e-Banaras Sunrise Cruise & Departure',
        description: 'Farewell sunrise boat ride with sweet Banarasi breakfast before departure transfer to Varanasi Airport.',
        activities: ['Dawn boat ride', 'Kachori-Jalebi breakfast', 'Airport drop']
      }
    ],
    included: [
      '7 Nights quality AC hotel accommodation',
      'Daily Satvik breakfast and dinner',
      'Dedicated AC vehicle throughout the entire 8-day circuit',
      'All boat rides at Varanasi, Prayagraj, and Ayodhya',
      'Priority temple darshan assistance across all shrines',
      'All toll taxes, parking fees, and driver charges'
    ],
    excluded: ['Air / Train tickets', 'Personal expenses', 'Special pooja dakshina'],
    images: ['/images/ayodhya-ram-mandir.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Heritage & Culture',
    type: 'Pilgrimage Circuit',
    overview: 'The all-in-one divine yatra covering every major shrine, river, Shaktipeeth, and sacred site in Eastern Uttar Pradesh with luxury comfort and dedicated care.',
    highlights: [
      'Covers 6 sacred destinations in a seamless loop',
      'Ram Lalla in Ayodhya, Vishwanath in Kashi, Sangam in Prayagraj',
      'Vindhyachal Shaktipeeth & sacred Sitamarhi',
      'Comprehensive cultural, religious, and culinary journey'
    ],
    pickupDrop: 'Varanasi Babatpur Airport / Cantt Railway Station',
    bestTimeToVisit: 'September to April'
  },
  {
    name: 'Sacred Confluence: Vedic Kashi to Enlightenment Bodh Gaya',
    slug: 'buddhist-and-vedic-confluence-kashi-sarnath-bodhgaya-5d4n',
    tagline: 'Bridging the profound spiritual philosophies of Sanatana Dharma and Buddhism',
    duration: '5 Days / 4 Nights',
    destinations: ['Varanasi (Kashi)', 'Sarnath', 'Bodh Gaya', 'Rajgir', 'Nalanda'],
    price: 19999,
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Kashi & Sarnath First Sermon Park',
        description: 'Arrive at Varanasi. Visit Sarnath where Lord Buddha delivered his first sermon (Dhammacakkappavattana Sutta). Evening witness Ganga Maha Aarti.',
        activities: ['Airport pickup', 'Sarnath Dhamekh Stupa', 'Sarnath Museum', 'Ganga Aarti boat']
      },
      {
        day: 2,
        title: 'Kashi Vishwanath, Subah-e-Banaras & Journey to Bodh Gaya',
        description: 'Morning sunrise cruise on River Ganga. Darshan at Kashi Vishwanath Jyotirlinga. Post lunch, drive to Bodh Gaya (250 km). Check in to hotel.',
        activities: ['Dawn boat ride', 'Kashi Vishwanath Corridor', 'Drive to Bodh Gaya']
      },
      {
        day: 3,
        title: 'Bodh Gaya Mahabodhi Temple & International Monasteries',
        description: 'Full day spent at UNESCO World Heritage Mahabodhi Temple and the sacred Bodhi Tree where Prince Siddhartha attained supreme Enlightenment. Visit Thai, Japanese, and Bhutanese monasteries.',
        activities: ['Mahabodhi Temple', 'Bodhi Tree meditation', '80-Foot Buddha Statue', 'International monasteries']
      },
      {
        day: 4,
        title: 'Excursion to Historic Rajgir & Ancient Nalanda University',
        description: 'Day trip to Rajgir (Vulture Peak - Gridhakuta, Japanese Peace Pagoda via ropeway, and Venuvana). Continue to ruins of the ancient Nalanda Mahavihara university.',
        activities: ['Rajgir ropeway & Peace Pagoda', 'Gridhakuta Hill', 'Nalanda University UNESCO ruins', 'Nalanda Museum']
      },
      {
        day: 5,
        title: 'Departure from Bodh Gaya / Gaya / Varanasi',
        description: 'Morning prayer under the Bodhi Tree. Drop off at Gaya International Airport or transfer back to Varanasi.',
        activities: ['Morning meditation', 'Airport transfer']
      }
    ],
    included: [
      '4 Nights accommodation (1N Varanasi, 3N Bodh Gaya)',
      'Daily breakfast and dinner',
      'All intercity travel by private AC vehicle',
      'Boat ride in Varanasi and ropeway ticket in Rajgir',
      'Expert spiritual and historical guide',
      'All monuments entry fees as per itinerary'
    ],
    excluded: ['Air/Train fare', 'Camera fees', 'Personal expenses'],
    images: ['/images/manikarnikaghat.jpg', '/images/assi-ghat-ganga-aarti.jpg', '/images/varanasi.jpg'],
    featured: false,
    category: 'Heritage & Culture',
    type: 'Cultural Heritage',
    overview: 'Discover how Vedic Kashi and Buddhist Bodh Gaya cross-pollinated human consciousness. From the primordial light of Shiva’s city to the enlightened stillness under the Bodhi Tree.',
    highlights: [
      'Kashi Vishwanath Jyotirlinga and evening Ganga Aarti',
      'Sarnath Deer Park where Buddhist Sangha began',
      'Meditative silence under the sacred Bodhi Tree in Bodh Gaya',
      'UNESCO World Heritage ruins of Nalanda University'
    ],
    pickupDrop: 'Varanasi Airport (In) / Gaya Airport (Out)',
    bestTimeToVisit: 'October to March'
  }
];

const seedPackages = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/makeyoukashitrip';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for Package Seeding...');

    // Restore missing catalog entries without replacing or modifying existing packages.
    const operations = packagesData.map((pkg) => ({
      updateOne: {
        filter: { slug: pkg.slug },
        update: { $setOnInsert: pkg },
        upsert: true
      }
    }));
    const result = await Package.bulkWrite(operations, { ordered: true });
    const totalPackages = await Package.countDocuments();
    console.log(`[Seed Success] Inserted ${result.upsertedCount} missing packages; left existing packages unchanged.`);
    console.log(`[Seed] Catalog now contains ${totalPackages} packages.`);

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedPackages();

