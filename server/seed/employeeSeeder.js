const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const User = require('../models/User');

dotenv.config();

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_leave_db';

async function run() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB for seeding (employee)');

  const employeeEmail = process.env.EMPLOYEE_EMAIL || 'employee@example.com';
  const employeePassword = process.env.EMPLOYEE_PASSWORD || 'Employee@123';

  const existing = await User.findOne({ email: employeeEmail });
  if (existing) {
    console.log('Employee already exists:', employeeEmail);
    process.exit(0);
  }

  const hash = await bcrypt.hash(employeePassword, 10);
  const employee = new User({ name: 'Sample Employee', email: employeeEmail, passwordHash: hash, role: 'Employee' });
  await employee.save();
  console.log('Created employee:', employeeEmail, 'password:', employeePassword);
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
