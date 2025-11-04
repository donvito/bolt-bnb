import { Router } from 'express';
import { db } from '../db/schema';

const router = Router();

// Add property to favorites
router.post('/', (req, res) => {
  try {
    const { userId, propertyId } = req.body;

    if (!userId || !propertyId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if property exists
    const property = db.prepare('SELECT id FROM properties WHERE id = ?').get(propertyId);
    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // Check if already favorited
    const existing = db.prepare('SELECT id FROM favorites WHERE user_id = ? AND property_id = ?').get(userId, propertyId);
    if (existing) {
      return res.status(409).json({ error: 'Property already in favorites' });
    }

    // Insert favorite
    const result = db.prepare(`
      INSERT INTO favorites (user_id, property_id)
      VALUES (?, ?)
    `).run(userId, propertyId);

    res.status(201).json({
      id: result.lastInsertRowid,
      message: 'Added to favorites'
    });
  } catch (error) {
    console.error('Error adding to favorites:', error);
    res.status(500).json({ error: 'Failed to add to favorites' });
  }
});

// Remove property from favorites
router.delete('/:userId/:propertyId', (req, res) => {
  try {
    const { userId, propertyId } = req.params;

    const result = db.prepare('DELETE FROM favorites WHERE user_id = ? AND property_id = ?').run(userId, propertyId);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Favorite not found' });
    }

    res.json({ message: 'Removed from favorites' });
  } catch (error) {
    console.error('Error removing from favorites:', error);
    res.status(500).json({ error: 'Failed to remove from favorites' });
  }
});

// Get all favorites for a user
router.get('/:userId', (req, res) => {
  try {
    const { userId } = req.params;

    const favorites = db.prepare(`
      SELECT
        p.*,
        h.name as host_name,
        h.avatar as host_avatar,
        h.is_superhost as host_is_superhost,
        h.hosting_since as host_hosting_since
      FROM favorites f
      JOIN properties p ON f.property_id = p.id
      JOIN hosts h ON p.host_id = h.id
      WHERE f.user_id = ?
      ORDER BY f.created_at DESC
    `).all(userId);

    // Get images for each property
    const favoritesWithImages = favorites.map((property: any) => {
      const images = db.prepare('SELECT url FROM images WHERE property_id = ? ORDER BY position').all(property.id);

      return {
        id: property.id,
        imageUrl: property.image_url,
        images: images.map((img: any) => img.url),
        location: property.location,
        title: property.title,
        price: property.price,
        rating: property.rating,
        dates: property.dates,
        guests: property.guests,
        bedrooms: property.bedrooms,
        beds: property.beds,
        bathrooms: property.bathrooms,
        host: {
          name: property.host_name,
          isSuperhost: property.host_is_superhost === 1,
          hostingSince: property.host_hosting_since,
          avatar: property.host_avatar
        },
        reviews: property.reviews
      };
    });

    res.json(favoritesWithImages);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

export default router;
