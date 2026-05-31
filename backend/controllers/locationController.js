import { supabase, mockDatabase, hasSupabaseKeys } from '../config/supabase.js';

const getLocations = async (req, res) => {
  try {
    if (hasSupabaseKeys) {
      const { data, error } = await supabase.from('locations').select('*');
      if (error) throw error;
      return res.json(data);
    } else {
      // Return mock data
      return res.json(mockDatabase.locations);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getLocationById = async (req, res) => {
  try {
    const { id } = req.params;
    if (hasSupabaseKeys) {
      const { data, error } = await supabase.from('locations').select('*').eq('id', id).single();
      if (error) throw error;
      return res.json(data);
    } else {
      const loc = mockDatabase.locations.find(l => l.id == id);
      if (loc) return res.json(loc);
      return res.status(404).json({ error: 'Location not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createLocation = async (req, res) => {
  try {
    const newLocation = req.body;

    if (hasSupabaseKeys) {
      const { data, error } = await supabase.from('locations').insert([newLocation]).select();
      if (error) throw error;
      return res.status(201).json(data[0]);
    } else {
      const location = { id: Date.now(), ...newLocation };
      mockDatabase.locations.push(location);
      return res.status(201).json(location);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const approveLocation = async (req, res) => {
  try {
    const { id } = req.params;
    if (hasSupabaseKeys) {
      const { data, error } = await supabase.from('locations').update({ status: 'approved' }).eq('id', id).select();
      if (error) throw error;
      return res.json(data[0]);
    } else {
      const loc = mockDatabase.locations.find(l => l.id == id);
      if (loc) {
        loc.status = 'approved';
        return res.json(loc);
      }
      return res.status(404).json({ error: 'Location not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export {
  getLocations,
  getLocationById,
  createLocation,
  approveLocation
};
