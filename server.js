// Run: npm install express mongoose
const express = require('express');
const mongoose = require('mongoose');
const User = require('./models/models');
const dotenv = require('dotenv');
dotenv.config();

const path = require('path');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Replace this with your own MongoDB URI (Atlas or local)
const MONGODB_URI = process.env.MONGODB_URI ||
  'mongodb://localhost:27017/';

mongoose.set('strictQuery', false);

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Basic CRUD for User model
app.post('/users', async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`🚀 Server listening on http://localhost:${port}`);
});

app.post('/submit', async (req, res) => {
  const { name, email, phone } = req.body;
  console.log('Form submission:', req.body);

  if (!name || !email || !phone) {
    return res.status(400).send('Missing required fields.');
  }

  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone)) {
    return res.status(400).send('Phone must be 10 digits.');
  }

  try {
    const user = await User.create({ name, email, phone });
    return res.status(201).send(`Saved user ${user.name} with id ${user._id}`);
  } catch (err) {
    console.error('Error saving user:', err);
    return res.status(400).send(`Save failed: ${err.message}`);
  }
});

