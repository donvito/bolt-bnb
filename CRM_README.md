# CRM Application with Login and SQLite Database

A full-stack Customer Relationship Management (CRM) application built with React, TypeScript, Express, and SQLite.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes

### CRM Functionality
- **Dashboard**: Overview of all CRM data with statistics
- **Contacts Management**: Create, read, update, and delete contacts
- **Companies Management**: Manage company information
- **Deals Management**: Track deals with different stages (Lead, Qualified, Proposal, Negotiation, Closed Won/Lost)

## Technology Stack

### Frontend
- React 18
- TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Express.js
- SQLite (better-sqlite3)
- JWT for authentication
- bcryptjs for password hashing

## Project Structure

```
/vercel/sandbox/
├── server/
│   ├── server.ts       # Express server with all API routes
│   ├── database.ts     # SQLite database schema and initialization
│   ├── auth.ts         # JWT authentication middleware
│   └── crm.db          # SQLite database file (auto-generated)
├── src/
│   ├── context/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── hooks/
│   │   └── useApi.ts          # API calling hook
│   ├── pages/
│   │   ├── Login.tsx          # Login/Register page
│   │   ├── Dashboard.tsx      # Main dashboard
│   │   ├── Contacts.tsx       # Contacts management
│   │   ├── Companies.tsx      # Companies management
│   │   └── Deals.tsx          # Deals management
│   └── App.tsx                # Main app with routing
```

## Getting Started

### Installation

Dependencies are already installed, but if you need to reinstall:

```bash
npm install
```

### Running the Application

#### Option 1: Run both servers simultaneously
```bash
npm run dev:all
```

#### Option 2: Run servers separately

Terminal 1 - Backend server:
```bash
npm run dev:server
```

Terminal 2 - Frontend development server:
```bash
npm run dev
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## Default Credentials

For testing purposes, a default admin account is created automatically:

- **Email**: admin@crm.com
- **Password**: admin123

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get single contact
- `POST /api/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Companies
- `GET /api/companies` - Get all companies
- `GET /api/companies/:id` - Get single company
- `POST /api/companies` - Create company
- `PUT /api/companies/:id` - Update company
- `DELETE /api/companies/:id` - Delete company

### Deals
- `GET /api/deals` - Get all deals
- `POST /api/deals` - Create deal
- `PUT /api/deals/:id` - Update deal
- `DELETE /api/deals/:id` - Delete deal

### Dashboard
- `GET /api/stats` - Get dashboard statistics

## Database Schema

### Users Table
- id (PRIMARY KEY)
- email (UNIQUE)
- password (hashed)
- name
- created_at

### Contacts Table
- id (PRIMARY KEY)
- first_name
- last_name
- email
- phone
- title
- company_id (FOREIGN KEY)
- created_by (FOREIGN KEY)
- created_at
- updated_at

### Companies Table
- id (PRIMARY KEY)
- name
- industry
- website
- phone
- address
- created_by (FOREIGN KEY)
- created_at
- updated_at

### Deals Table
- id (PRIMARY KEY)
- title
- value
- stage (lead, qualified, proposal, negotiation, closed_won, closed_lost)
- company_id (FOREIGN KEY)
- contact_id (FOREIGN KEY)
- created_by (FOREIGN KEY)
- close_date
- created_at
- updated_at

### Notes Table
- id (PRIMARY KEY)
- content
- contact_id (FOREIGN KEY)
- company_id (FOREIGN KEY)
- deal_id (FOREIGN KEY)
- created_by (FOREIGN KEY)
- created_at

## Features Highlight

1. **Secure Authentication**: Passwords are hashed with bcrypt, and JWT tokens are used for session management.

2. **Relationship Management**: Contacts can be linked to companies, deals can be associated with both contacts and companies.

3. **Deal Pipeline**: Track deals through various stages from lead to closed (won/lost).

4. **Responsive UI**: Built with Tailwind CSS for a modern, responsive interface.

5. **Real-time Updates**: Changes are immediately reflected in the UI after database operations.

## Development Notes

- The SQLite database file (crm.db) is created automatically in the server directory when you first run the backend.
- All API routes require authentication except login and register endpoints.
- Foreign key constraints are enabled to maintain data integrity.

## Security Considerations

For production deployment:
1. Change the JWT_SECRET in server/auth.ts
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Implement rate limiting
5. Add input validation and sanitization
6. Set up proper CORS policies

## License

This project is created for demonstration purposes.
