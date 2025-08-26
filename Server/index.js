const express = require('express');
const cors = require('cors');
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const contactRoutes = require('./routes/contactRoutes');


const galleryRoutes = require('./routes/weddingRoutes'); // Renaming for clarity

const app = express();

// Create the 'uploads' directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Your Vite dev server
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/gallery', galleryRoutes);
app.use('/api/contact', contactRoutes); // for the node mailer contact form

// A simple test route
app.get('/', (req, res) => {
    res.send('Saurabh Studio Backend is running!');
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

app.use(express.json({ limit: '200mb' }));
app.use(express.urlencoded({ limit: '200mb', extended: true }));


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
app.timeout = 600000;