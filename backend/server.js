
// rest of your code...
import express from 'express';
import cors from 'cors';

import locationRoutes from './routes/locationRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend connected to Supabase 🚀");
});

// Routes
app.use('/api/locations', locationRoutes);
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'HiddenAtlas Backend is running!' });
});

// Only ONE listen
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});