// backend/src/app.js
const express = require('express');
const cors = require('cors');

// Rutas
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

// Ruta raíz (opcional, para evitar "Cannot GET /")
app.get('/', (req, res) => {
  res.json({
    message: '✅ Backend de Mi Mandado App está funcionando',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: 'POST /api/auth/request-otp, POST /api/auth/verify-otp',
      orders: 'POST /api/orders (requiere token JWT)'
    }
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

module.exports = app;