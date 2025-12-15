const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('../models/User');

dotenv.config();

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_leave_db';

async function run() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB for seeding');

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

  const existing = await User.findOne({ email: adminEmail });
  if (existing) {
    console.log('Admin already exists:', adminEmail);
    process.exit(0);
  }

  const hash = await bcrypt.hash(adminPassword, 10);
  const admin = new User({ name: 'Admin User', email: adminEmail, passwordHash: hash, role: 'Admin' });
  await admin.save();
  console.log('Created admin:', adminEmail, 'password:', adminPassword);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
