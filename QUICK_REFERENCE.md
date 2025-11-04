# SQLite Database - Quick Reference

## 🎯 Commands

| Command | Description |
|---------|-------------|
| `npm run db:seed` | Initialize and seed database |
| `npm run db:test` | Run database tests |
| `npm run build` | Build the project |

## 📁 File Structure

```
/vercel/sandbox/
├── properties.db              # SQLite database (auto-generated)
├── DATABASE_USAGE.md          # Detailed usage guide
├── SQLITE_SETUP_SUMMARY.md    # Setup summary
└── src/
    └── db/
        ├── database.ts        # Database connection & schema
        ├── seed.ts            # Seed script
        ├── queries.ts         # Query functions
        ├── test-queries.ts    # Test suite
        └── README.md          # Database documentation
```

## 💻 Code Examples

### Get All Properties
```typescript
import { getAllProperties } from './db/queries';
const properties = getAllProperties();
```

### Get Property by ID
```typescript
import { getPropertyById } from './db/queries';
const property = getPropertyById(1);
```

### Search by Location
```typescript
import { searchPropertiesByLocation } from './db/queries';
const results = searchPropertiesByLocation('Bali');
```

## 🗄️ Database Tables

- **hosts** - Property host information
- **properties** - Property listings
- **property_images** - Property images with ordering

## ✅ Status

- ✓ Database initialized (20KB)
- ✓ 8 properties seeded
- ✓ All tests passing
- ✓ TypeScript compilation successful
- ✓ Build successful

## 📖 Documentation

- **DATABASE_USAGE.md** - Full usage guide with examples
- **SQLITE_SETUP_SUMMARY.md** - Complete setup summary
- **src/db/README.md** - Database schema details
