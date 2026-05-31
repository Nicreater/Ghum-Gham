import express from 'express';
const router = express.Router();
import { supabase, hasSupabaseKeys } from '../config/supabase.js';

// Mock Auth logic to unblock UI development without keys
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (hasSupabaseKeys) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ user: data.user, token: data.session.access_token });
  } else {
    // Mock login
    if (email === 'test@hiddenatlas.com' && password === 'password123') {
      return res.json({
        user: { id: 'mock-user-1', email: 'test@hiddenatlas.com', name: 'Explorer' },
        token: 'mock-jwt-token'
      });
    }
    return res.status(401).json({ error: 'Invalid credentials. Use test@hiddenatlas.com / password123' });
  }
});

router.post('/signup', async (req, res) => {
  const { email, password } = req.body;
  if (hasSupabaseKeys) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return res.status(400).json({ error: error.message });
    return res.json({ user: data.user, token: data.session?.access_token });
  } else {
    return res.json({
      user: { id: 'mock-user-new', email, name: 'New Explorer' },
      token: 'mock-jwt-token'
    });
  }
});

export default router;
