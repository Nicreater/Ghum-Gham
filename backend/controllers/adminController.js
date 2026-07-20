import { supabase, mockDatabase, supabaseAvailable } from '../config/supabase.js';

const getAnalytics = async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      const { count: locationCount } = await supabase.from('locations').select('*', { count: 'exact', head: true });
      return res.json({
        activeUsers: userCount || 0,
        totalLocations: locationCount || 0,
        pendingApprovals: 0
      });
    }
    res.json({
      activeUsers: 142,
      totalLocations: mockDatabase.locations.length,
      pendingApprovals: mockDatabase.locations.filter(l => l.status !== 'approved').length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data, error } = await supabase.from('profiles').select('*');
      if (error) throw error;
      return res.json(data);
    }
    res.json([
      { id: '1', email: 'admin@hiddenatlas.com', role: 'admin', created_at: new Date().toISOString() },
      { id: '2', email: 'user@hiddenatlas.com', role: 'user', created_at: new Date().toISOString() }
    ]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getAnalytics, getUsers };
