import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';

const PORT = 3000;
const DATA_DIR = path.resolve(process.cwd(), '.data');
const AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.length >= 16
    ? process.env.ADMIN_SESSION_SECRET
    : crypto.randomBytes(32).toString('hex');

const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

interface StoredAdminHash {
  salt: string;
  hash: string;
  createdAt: string;
}

interface StoredInquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  company?: string;
  serviceType: string;
  budget: string;
  timeline: string;
  message: string;
  status: 'new' | 'in_review' | 'responded' | 'archived';
  internalNotes?: string;
}

const DEFAULT_INQUIRIES: StoredInquiry[] = [
  {
    id: 'CX-2026-8419',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    name: 'Emeka Nwosu',
    email: 'emeka@swiftpaylogistics.ng',
    company: 'SwiftPay Logistics Ltd',
    serviceType: 'Full Web App & E-Commerce',
    budget: '₦1,450,000 – ₦2,500,000',
    timeline: 'Within 1 month',
    message:
      'We want a clean internal portal for tracking dispatch orders, generating PDF invoices, and verifying Paystack transfers. Saw your PayTrack Invoice Portal case study and would love to discuss scope this week.',
    status: 'new',
    internalNotes: ''
  },
  {
    id: 'CX-2026-8102',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    name: 'Aisha Bello',
    email: 'aisha@zariahomegoods.com',
    company: 'Zaria Home & Craft',
    serviceType: 'Multi-Page Business Website',
    budget: '₦550,000 – ₦850,000',
    timeline: 'Immediate (Next 2 weeks)',
    message:
      'Looking for a fast online storefront with Paystack checkout. Our current theme takes over 4 seconds to load on mobile data and customers keep dropping off before payment.',
    status: 'in_review',
    internalNotes: 'Reviewed product catalog size. Recommended Multi-Page + Paystack package.'
  },
  {
    id: 'CX-2026-7934',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    name: 'Dr. Kunle Adebayo',
    email: 'k.adebayo@carepointclinics.ng',
    company: 'CarePoint Medical Centre',
    serviceType: 'Cross-Platform Mobile App (iOS & Android)',
    budget: '₦2,800,000 – ₦5,000,000',
    timeline: '1–3 months',
    message:
      'We want to expand our ClinicDesk-style web booking system into a patient mobile app across our two Abuja branches with appointment reminders and lab result notifications.',
    status: 'responded',
    internalNotes: 'Initial discovery call held. Proposal sent. Follow-up meeting scheduled.'
  }
];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function readStoredAuth(): StoredAdminHash | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) return null;
    const raw = fs.readFileSync(AUTH_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminHash;
    if (parsed && typeof parsed.salt === 'string' && typeof parsed.hash === 'string') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function readInquiries(): StoredInquiry[] {
  ensureDataDir();
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) {
      fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(DEFAULT_INQUIRIES, null, 2), 'utf8');
      return DEFAULT_INQUIRIES;
    }
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_INQUIRIES;
  } catch {
    return DEFAULT_INQUIRIES;
  }
}

function writeInquiries(items: StoredInquiry[]) {
  ensureDataDir();
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(items, null, 2), 'utf8');
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash('sha256').update(value, 'utf8').digest();
}

function verifyPasswordAgainstEnv(candidate: string, envPasscode: string): boolean {
  const candidateHash = sha256Buffer(candidate);
  const envHash = sha256Buffer(envPasscode);
  return crypto.timingSafeEqual(candidateHash, envHash);
}

