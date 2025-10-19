// backend/src/controllers/orderController.js
const db = require('../config/db');

exports.createOrder = async (req, res) => {
  const { delivery_address, order_details, type, payment_method } = req.body;
  const clientId = req.user.id;

  const amountMap = { normal: 2500, urgent: 5000 };
  const commissionMap = { normal: 500, urgent: 1000 };

  const amount = amountMap[type];
  const commission = commissionMap[type];
  const toRecipient = amount - commission;

  if (!amount) {
    return res.status(400).json({ error: 'Tipo de pedido inválido' });
  }

  // Ubicación simulada (en producción: usar Google Maps Geocoding)
  const deliveryLocation = 'POINT(-74.0 4.6)'; // Bogotá

  try {
    const result = await db.query(
      `INSERT INTO orders (
        client_id, order_details, type, amount_cop, commission_app, 
        amount_to_recipient, payment_method, delivery_address, delivery_location
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, ST_GeomFromText($9, 4326))
      RETURNING *`,
      [
        clientId, order_details, type, amount, commission,
        toRecipient, payment_method, delivery_address, deliveryLocation
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear pedido' });
  }
};