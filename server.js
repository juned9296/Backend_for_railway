// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// -------------------- CONFIG -------------------- //
// Railway automatically provides process.env.PORT
// Hardcode MongoDB URI for demo purposes (replace with your own)
const PORT = process.env.PORT || 8080;
const MONGO_URI = 'mongodb+srv://junedahmad9296_db_user:123@cluster0.lugtn6b.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// -------------------- DATABASE -------------------- //
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// -------------------- ROUTES -------------------- //
app.get('/', (req, res) => {
  res.send('Backend is running on Railway Smoothly!');
});

// Example API route
app.get('/api/example', (req, res) => {
  res.json({ message: 'This is a Railway-compatible backend in a single file!' });
});

// -------------------- SERVER -------------------- //
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
