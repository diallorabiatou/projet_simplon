require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const temoignageRoutes = require('./routes/temoignageroutes');
const adminRoutes = require('./routes/adminroutes');
const app = express();

app.use(express.json());


mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("Connecté à MongoDB"))
  .catch(err => console.error(" Erreur MongoDB :", err));

app.use('/temoignage', temoignageRoutes);

app.use('/admin', adminRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${process.env.PORT}`);
});