function verifyPasswordAgainstScrypt(candidate: string, stored: StoredAdminHash): boolean {
  const derived = crypto.scryptSync(candidate, stored.salt, 64);
  const storedBuf = Buffer.from(stored.hash, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

function issueAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: 'codex-admin',
      exp: Date.now() + TOKEN_TTL_MS,
      nonce: crypto.randomBytes(12).toString('hex')
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string;
      exp?: number;
    };
    return decoded.sub === 'codex-admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifyAdminToken(token)) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  // Admin auth status
  app.get('/api/admin/auth/status', (_req: Request, res: Response) => {
    const envPasscode = getEnvPasscode();
    const stored = readStoredAuth();
    res.json({
      passwordConfigured: Boolean(envPasscode || stored),
      viaEnv: Boolean(envPasscode)
    });
  });

  // One-time first-run password setup (locks automatically once claimed or when ADMIN_PASSCODE env is set)
  app.post('/api/admin/auth/claim', (req: Request, res: Response) => {
    const envPasscode = getEnvPasscode();
    if (envPasscode || readStoredAuth()) {
      res.status(409).json({ error: 'Admin password is already configured.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    ensureDataDir();
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    const record: StoredAdminHash = {
      salt,
      hash,
      createdAt: new Date().toISOString()
    };

    try {
      fs.writeFileSync(AUTH_FILE, JSON.stringify(record, null, 2), {
        encoding: 'utf8',
        flag: 'wx'
      });
    } catch {
      res.status(409).json({ error: 'Admin password was already claimed.' });
      return;
    }

    const token = issueAdminToken();
    res.status(201).json({ token });
  });

  // Password login
  app.post('/api/admin/auth/login', (req: Request, res: Response) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password || password.length > 128) {
      res.status(400).json({ error: 'Please enter your admin password.' });
      return;
    }

    const envPasscode = getEnvPasscode();
    if (envPasscode) {
      if (!verifyPasswordAgainstEnv(password, envPasscode)) {
        res.status(401).json({ error: 'Incorrect admin password.' });
        return;
      }
      res.json({ token: issueAdminToken() });
      return;
    }

    const stored = readStoredAuth();
    if (!stored) {
      res.status(409).json({ error: 'No admin password has been configured yet.' });
      return;
    }

    if (!verifyPasswordAgainstScrypt(password, stored)) {
      res.status(401).json({ error: 'Incorrect admin password.' });
      return;
    }

    res.json({ token: issueAdminToken() });
  });

  // Verify active Bearer session
  app.get('/api/admin/auth/verify', requireAdminToken, (_req: Request, res: Response) => {
    res.json({ valid: true });
  });

  // Public contact form submission
  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = req.body || {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const serviceType = typeof body.serviceType === 'string' ? body.serviceType.trim() : '';
    const budget = typeof body.budget === 'string' ? body.budget.trim() : '';
    const timeline = typeof body.timeline === 'string' ? body.timeline.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (
      name.length < 1 ||
      name.length > 120 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 160 ||
      serviceType.length < 2 ||
      budget.length < 2 ||
      timeline.length < 2 ||
      message.length < 15 ||
      message.length > 4000
    ) {
      res.status(400).json({ error: 'Invalid inquiry details provided.' });
      return;
    }

    const referenceId =
      typeof body.id === 'string' && /^CX-2026-\d{4}$/.test(body.id)
        ? body.id
        : `CX-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newInquiry: StoredInquiry = {
      id: referenceId,
      createdAt: new Date().toISOString(),
      name,
      email,
      company: company.slice(0, 160),
      serviceType: serviceType.slice(0, 120),
      budget: budget.slice(0, 120),
      timeline: timeline.slice(0, 120),
      message,
      status: 'new',
      internalNotes: ''
    };

    const existing = readInquiries();
    const updated = [newInquiry, ...existing.filter((item) => item.id !== newInquiry.id)];
    writeInquiries(updated);
    res.status(201).json({ inquiry: newInquiry });
  });

  // Protected admin inquiry routes
  app.get('/api/inquiries', requireAdminToken, (_req: Request, res: Response) => {
    res.json({ inquiries: readInquiries() });
  });

  app.patch('/api/inquiries/:id', requireAdminToken, (req: Request, res: Response) => {
    const id = req.params.id;
    const status = req.body?.status;
    const internalNotes = req.body?.internalNotes;
    const validStatuses = ['new', 'in_review', 'responded', 'archived'];

    const existing = readInquiries();
    const target = existing.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }

    const updatedItem: StoredInquiry = {
      ...target,
      status: typeof status === 'string' && validStatuses.includes(status) ? (status as StoredInquiry['status']) : target.status,
      internalNotes:
        typeof internalNotes === 'string' ? internalNotes.slice(0, 4000) : target.internalNotes
    };

    const next = existing.map((item) => (item.id === id ? updatedItem : item));
    writeInquiries(next);
    res.json({ inquiry: updatedItem });
  });

  app.delete('/api/inquiries/:id', requireAdminToken, (req: Request, res: Response) => {
    const id = req.params.id;
    const existing = readInquiries();
    const next = existing.filter((item) => item.id !== id);
    writeInquiries(next);
    res.json({ deleted: true });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Codex Technologies server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
