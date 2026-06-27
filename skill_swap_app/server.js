import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import bodyParser from 'body-parser';
import { createRequire } from 'module';

// eslint-disable-next-line no-undef
const require = createRequire(import.meta.url);

const jsonServer = require('json-server');

const app = express();
const PORT = Number(process.env.PORT) || 3001;



// Basic middleware
app.use(cors());
app.use(bodyParser.json({ limit: '1mb' }));

// JWT config
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// Create a json-server instance for normal CRUD routes
const server = jsonServer.create();
const router = jsonServer.router('./db.json');

// AUTH endpoints must be mounted BEFORE json-server so they don't get swallowed
// Helper: read users from json-server database
// json-server exposes access to its internal db via router.db
function getDb() {
  // eslint-disable-next-line no-undef
  return router.db;
}


function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice('7') : null;
  if (!token) return res.status(401).json({ message: 'Missing token' });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const db = getDb();
    const user = db.get('users').find({ id: decoded.sub }).value();
    if (!user) return res.status(401).json({ message: 'Invalid token' });

    req.auth = { user };
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

// AUTH endpoints
app.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'name, email, password are required' });
  }

  const db = getDb();
  const existing = db.get('users').find({ email }).value();
  if (existing) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const id = `user_${Date.now()}`;

  const user = {
    id,
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  db.get('users').push(user).write();

  const token = signToken(user);
  return res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  const db = getDb();
  const user = db.get('users').find({ email }).value();
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken(user);
  return res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
});

app.get('/auth/me', authMiddleware, (req, res) => {
  const user = req.auth.user;
  return res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

// Mount json-server routes AFTER auth endpoints
app.use('/', server);
server.use('/', router);

// Start server
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`SkillSwap auth server listening on http://localhost:${PORT}`);
});


