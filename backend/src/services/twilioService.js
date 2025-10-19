// backend/src/services/twilioService.js
const db = require('../config/db');

// Simulación: en lugar de Twilio, solo generamos un código y lo guardamos
exports.sendOTP = async (phone) => {
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 min

  await db.query(
    `INSERT INTO otps (phone, code, expires_at) 
     VALUES ($1, $2, $3) 
     ON CONFLICT (phone) DO UPDATE SET code = $2, expires_at = $3`,
    [phone, code, expiresAt]
  );

  console.log(`[OTP SIMULADO] Para ${phone}: ${code}`);
  return { success: true, code }; // Solo para desarrollo
};