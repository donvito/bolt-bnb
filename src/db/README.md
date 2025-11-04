# Database Setup

This directory contains the SQLite database configuration and utilities for the property rental application.

## Files

- **database.ts**: Database connection and schema initialization
- **seed.ts**: Database seeding script with sample property data
- **queries.ts**: Database query functions for CRUD operations

## Database Schema

### Tables

#### hosts
- `id`: Primary key
- `name`: Host name
- `is_superhost`: Boolean (0 or 1)
- `hosting_since`: Text describing hosting duration
- `avatar`: URL to host avatar image

#### properties
- `id`: Primary key
- `location`: Property location
- `title`: Property title
- `price`: Nightly price
- `rating`: Property rating (0-5)
- `dates`: Available dates
- `guests`: Maximum number of guests
- `bedrooms`: Number of bedrooms
- `beds`: Number of beds
- `bathrooms`: Number of bathrooms
- `reviews`: Number of reviews
- `host_id`: Foreign key to hosts table

#### property_images
- `id`: Primary key
- `property_id`: Foreign key to properties table
- `image_url`: URL to image
- `is_primary`: Boolean (0 or 1) - indicates main property image
- `display_order`: Order for displaying images

## Usage

### Initialize and Seed Database

```bash
npm run db:seed
```

This will:
1. Create the database file (`properties.db`) in the project root
2. Create all necessary tables
3. Seed the database with sample property data

### Query Functions

```typescript
import { getAllProperties, getPropertyById, searchPropertiesByLocation } from './db/queries';

// Get all properties
const properties = getAllProperties();

// Get a specific property
const property = getPropertyById(1);

// Search properties by location
const baliProperties = searchPropertiesByLocation('Bali');
```

## Notes

- The database file (`properties.db`) is excluded from version control via `.gitignore`
- Foreign key constraints are enabled
- The seed script checks if data already exists to prevent duplicate entries
- All queries return data in the same format as the original static data structure
