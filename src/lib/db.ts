import Database from 'better-sqlite3';
import path from 'path';
import { Property } from '../types';

// Get the database path
const dbPath = path.join(process.cwd(), 'prisma', 'dev.db');
const db = new Database(dbPath);

export interface DbProperty {
  id: number;
  imageUrl: string;
  images: string;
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
  hostId: number;
  createdAt: string;
  updatedAt: string;
}

export interface DbHost {
  id: number;
  name: string;
  isSuperhost: boolean;
  hostingSince: string;
  avatar: string | null;
  createdAt: string;
  updatedAt: string;
}

// Get all properties with their hosts
export function getAllProperties(): Property[] {
  const query = `
    SELECT
      p.*,
      h.name as host_name,
      h.isSuperhost as host_isSuperhost,
      h.hostingSince as host_hostingSince,
      h.avatar as host_avatar
    FROM Property p
    JOIN Host h ON p.hostId = h.id
  `;

  const rows = db.prepare(query).all() as any[];

  return rows.map(row => ({
    imageUrl: row.imageUrl,
    images: JSON.parse(row.images),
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
      isSuperhost: Boolean(row.host_isSuperhost),
      hostingSince: row.host_hostingSince,
      avatar: row.host_avatar
    }
  }));
}

// Get a single property by ID
export function getPropertyById(id: number): Property | null {
  const query = `
    SELECT
      p.*,
      h.name as host_name,
      h.isSuperhost as host_isSuperhost,
      h.hostingSince as host_hostingSince,
      h.avatar as host_avatar
    FROM Property p
    JOIN Host h ON p.hostId = h.id
    WHERE p.id = ?
  `;

  const row = db.prepare(query).get(id) as any;

  if (!row) return null;

  return {
    imageUrl: row.imageUrl,
    images: JSON.parse(row.images),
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
      isSuperhost: Boolean(row.host_isSuperhost),
      hostingSince: row.host_hostingSince,
      avatar: row.host_avatar
    }
  };
}

// Close the database connection (call this when the app shuts down)
export function closeDb() {
  db.close();
}

export default db;
