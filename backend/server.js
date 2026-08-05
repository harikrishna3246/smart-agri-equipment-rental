// backend/server.js
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import equipmentRoutes from './routes/equipmentRoutes.js';
import rentalRoutes from './routes/rentalRoutes.js';
import statsRoutes from './routes/statsRoutes.js';
import farmerRoutes from './routes/farmerRoutes.js';
import coopRoutes from './routes/coopRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Root API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    platform: 'AgriRentGov State Cooperative Backend API',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/rentals', rentalRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/farmer', farmerRoutes);
app.use('/api/cooperative', coopRoutes);

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🌾 AgriRentGov Backend Server Running on Port ${PORT}`);
  console.log(`📡 Base URL: http://localhost:${PORT}`);
  console.log(`=======================================================`);
});
