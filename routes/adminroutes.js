const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Adminmod');
const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, motdepasse } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).send("Admin introuvable");

  const valid = await bcrypt.compare(motdepasse, admin.motdepasse);
  if (!valid) return res.status(401).send("Mot de passe incorrect");

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

module.exports = router;