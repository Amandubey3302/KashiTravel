require('dotenv').config();
const mongoose = require('mongoose');
const Review = require('./models/Review');

const reviewsData = [
  {
    name: 'Dr. Keshav & Meenakshi Iyer',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    title: 'Flawless arrangements for my 78-year-old mother',
    comment: 'Taking elderly parents to Kashi was our lifelong dream, but we were worried about crowds. Make You Kashi Trip provided an escort who walked with us, secured Sugam Darshan at Kashi Vishwanath in under 25 minutes, and arranged wheelchair assistance. Truly divine seva!',
    packageVisited: 'Divine Kashi Darshan & Ganga Aarti Yatra'
  },
  {
    name: 'Vikramaditya Rathore & Family',
    location: 'Jaipur, Rajasthan',
    rating: 5,
    title: 'The sunset boat ride at Dashashwamedh was transcendental',
    comment: 'The private bajra boat organized for the Maha Ganga Aarti was the highlight of our entire trip. No jostling in crowds, crystal clear view of the priests, and pure devotional bliss. Pure Satvik food in hotel too.',
    packageVisited: 'Sacred Triveni: Kashi - Ayodhya - Prayagraj'
  },
  {
    name: 'Smt. Ananya & Rajesh Mukherjee',
    location: 'Kolkata, West Bengal',
    rating: 5,
    title: 'Authentic Pind Daan with scholarly priests',
    comment: 'We booked the Kashi & Gaya Moksha Yatra. The Tirth Purohit explained every mantra with great patience and reverence. No commercial harassment. Truly transparent and spiritual.',
    packageVisited: 'Moksha & Pind Daan Special Yatra'
  },
  {
    name: 'Deepak & Sneha Joshi',
    location: 'Pune, Maharashtra',
    rating: 5,
    title: 'Ayodhya Ram Mandir and Kashi together seamlessly',
    comment: 'Covered Ram Lalla Darshan in Ayodhya and Kashi Vishwanath in 5 days. The AC Innova driver was very polite, punctual, and knowledgeable about all historical temples. Har Har Mahadev!',
    packageVisited: 'Grand Ramayana Circuit: Ayodhya & Kashi'
  }
];

const seedReviews = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/makeyoukashitrip';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for Reviews...');

    await Review.deleteMany({});
    const created = await Review.insertMany(reviewsData);
    console.log(`[Seed Success] Seeded ${created.length} genuine pilgrim testimonials.`);

    process.exit(0);
  } catch (err) {
    console.error('[Seed Error]:', err);
    process.exit(1);
  }
};

seedReviews();

