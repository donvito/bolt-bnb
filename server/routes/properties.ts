import { Router } from 'express';
import { db } from '../db/schema';

const router = Router();

// Get all properties
router.get('/', (req, res) => {
  try {
    const properties = db.prepare(`
      SELECT
        p.*,
        h.name as host_name,
        h.avatar as host_avatar,
        h.is_superhost as host_is_superhost,
        h.hosting_since as host_hosting_since
      FROM properties p
      JOIN hosts h ON p.host_id = h.id
    `).all();

    // Get images for each property
    const propertiesWithImages = properties.map((property: any) => {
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

    res.json(propertiesWithImages);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
});

// Get single property by ID
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;

    const property = db.prepare(`
      SELECT
        p.*,
        h.name as host_name,
        h.avatar as host_avatar,
        h.is_superhost as host_is_superhost,
        h.hosting_since as host_hosting_since
      FROM properties p
      JOIN hosts h ON p.host_id = h.id
      WHERE p.id = ?
    `).get(id);

    if (!property) {
      return res.status(404).json({ error: 'Property not found' });
    }

    // Get images for the property
    const images = db.prepare('SELECT url FROM images WHERE property_id = ? ORDER BY position').all(id);

    const propertyWithImages = {
      id: (property as any).id,
      imageUrl: (property as any).image_url,
      images: images.map((img: any) => img.url),
      location: (property as any).location,
      title: (property as any).title,
      price: (property as any).price,
      rating: (property as any).rating,
      dates: (property as any).dates,
      guests: (property as any).guests,
      bedrooms: (property as any).bedrooms,
      beds: (property as any).beds,
      bathrooms: (property as any).bathrooms,
      host: {
        name: (property as any).host_name,
        isSuperhost: (property as any).host_is_superhost === 1,
        hostingSince: (property as any).host_hosting_since,
        avatar: (property as any).host_avatar
      },
      reviews: (property as any).reviews
    };

    res.json(propertyWithImages);
  } catch (error) {
    console.error('Error fetching property:', error);
    res.status(500).json({ error: 'Failed to fetch property' });
  }
});

export default router;
