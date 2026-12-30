require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

const seedAdmin = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/makeyoukashitrip';
    await mongoose.connect(mongoUri);
    console.log('[Seed] Connected to MongoDB for Admin Seeding...');

    const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase().trim();
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminEmail || !adminPassword || adminPassword.length < 12) {
      throw new Error('Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 12 characters before seeding.');
    }

    const legacyAdmin = adminEmail === 'baba@gmail.com'
      ? null
      : await Admin.findOne({ email: 'baba@gmail.com' });
    let newAdmin = await Admin.findOne({ email: adminEmail });
    if (!newAdmin && legacyAdmin) {
      newAdmin = legacyAdmin;
      newAdmin.email = adminEmail;
    }
    if (newAdmin) {
      newAdmin.password = adminPassword;
      newAdmin.role = 'admin';
      await newAdmin.save();
    } else {
      newAdmin = await Admin.create({
        email: adminEmail,
        password: adminPassword,
        name: 'Kashi Trip Admin',
        role: 'admin'
      });
    }
    if (legacyAdmin && legacyAdmin._id.toString() !== newAdmin._id.toString()) {
      await Admin.deleteOne({ _id: legacyAdmin._id });
    }

    console.log(`[Seed Success] Admin account initialized: ${newAdmin.email}`);
    console.log('[Seed] Admin credentials were read from environment and were not printed.');

    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error);
    process.exit(1);
  }
};

seedAdmin();
