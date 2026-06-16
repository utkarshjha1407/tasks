import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();
router.use(authenticate);

router.get('/me', (req, res) => {
  res.json({ email: req.user.email, sub: req.user.sub });
});

router.get('/dashboard', (req, res) => {
  res.json({ message: `Welcome, ${req.user.email}. This is protected data.` });
});

export default router;
