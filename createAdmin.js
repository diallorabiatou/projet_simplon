const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Adminmod');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const hashedPassword = await bcrypt.hash('motdepasseadmin', 10);
    const admin = new Admin({
      email: 'simplon@example.com',
      motdepasse: hashedPassword
    });
    await admin.save();
    console.log('Admin créé avec succès');
    mongoose.disconnect();
  })
  .catch(err => console.error(err));