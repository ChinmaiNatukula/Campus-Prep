require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

/**
 * Secure Admin Creation Script
 * Usage:
 *   ADMIN_NAME="Admin Name" ADMIN_EMAIL="admin@campusprep.com" ADMIN_PASSWORD="StrongPassword123" node seeders/createAdmin.js
 */
const createAdmin = async () => {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    console.error('Error: ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD environment variables are required.');
    process.exit(1);
  }

  if (password.length < 8) {
    console.error('Error: ADMIN_PASSWORD must be at least 8 characters long.');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      console.log(`Admin user with email ${email} already exists.`);
      process.exit(0);
    }

    await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: 'ADMIN',
      college: 'CampusPrep Administration',
      department: 'Administration',
      graduationYear: new Date().getFullYear(),
      phone: '0000000000',
      accountStatus: 'ACTIVE',
    });

    console.log(`Admin account created successfully for ${email}`);
    process.exit(0);
  } catch (error) {
    console.error('Failed to create admin:', error.message);
    process.exit(1);
  }
};

createAdmin();
