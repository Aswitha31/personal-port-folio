const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

let dbConnected = false;
const clientPath = path.join(__dirname, 'client');

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

// In-memory fallback data when MongoDB is unavailable
const mockProjects = [];

function mountFallbackRoutes() {
  // simple in-memory API
  app.get('/api/projects', (req, res) => {
    res.json(mockProjects);
  });

  app.post('/api/projects', (req, res) => {
    const p = { ...req.body, _id: String(Date.now()), createdAt: new Date() };
    mockProjects.unshift(p);
    res.status(201).json(p);
  });

  app.get('/api/projects/:id', (req, res) => {
    const p = mockProjects.find(x => x._id === req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  });

  app.get('/api/seed', (req, res) => {
    if (mockProjects.length > 0) return res.json({ message: 'Already seeded (mock)' });
    const samples = [
      { _id: '1', title: 'Personal Portfolio', description: 'This portfolio showcases my projects and skills.', link: '#', tags: ['HTML','CSS','JavaScript'], createdAt: new Date() },
      { _id: '2', title: 'Weather App', description: 'Simple weather app using OpenWeatherMap API.', link: '#', tags: ['API','JavaScript','Fetch'], createdAt: new Date() }
    ];
    mockProjects.push(...samples);
    res.json({ message: 'Seeded sample projects (mock)' });
  });
}

// NOTE: static file serving and catch-all will be mounted after API routes

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    dbConnected = true;
    console.log('Connected to MongoDB');

    // mount real routes
    try {
      const projectsRouter = require('./routes/projects');
      app.use('/api/projects', projectsRouter);
    } catch (err) {
      console.error('Failed to mount real routes:', err.message);
      mountFallbackRoutes();
    }
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    mountFallbackRoutes();
  }

  // Serve frontend static files (after API routes are mounted)
  app.use(express.static(clientPath));
  app.get('*', (req, res) => {
    const accept = req.headers.accept || '';
    if (accept.includes('text/html')) return res.sendFile(path.join(clientPath, 'index.html'));
    res.status(404).json({ error: 'Not found' });
  });

  app.listen(PORT, () => console.log(`Server running on port ${PORT} (dbConnected=${dbConnected})`));
}

startServer();
