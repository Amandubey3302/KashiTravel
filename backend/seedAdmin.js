require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

const seedAdmin = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/makeyoukashitrip';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for Admin Seeding...');

    const adminEmail = 'baba@gmail.com';
    const adminPassword = 'baba12345';

    // Clear old admin account if existing under old email
    await Admin.deleteMany({ email: { $in: ['makeyourkashitrip@gmail.com', adminEmail] } });

    const newAdmin = await Admin.create({
      email: adminEmail,
      password: adminPassword,
      name: 'Baba Kashi Admin',
      phone: '8896285302',
      role: 'admin'
    });

    console.log(`[Seed Success] Admin account initialized: ${newAdmin.email}`);
    console.log('====================================');
    console.log('ADMIN CREDENTIALS:');
    console.log(`Email:    ${adminEmail}`);
    console.log(`Password: ${adminPassword}`);
    console.log('====================================');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedAdmin();
