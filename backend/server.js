const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Pin Schema
const pinSchema = new mongoose.Schema({
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  message: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now },
  userId: { type: String, default: 'anonymous' },
  status: { type: String, default: 'active' } // active, resolved, etc.
});

const Pin = mongoose.model('Pin', pinSchema);

// Routes

// Get all pins
app.get('/api/pins', async (req, res) => {
  try {
    const pins = await Pin.find({ status: 'active' });
    res.json(pins);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pins' });
  }
});

// Create a new pin
app.post('/api/pins', async (req, res) => {
  try {
    const { latitude, longitude, message, userId } = req.body;
    
    const pin = new Pin({
      latitude,
      longitude,
      message,
      userId: userId || 'anonymous'
    });
    
    const savedPin = await pin.save();
    res.status(201).json(savedPin);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create pin' });
  }
});

// Update a pin (e.g., mark as resolved)
app.put('/api/pins/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const pin = await Pin.findByIdAndUpdate(id, updates, { new: true });
    if (!pin) {
      return res.status(404).json({ error: 'Pin not found' });
    }
    
    res.json(pin);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update pin' });
  }
});

// Delete a pin
app.delete('/api/pins/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const pin = await Pin.findByIdAndDelete(id);
    if (!pin) {
      return res.status(404).json({ error: 'Pin not found' });
    }
    
    res.json({ message: 'Pin deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete pin' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});

module.exports = app;