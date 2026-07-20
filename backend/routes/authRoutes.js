import express from 'express';
const router = express.Router();
import { supabase, supabaseAvailable } from '../config/supabase.js';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    if (supabaseAvailable) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return res.status(400).json({ error: error.message });
      return res.json({ user: data.user, token: data.session.access_token });
    }

    if (email === 'test@hiddenatlas.com' && password === 'password123') {
      return res.json({
        user: { id: 'mock-user-1', email: 'test@hiddenatlas.com', name: 'Explorer' },
        token: 'mock-jwt-token'
      });
    }
    return res.status(401).json({ error: 'Invalid credentials. Use test@hiddenatlas.com / password123' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    if (supabaseAvailable) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return res.status(400).json({ error: error.message });
      return res.json({ user: data.user, token: data.session?.access_token });
    }

    return res.json({
      user: { id: 'mock-user-' + Date.now(), email, name: 'New Explorer' },
      token: 'mock-jwt-token'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
