import { db } from './schema';

// Import the existing properties data
const propertiesData = [
  {
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Bali, Indonesia",
    title: "Luxury Villa with Infinity Pool",
    price: 350,
    rating: 4.98,
    dates: "Mar 15-20",
    guests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2.5,
    host: {
      name: "Sarah",
      isSuperhost: true,
      hostingSince: "3 years hosting",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 33
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1484301548518-d0e0a5db0fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Aspen, Colorado",
    title: "Cozy Mountain Cabin with Hot Tub",
    price: 425,
    rating: 4.95,
    dates: "Mar 1-6",
    guests: 6,
    bedrooms: 3,
    beds: 4,
    bathrooms: 2,
    host: {
      name: "Michael",
      isSuperhost: true,
      hostingSince: "5 years hosting",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 127
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1614622367936-5e7b8d0b8882?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1614622367805-09e1e0960845?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Santorini, Greece",
    title: "Traditional Cave House with Caldera View",
    price: 550,
    rating: 4.99,
    dates: "Apr 10-15",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    host: {
      name: "Elena",
      isSuperhost: true,
      hostingSince: "7 years hosting",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 245
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "New York City, USA",
    title: "Luxury Penthouse in Manhattan",
    price: 800,
    rating: 4.92,
    dates: "Mar 20-25",
    guests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
    host: {
      name: "David",
      isSuperhost: true,
      hostingSince: "4 years hosting",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 89
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Norwegian Fjords",
    title: "Modern Cabin with Fjord Views",
    price: 375,
    rating: 4.97,
    dates: "Jun 1-6",
    guests: 4,
    bedrooms: 2,
    beds: 3,
    bathrooms: 1,
    host: {
      name: "Anders",
      isSuperhost: true,
      hostingSince: "2 years hosting",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 42
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Paris, France",
    title: "Chic Apartment near Eiffel Tower",
    price: 450,
    rating: 4.94,
    dates: "May 15-20",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    host: {
      name: "Sophie",
      isSuperhost: true,
      hostingSince: "6 years hosting",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 167
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Maldives",
    title: "Overwater Villa with Private Pool",
    price: 1200,
    rating: 5.0,
    dates: "Apr 1-6",
    guests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    host: {
      name: "Ibrahim",
      isSuperhost: true,
      hostingSince: "4 years hosting",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 78
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    location: "Swiss Alps",
    title: "Luxury Chalet with Mountain Views",
    price: 900,
    rating: 4.96,
    dates: "Dec 10-15",
    guests: 8,
    bedrooms: 4,
    beds: 6,
    bathrooms: 3,
    host: {
      name: "Thomas",
      isSuperhost: true,
      hostingSince: "8 years hosting",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
    },
    reviews: 203
  }
];

export function seedDatabase() {
  // Check if data already exists
  const existingProperties = db.prepare('SELECT COUNT(*) as count FROM properties').get() as { count: number };

  if (existingProperties.count > 0) {
    console.log('Database already seeded, skipping...');
    return;
  }

  console.log('Seeding database with property data...');

  const insertHost = db.prepare(`
    INSERT INTO hosts (name, avatar, is_superhost, hosting_since)
    VALUES (?, ?, ?, ?)
  `);

  const insertProperty = db.prepare(`
    INSERT INTO properties (host_id, location, title, price, rating, dates, guests, bedrooms, beds, bathrooms, reviews, image_url)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertImage = db.prepare(`
    INSERT INTO images (property_id, url, position)
    VALUES (?, ?, ?)
  `);

  // Seed data in a transaction for better performance
  const seedAll = db.transaction(() => {
    propertiesData.forEach((property) => {
      // Insert host
      const hostResult = insertHost.run(
        property.host.name,
        property.host.avatar,
        property.host.isSuperhost ? 1 : 0,
        property.host.hostingSince
      );
      const hostId = hostResult.lastInsertRowid;

      // Insert property
      const propertyResult = insertProperty.run(
        hostId,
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
        property.imageUrl
      );
      const propertyId = propertyResult.lastInsertRowid;

      // Insert images
      property.images.forEach((imageUrl, index) => {
        insertImage.run(propertyId, imageUrl, index);
      });
    });
  });

  seedAll();
  console.log(`Successfully seeded ${propertiesData.length} properties`);
}
