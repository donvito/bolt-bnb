import express from 'express';
import cors from 'cors';
import { initializeDatabase } from './db/schema';
import { seedDatabase } from './db/seed';
import propertiesRouter from './routes/properties';
import reservationsRouter from './routes/reservations';
import favoritesRouter from './routes/favorites';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();
seedDatabase();

// Routes
app.use('/api/properties', propertiesRouter);
app.use('/api/reservations', reservationsRouter);
app.use('/api/favorites', favoritesRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
