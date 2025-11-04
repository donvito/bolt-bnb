# SQLite Database Usage Guide

## Overview

This project now includes a SQLite database for storing property data. The database provides a more scalable and flexible solution compared to static data files.

## Setup

### 1. Install Dependencies

Dependencies are already installed. The project uses:
- `better-sqlite3`: Fast, synchronous SQLite3 bindings for Node.js
- `@types/better-sqlite3`: TypeScript type definitions
- `tsx`: TypeScript execution for Node.js scripts

### 2. Initialize and Seed Database

```bash
npm run db:seed
```

This command will:
- Create `properties.db` in the project root
- Create all necessary tables (hosts, properties, property_images)
- Populate the database with sample property data

### 3. Test Database Queries

```bash
npm run db:test
```

This runs a test suite to verify all database operations work correctly.

## Database Structure

### Tables

#### `hosts`
Stores information about property hosts.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| name | TEXT | Host name |
| is_superhost | INTEGER | 1 if superhost, 0 otherwise |
| hosting_since | TEXT | Hosting duration description |
| avatar | TEXT | URL to host avatar image |

#### `properties`
Stores property listings.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| location | TEXT | Property location |
| title | TEXT | Property title |
| price | REAL | Nightly price |
| rating | REAL | Property rating (0-5) |
| dates | TEXT | Available dates |
| guests | INTEGER | Maximum guests |
| bedrooms | INTEGER | Number of bedrooms |
| beds | INTEGER | Number of beds |
| bathrooms | REAL | Number of bathrooms |
| reviews | INTEGER | Number of reviews |
| host_id | INTEGER | Foreign key to hosts table |

#### `property_images`
Stores property images with ordering.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key |
| property_id | INTEGER | Foreign key to properties table |
| image_url | TEXT | URL to image |
| is_primary | INTEGER | 1 if primary image, 0 otherwise |
| display_order | INTEGER | Order for displaying images |

## Using the Database in Your Application

### Import Query Functions

```typescript
import { getAllProperties, getPropertyById, searchPropertiesByLocation } from './db/queries';
```

### Get All Properties

```typescript
const properties = getAllProperties();
console.log(`Found ${properties.length} properties`);
```

### Get a Specific Property

```typescript
const property = getPropertyById(1);
if (property) {
  console.log(`Property: ${property.title}`);
  console.log(`Location: ${property.location}`);
  console.log(`Price: $${property.price}/night`);
}
```

### Search Properties by Location

```typescript
const baliProperties = searchPropertiesByLocation('Bali');
console.log(`Found ${baliProperties.length} properties in Bali`);
```

## Data Format

All query functions return data in the same format as the original static data:

```typescript
interface Property {
  id?: number;
  imageUrl: string;        // Primary image URL
  images: string[];        // Array of all image URLs
  location: string;
  title: string;
  price: number;
  rating: number;
  dates: string;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  host: {
    name: string;
    isSuperhost: boolean;
    hostingSince: string;
    avatar: string;
  };
  reviews: number;
}
```

## Updating Your Application

To use the database instead of static data, update your components:

### Before (Static Data)

```typescript
import { properties } from './data/properties';

function App() {
  return <Home properties={properties} />;
}
```

### After (Database)

```typescript
import { getAllProperties } from './db/queries';

function App() {
  const properties = getAllProperties();
  return <Home properties={properties} />;
}
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run db:seed` | Initialize and seed the database |
| `npm run db:test` | Run database query tests |

## Notes

- The database file (`properties.db`) is excluded from version control
- Foreign key constraints are enabled for data integrity
- The seed script prevents duplicate data insertion
- All queries are synchronous for simplicity
- The database is created in the project root directory

## Extending the Database

To add new tables or modify the schema:

1. Update `src/db/database.ts` with new table definitions
2. Update `src/db/seed.ts` to populate new tables
3. Add query functions in `src/db/queries.ts`
4. Update TypeScript interfaces to match new data structure

## Troubleshooting

### Database file not found
Run `npm run db:seed` to create and initialize the database.

### Data not appearing
Ensure the seed script completed successfully. Check for error messages.

### TypeScript errors
Run `npx tsc --noEmit` to check for type errors.

### Build errors
Run `npm run build` to verify the project compiles correctly.
