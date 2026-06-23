const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const apiRoutes = require('./src/routes/api');

const app = express();

app.use(cors());
app.use(express.json());

const MONGO_URL = 'mongodb://mongodb:27017/healthcare';

mongoose
  .connect(MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log('Connected to MongoDB at', MONGO_URL);
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB', err);
  });

// Simple health check endpoint for run.sh
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Register API routes
app.use('/api', apiRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend listening on port ${PORT}`);
});
