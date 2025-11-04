import db from './database';

export interface Host {
  name: string;
  isSuperhost: boolean;
  hostingSince: string;
  avatar: string;
}

export interface Property {
  id?: number;
  imageUrl: string;
  images: string[];
  location: string;
  title: string;
  price: number;
  rating: number;
  dates: string;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  host: Host;
  reviews: number;
}

interface PropertyRow {
  id: number;
  location: string;
  title: string;
  price: number;
  rating: number;
  dates: string;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  reviews: number;
  host_name: string;
  host_is_superhost: number;
  host_hosting_since: string;
  host_avatar: string;
}

interface ImageRow {
  image_url: string;
  is_primary: number;
}

// Get all properties with their hosts and images
export function getAllProperties(): Property[] {
  const propertiesQuery = db.prepare(`
    SELECT 
      p.id,
      p.location,
      p.title,
      p.price,
      p.rating,
      p.dates,
      p.guests,
      p.bedrooms,
      p.beds,
      p.bathrooms,
      p.reviews,
      h.name as host_name,
      h.is_superhost as host_is_superhost,
      h.hosting_since as host_hosting_since,
      h.avatar as host_avatar
    FROM properties p
    JOIN hosts h ON p.host_id = h.id
    ORDER BY p.id
  `);

  const imagesQuery = db.prepare(`
    SELECT image_url, is_primary
    FROM property_images
    WHERE property_id = ?
    ORDER BY display_order
  `);

  const propertyRows = propertiesQuery.all() as PropertyRow[];

  return propertyRows.map((row) => {
    const images = imagesQuery.all(row.id) as ImageRow[];
    const imageUrls = images.map((img) => img.image_url);
    const primaryImage = images.find((img) => img.is_primary === 1)?.image_url || imageUrls[0];

    return {
      id: row.id,
      imageUrl: primaryImage,
      images: imageUrls,
      location: row.location,
      title: row.title,
      price: row.price,
      rating: row.rating,
      dates: row.dates,
      guests: row.guests,
      bedrooms: row.bedrooms,
      beds: row.beds,
      bathrooms: row.bathrooms,
      reviews: row.reviews,
      host: {
        name: row.host_name,
        isSuperhost: row.host_is_superhost === 1,
        hostingSince: row.host_hosting_since,
        avatar: row.host_avatar,
      },
    };
  });
}

// Get a single property by ID
export function getPropertyById(id: number): Property | null {
  const propertyQuery = db.prepare(`
    SELECT 
      p.id,
      p.location,
      p.title,
      p.price,
      p.rating,
      p.dates,
      p.guests,
      p.bedrooms,
      p.beds,
      p.bathrooms,
      p.reviews,
      h.name as host_name,
      h.is_superhost as host_is_superhost,
      h.hosting_since as host_hosting_since,
      h.avatar as host_avatar
    FROM properties p
    JOIN hosts h ON p.host_id = h.id
    WHERE p.id = ?
  `);

  const imagesQuery = db.prepare(`
    SELECT image_url, is_primary
    FROM property_images
    WHERE property_id = ?
    ORDER BY display_order
  `);

  const row = propertyQuery.get(id) as PropertyRow | undefined;

  if (!row) {
    return null;
  }

  const images = imagesQuery.all(id) as ImageRow[];
  const imageUrls = images.map((img) => img.image_url);
  const primaryImage = images.find((img) => img.is_primary === 1)?.image_url || imageUrls[0];

  return {
    id: row.id,
    imageUrl: primaryImage,
    images: imageUrls,
    location: row.location,
    title: row.title,
    price: row.price,
    rating: row.rating,
    dates: row.dates,
    guests: row.guests,
    bedrooms: row.bedrooms,
    beds: row.beds,
    bathrooms: row.bathrooms,
    reviews: row.reviews,
    host: {
      name: row.host_name,
      isSuperhost: row.host_is_superhost === 1,
      hostingSince: row.host_hosting_since,
      avatar: row.host_avatar,
    },
  };
}

// Search properties by location
export function searchPropertiesByLocation(location: string): Property[] {
  const propertiesQuery = db.prepare(`
    SELECT 
      p.id,
      p.location,
      p.title,
      p.price,
      p.rating,
      p.dates,
      p.guests,
      p.bedrooms,
      p.beds,
      p.bathrooms,
      p.reviews,
      h.name as host_name,
      h.is_superhost as host_is_superhost,
      h.hosting_since as host_hosting_since,
      h.avatar as host_avatar
    FROM properties p
    JOIN hosts h ON p.host_id = h.id
    WHERE p.location LIKE ?
    ORDER BY p.id
  `);

  const imagesQuery = db.prepare(`
    SELECT image_url, is_primary
    FROM property_images
    WHERE property_id = ?
    ORDER BY display_order
  `);

  const propertyRows = propertiesQuery.all(`%${location}%`) as PropertyRow[];

  return propertyRows.map((row) => {
    const images = imagesQuery.all(row.id) as ImageRow[];
    const imageUrls = images.map((img) => img.image_url);
    const primaryImage = images.find((img) => img.is_primary === 1)?.image_url || imageUrls[0];

    return {
      id: row.id,
      imageUrl: primaryImage,
      images: imageUrls,
      location: row.location,
      title: row.title,
      price: row.price,
      rating: row.rating,
      dates: row.dates,
      guests: row.guests,
      bedrooms: row.bedrooms,
      beds: row.beds,
      bathrooms: row.bathrooms,
      reviews: row.reviews,
      host: {
        name: row.host_name,
        isSuperhost: row.host_is_superhost === 1,
        hostingSince: row.host_hosting_since,
        avatar: row.host_avatar,
      },
    };
  });
}
