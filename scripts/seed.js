import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Open the database
const db = new Database(path.join(__dirname, '../prisma/dev.db'));

try {
  // Clear existing data
  db.prepare('DELETE FROM Property').run();
  db.prepare('DELETE FROM Host').run();

  console.log('🗑️  Cleared existing data');

  // Insert hosts
  const insertHost = db.prepare(`
    INSERT INTO Host (name, isSuperhost, hostingSince, avatar, updatedAt)
    VALUES (?, ?, ?, ?, datetime('now'))
  `);

  const hosts = [
    { name: 'Sarah', isSuperhost: 1, hostingSince: '3 years hosting', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Michael', isSuperhost: 1, hostingSince: '5 years hosting', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Elena', isSuperhost: 1, hostingSince: '7 years hosting', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'David', isSuperhost: 1, hostingSince: '4 years hosting', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Anders', isSuperhost: 1, hostingSince: '2 years hosting', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Sophie', isSuperhost: 1, hostingSince: '6 years hosting', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Ibrahim', isSuperhost: 1, hostingSince: '4 years hosting', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' },
    { name: 'Thomas', isSuperhost: 1, hostingSince: '8 years hosting', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80' }
  ];

  const hostIds = [];
  for (const host of hosts) {
    const result = insertHost.run(host.name, host.isSuperhost, host.hostingSince, host.avatar);
    hostIds.push(result.lastInsertRowid);
  }

  console.log(`✅ Created ${hostIds.length} hosts`);

  // Insert properties
  const insertProperty = db.prepare(`
    INSERT INTO Property (imageUrl, images, location, title, price, rating, dates, guests, bedrooms, beds, bathrooms, reviews, hostId, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
  `);

  const properties = [
    {
      imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Bali, Indonesia",
      title: "Luxury Villa with Infinity Pool",
      price: 350,
      rating: 4.98,
      dates: "Mar 15-20",
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 2.5,
      reviews: 33,
      hostId: 0
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1484301548518-d0e0a5db0fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Aspen, Colorado",
      title: "Cozy Mountain Cabin with Hot Tub",
      price: 425,
      rating: 4.95,
      dates: "Mar 1-6",
      guests: 6,
      bedrooms: 3,
      beds: 4,
      bathrooms: 2,
      reviews: 127,
      hostId: 1
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1614622367936-5e7b8d0b8882?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1614622367805-09e1e0960845?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Santorini, Greece",
      title: "Traditional Cave House with Caldera View",
      price: 550,
      rating: 4.99,
      dates: "Apr 10-15",
      guests: 2,
      bedrooms: 1,
      beds: 1,
      bathrooms: 1,
      reviews: 245,
      hostId: 2
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "New York City, USA",
      title: "Luxury Penthouse in Manhattan",
      price: 800,
      rating: 4.92,
      dates: "Mar 20-25",
      guests: 4,
      bedrooms: 2,
      beds: 2,
      bathrooms: 2,
      reviews: 89,
      hostId: 3
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Norwegian Fjords",
      title: "Modern Cabin with Fjord Views",
      price: 375,
      rating: 4.97,
      dates: "Jun 1-6",
      guests: 4,
      bedrooms: 2,
      beds: 3,
      bathrooms: 1,
      reviews: 42,
      hostId: 4
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Paris, France",
      title: "Chic Apartment near Eiffel Tower",
      price: 450,
      rating: 4.94,
      dates: "May 15-20",
      guests: 2,
      bedrooms: 1,
      beds: 1,
      bathrooms: 1,
      reviews: 167,
      hostId: 5
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1564078516393-cf04bd966897?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1564078516393-cf04bd966897?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Maldives",
      title: "Overwater Villa with Private Pool",
      price: 1200,
      rating: 5.0,
      dates: "Apr 1-6",
      guests: 2,
      bedrooms: 1,
      beds: 1,
      bathrooms: 1,
      reviews: 78,
      hostId: 6
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      images: JSON.stringify([
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
      ]),
      location: "Swiss Alps",
      title: "Luxury Chalet with Mountain Views",
      price: 900,
      rating: 4.96,
      dates: "Dec 10-15",
      guests: 8,
      bedrooms: 4,
      beds: 6,
      bathrooms: 3,
      reviews: 203,
      hostId: 7
    }
  ];

  for (let i = 0; i < properties.length; i++) {
    const prop = properties[i];
    insertProperty.run(
      prop.imageUrl,
      prop.images,
      prop.location,
      prop.title,
      prop.price,
      prop.rating,
      prop.dates,
      prop.guests,
      prop.bedrooms,
      prop.beds,
      prop.bathrooms,
      prop.reviews,
      hostIds[prop.hostId]
    );
  }

  console.log(`✅ Created ${properties.length} properties`);
  console.log('🎉 Database seeded successfully!');

} catch (error) {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
} finally {
  db.close();
}
