import { supabase, mockDatabase, hasSupabaseKeys } from '../config/supabase.js';

const getAnalytics = async (req, res) => {
  try {
    if (hasSupabaseKeys) {
      // Fetch real analytics
      const { count: userCount } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      const { count: locationCount } = await supabase.from('locations').select('*', { count: 'exact', head: true });

      return res.json({
        activeUsers: userCount || 0,
        totalLocations: locationCount || 0,
        pendingApprovals: 0 // Mocked for now until status field is added
      });
    } else {
      return res.json({
        activeUsers: 142,
        totalLocations: mockDatabase.locations.length,
        pendingApprovals: 3
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUsers = async (req, res) => {
  try {
    if (hasSupabaseKeys) {
      const { data, error } = await supabase.from('profiles').select('*');
      if (error) throw error;
      return res.json(data);
    } else {
      return res.json([
        { id: '1', email: 'admin@hiddenatlas.com', role: 'admin', created_at: new Date() },
        { id: '2', email: 'user@hiddenatlas.com', role: 'user', created_at: new Date() }
      ]);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getAnalytics, getUsers };
