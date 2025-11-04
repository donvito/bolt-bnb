import db, { initializeDatabase } from './database';
import { properties } from '../data/properties';

export function seedDatabase() {
  // Initialize database tables
  initializeDatabase();

  // Check if data already exists
  const existingProperties = db.prepare('SELECT COUNT(*) as count FROM properties').get() as { count: number };
  
  if (existingProperties.count > 0) {
    console.log('Database already seeded');
    return;
  }

  console.log('Seeding database...');

  // Prepare statements
  const insertHost = db.prepare(`
    INSERT INTO hosts (name, is_superhost, hosting_since, avatar)
    VALUES (?, ?, ?, ?)
  `);

  const insertProperty = db.prepare(`
    INSERT INTO properties (location, title, price, rating, dates, guests, bedrooms, beds, bathrooms, reviews, host_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertImage = db.prepare(`
    INSERT INTO property_images (property_id, image_url, is_primary, display_order)
    VALUES (?, ?, ?, ?)
  `);

  // Use transaction for better performance
  const seedTransaction = db.transaction(() => {
    properties.forEach((property) => {
      // Insert host
      const hostResult = insertHost.run(
        property.host.name,
        property.host.isSuperhost ? 1 : 0,
        property.host.hostingSince,
        property.host.avatar
      );
      const hostId = hostResult.lastInsertRowid;

      // Insert property
      const propertyResult = insertProperty.run(
        property.location,
        property.title,
        property.price,
        property.rating,
        property.dates,
        property.guests,
        property.bedrooms,
        property.beds,
        property.bathrooms,
        property.reviews,
        hostId
      );
      const propertyId = propertyResult.lastInsertRowid;

      // Insert images
      property.images.forEach((imageUrl, index) => {
        insertImage.run(
          propertyId,
          imageUrl,
          index === 0 ? 1 : 0, // First image is primary
          index
        );
      });
    });
  });

  seedTransaction();
  console.log(`Database seeded with ${properties.length} properties`);
}

// Run seed when this file is executed directly
seedDatabase();
db.close();
