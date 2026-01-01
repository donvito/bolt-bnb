# bolt-bnb

An Airbnb-inspired property rental application built with React, TypeScript, and SQLite.

[Edit in StackBlitz next generation editor ⚡️](https://stackblitz.com/~/github.com/donvito/bolt-bnb)

## Features

- Browse property listings
- View detailed property information
- SQLite database with Prisma schema
- Responsive design with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the database:
   ```bash
   npm run db:setup
   ```

   This will create the SQLite database and seed it with sample property data.

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Database

The application uses SQLite for data persistence. The database schema is defined in `prisma/schema.prisma` and includes:

- **Property**: Property listings with details like location, price, rating, etc.
- **Host**: Host information for each property

### Database Commands

- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed the database with sample data
- `npm run db:setup` - Run migrations and seed in one command

### Database Schema

The database is located at `prisma/dev.db` (gitignored). The schema includes:

- Properties with images, location, pricing, and amenities
- Host information with superhost status and ratings
- Relationships between properties and hosts

## Project Structure

```
bolt-bnb/
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── migrations/          # Database migrations
│   └── seed.ts             # Database seed data
├── scripts/
│   ├── migrate.js          # Migration script
│   └── seed.js             # Seeding script
├── src/
│   ├── components/         # React components
│   ├── data/              # Static data
│   ├── lib/               # Utilities and database client
│   ├── pages/             # Page components
│   └── types.ts           # TypeScript types
└── public/                # Static assets
```

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **SQLite** - Database
- **Prisma** - Database schema and migrations
- **better-sqlite3** - Node.js SQLite client
- **React Router** - Routing
- **Lucide React** - Icons