// backend/src/controllers/authController.js
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const twilioService = require('../services/twilioService');
require('dotenv').config();

exports.requestOTP = async (req, res) => {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ error: 'Número de celular requerido' });

  try {
    const result = await twilioService.sendOTP(phone);
    res.json({ success: true, message: 'OTP enviado (simulado)', code: result.code });
  } catch (err) {
    res.status(500).json({ error: 'Error al enviar OTP' });
  }
};

exports.verifyOTP = async (req, res) => {
  const { phone, code } = req.body;

  const otp = await db.query(
    'SELECT * FROM otps WHERE phone = $1 AND code = $2 AND expires_at > NOW()',
    [phone, code]
  );

  if (otp.rows.length === 0) {
    return res.status(400).json({ error: 'Código inválido o expirado' });
  }

  let user = await db.query('SELECT * FROM users WHERE phone = $1', [phone]);
  if (user.rows.length === 0) {
    const result = await db.query(
      `INSERT INTO users (name, phone, role, is_verified) 
       VALUES ($1, $2, $3, true) RETURNING *`,
      [`Usuario ${phone}`, phone, 'client']
    );
    user = { rows: [result.rows[0]] };
  } else {
    await db.query('UPDATE users SET is_verified = true WHERE phone = $1', [phone]);
  }

  const token = jwt.sign(
    { id: user.rows[0].id, role: user.rows[0].role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token, user: user.rows[0] });
};