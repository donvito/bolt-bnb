import { Router } from 'express';
import { db } from '../db/schema';

const router = Router();

// Create a new reservation
router.post('/', (req, res) => {
  try {
    const { propertyId, guestEmail, checkIn, checkOut, guests, totalPrice } = req.body;

    // Validate required fields
    if (!propertyId || !checkIn || !checkOut || !guests || !totalPrice) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if property exists
    const property = db.prepare('SELECT id FROM properties WHERE id = ?').get(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // Insert reservation
    const result = db.prepare(`
      INSERT INTO reservations (property_id, guest_email, check_in, check_out, guests, total_price)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(propertyId, guestEmail || null, checkIn, checkOut, guests, totalPrice);

    res.status(201).json({
      id: result.lastInsertRowid,
      message: 'Reservation created successfully'
    });
  } catch (error) {
    console.error('Error creating reservation:', error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

// Get all reservations for a property
router.get('/property/:propertyId', (req, res) => {
  try {
    const { propertyId } = req.params;

    const reservations = db.prepare(`
      SELECT * FROM reservations WHERE property_id = ? ORDER BY created_at DESC
    `).all(propertyId);

    res.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

export default router;
