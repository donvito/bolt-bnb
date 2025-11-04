# Bolt.bnb - Airbnb Clone with SQLite Database

A full-stack vacation rental platform built with React, TypeScript, Express, and SQLite.

[Edit in StackBlitz next generation editor ⚡️](https://stackblitz.com/~/github.com/donvito/bolt-bnb)

## Features

- Property listings with detailed information
- SQLite database for persistent data storage
- REST API endpoints for properties, reservations, and favorites
- Responsive design with Tailwind CSS
- Property detail pages with booking functionality
- Host information and ratings

## Tech Stack

### Frontend
- React 18.3.1
- TypeScript
- React Router DOM
- Tailwind CSS
- Vite
- Lucide React (icons)

### Backend
- Express 5.1.0
- Better-SQLite3
- TypeScript
- CORS enabled

## Database Schema

The SQLite database includes the following tables:

- **hosts**: Host information (name, avatar, superhost status, hosting duration)
- **properties**: Property details (location, title, price, rating, amenities, etc.)
- **images**: Property images with ordering
- **reservations**: Booking information
- **favorites**: User wishlists

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

### Running the Application

You have two options:

#### Option 1: Run both server and client together
```bash
npm run dev:all
```

#### Option 2: Run server and client separately

In one terminal, start the backend server:
```bash
npm run server
```

In another terminal, start the frontend:
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### API Endpoints

#### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get a single property

#### Reservations
- `POST /api/reservations` - Create a new reservation
- `GET /api/reservations/property/:propertyId` - Get reservations for a property

#### Favorites
- `POST /api/favorites` - Add property to favorites
- `DELETE /api/favorites/:userId/:propertyId` - Remove from favorites
- `GET /api/favorites/:userId` - Get user's favorites

#### Health Check
- `GET /api/health` - Server health status

## Database

The SQLite database file (`bolt.db`) is automatically created and seeded with 8 properties when you first run the server.

### Database Location
The database file is located at the project root: `./bolt.db`

### Resetting the Database
To reset the database, simply delete `bolt.db` and restart the server. It will automatically recreate and seed the database.

```bash
rm bolt.db
npm run server
```

## Project Structure

```
/
├── server/                 # Backend server
│   ├── db/
│   │   ├── schema.ts      # Database schema and initialization
│   │   └── seed.ts        # Database seeding with initial data
│   ├── routes/
│   │   ├── properties.ts  # Property endpoints
│   │   ├── reservations.ts # Reservation endpoints
│   │   └── favorites.ts   # Favorites endpoints
│   └── index.ts           # Express server entry point
├── src/                   # Frontend React app
│   ├── components/        # React components
│   ├── pages/             # Page components
│   ├── data/              # Static data (original hardcoded data)
│   ├── types.ts           # TypeScript interfaces
│   └── App.tsx            # Main app component
├── bolt.db                # SQLite database file (auto-generated)
└── package.json
```

## Development

### Building for Production
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## License

MIT