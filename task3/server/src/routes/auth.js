import { Router } from 'express';
import bcrypt from 'bcrypt';
import { users } from '../db.js';
import { signToken } from '../jwt.js';

const router = Router();
const SALT_ROUNDS = 12;

router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already in use' });

  const hash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = { id: crypto.randomUUID(), email, hash };
  users.push(user);

  const token = signToken({ sub: user.id, email: user.email });
  setTokenCookie(res, token);
  res.status(201).json({ email: user.email });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.hash);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const token = signToken({ sub: user.id, email: user.email });
  setTokenCookie(res, token);
  res.json({ email: user.email });
});

router.post('/logout', (_req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out' });
});

function setTokenCookie(res, token) {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000,
  });
}

export default router;
