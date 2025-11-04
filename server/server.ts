import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import db, { initializeDatabase } from './database.js';
import { generateToken, authenticateToken, AuthRequest } from './auth.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initializeDatabase();

// ============= AUTH ROUTES =============

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken(user.id);

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  });
});

// Register
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Email, password, and name required' });
  }

  // Check if user exists
  const existingUser = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existingUser) {
    return res.status(409).json({ error: 'User already exists' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  try {
    const result = db.prepare('INSERT INTO users (email, password, name) VALUES (?, ?, ?)').run(
      email,
      hashedPassword,
      name
    );

    const token = generateToken(result.lastInsertRowid as number);

    res.status(201).json({
      token,
      user: {
        id: result.lastInsertRowid,
        email,
        name
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req: AuthRequest, res) => {
  const user = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?').get(req.userId) as any;

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json(user);
});

// ============= CONTACTS ROUTES =============

// Get all contacts
app.get('/api/contacts', authenticateToken, (req: AuthRequest, res) => {
  const contacts = db.prepare(`
    SELECT c.*, co.name as company_name
    FROM contacts c
    LEFT JOIN companies co ON c.company_id = co.id
    ORDER BY c.created_at DESC
  `).all();

  res.json(contacts);
});

// Get single contact
app.get('/api/contacts/:id', authenticateToken, (req: AuthRequest, res) => {
  const contact = db.prepare(`
    SELECT c.*, co.name as company_name
    FROM contacts c
    LEFT JOIN companies co ON c.company_id = co.id
    WHERE c.id = ?
  `).get(req.params.id);

  if (!contact) {
    return res.status(404).json({ error: 'Contact not found' });
  }

  res.json(contact);
});

// Create contact
app.post('/api/contacts', authenticateToken, (req: AuthRequest, res) => {
  const { first_name, last_name, email, phone, title, company_id } = req.body;

  if (!first_name || !last_name) {
    return res.status(400).json({ error: 'First name and last name required' });
  }

  try {
    const result = db.prepare(`
      INSERT INTO contacts (first_name, last_name, email, phone, title, company_id, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(first_name, last_name, email || null, phone || null, title || null, company_id || null, req.userId);

    const newContact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(newContact);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create contact' });
  }
});

// Update contact
app.put('/api/contacts/:id', authenticateToken, (req: AuthRequest, res) => {
  const { first_name, last_name, email, phone, title, company_id } = req.body;

  try {
    db.prepare(`
      UPDATE contacts
      SET first_name = ?, last_name = ?, email = ?, phone = ?, title = ?, company_id = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(first_name, last_name, email || null, phone || null, title || null, company_id || null, req.params.id);

    const updatedContact = db.prepare('SELECT * FROM contacts WHERE id = ?').get(req.params.id);

    res.json(updatedContact);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update contact' });
  }
});

// Delete contact
app.delete('/api/contacts/:id', authenticateToken, (req: AuthRequest, res) => {
  try {
    db.prepare('DELETE FROM contacts WHERE id = ?').run(req.params.id);
    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete contact' });
  }
});

// ============= COMPANIES ROUTES =============

// Get all companies
app.get('/api/companies', authenticateToken, (req: AuthRequest, res) => {
  const companies = db.prepare('SELECT * FROM companies ORDER BY created_at DESC').all();
  res.json(companies);
});

// Get single company
app.get('/api/companies/:id', authenticateToken, (req: AuthRequest, res) => {
  const company = db.prepare('SELECT * FROM companies WHERE id = ?').get(req.params.id);

  if (!company) {
    return res.status(404).json({ error: 'Company not found' });
  }

  res.json(company);
});

// Create company
app.post('/api/companies', authenticateToken, (req: AuthRequest, res) => {
  const { name, industry, website, phone, address } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Company name required' });
  }

  try {
    const result = db.prepare(`
      INSERT INTO companies (name, industry, website, phone, address, created_by)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(name, industry || null, website || null, phone || null, address || null, req.userId);

    const newCompany = db.prepare('SELECT * FROM companies WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(newCompany);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create company' });
  }
});

// Update company
app.put('/api/companies/:id', authenticateToken, (req: AuthRequest, res) => {
  const { name, industry, website, phone, address } = req.body;

  try {
    db.prepare(`
      UPDATE companies
      SET name = ?, industry = ?, website = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, industry || null, website || null, phone || null, address || null, req.params.id);

    const updatedCompany = db.prepare('SELECT * FROM companies WHERE id = ?').get(req.params.id);

    res.json(updatedCompany);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update company' });
  }
});

// Delete company
app.delete('/api/companies/:id', authenticateToken, (req: AuthRequest, res) => {
  try {
    db.prepare('DELETE FROM companies WHERE id = ?').run(req.params.id);
    res.json({ message: 'Company deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete company' });
  }
});

// ============= DEALS ROUTES =============

// Get all deals
app.get('/api/deals', authenticateToken, (req: AuthRequest, res) => {
  const deals = db.prepare(`
    SELECT d.*, co.name as company_name,
           c.first_name || ' ' || c.last_name as contact_name
    FROM deals d
    LEFT JOIN companies co ON d.company_id = co.id
    LEFT JOIN contacts c ON d.contact_id = c.id
    ORDER BY d.created_at DESC
  `).all();

  res.json(deals);
});

// Create deal
app.post('/api/deals', authenticateToken, (req: AuthRequest, res) => {
  const { title, value, stage, company_id, contact_id, close_date } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Deal title required' });
  }

  try {
    const result = db.prepare(`
      INSERT INTO deals (title, value, stage, company_id, contact_id, close_date, created_by)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(title, value || null, stage || 'lead', company_id || null, contact_id || null, close_date || null, req.userId);

    const newDeal = db.prepare('SELECT * FROM deals WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(newDeal);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create deal' });
  }
});

// Update deal
app.put('/api/deals/:id', authenticateToken, (req: AuthRequest, res) => {
  const { title, value, stage, company_id, contact_id, close_date } = req.body;

  try {
    db.prepare(`
      UPDATE deals
      SET title = ?, value = ?, stage = ?, company_id = ?, contact_id = ?, close_date = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, value || null, stage, company_id || null, contact_id || null, close_date || null, req.params.id);

    const updatedDeal = db.prepare('SELECT * FROM deals WHERE id = ?').get(req.params.id);

    res.json(updatedDeal);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update deal' });
  }
});

// Delete deal
app.delete('/api/deals/:id', authenticateToken, (req: AuthRequest, res) => {
  try {
    db.prepare('DELETE FROM deals WHERE id = ?').run(req.params.id);
    res.json({ message: 'Deal deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete deal' });
  }
});

// ============= DASHBOARD STATS =============

app.get('/api/stats', authenticateToken, (req: AuthRequest, res) => {
  const stats = {
    totalContacts: (db.prepare('SELECT COUNT(*) as count FROM contacts').get() as any).count,
    totalCompanies: (db.prepare('SELECT COUNT(*) as count FROM companies').get() as any).count,
    totalDeals: (db.prepare('SELECT COUNT(*) as count FROM deals').get() as any).count,
    totalValue: (db.prepare('SELECT COALESCE(SUM(value), 0) as total FROM deals').get() as any).total,
  };

  res.json(stats);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
