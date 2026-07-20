import { supabase, mockDatabase, supabaseAvailable } from '../config/supabase.js';

const getLocations = async (req, res) => {
  try {
    if (supabaseAvailable) {
      const { data, error } = await supabase.from('locations').select('*');
      if (error) throw error;
      return res.json(data);
    }
    res.json(mockDatabase.locations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getLocationById = async (req, res) => {
  try {
    const { id } = req.params;
    if (supabaseAvailable) {
      const { data, error } = await supabase.from('locations').select('*').eq('id', id).single();
      if (error) throw error;
      return res.json(data);
    }
    const loc = mockDatabase.locations.find(l => l.id == id);
    if (loc) return res.json(loc);
    res.status(404).json({ error: 'Location not found' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createLocation = async (req, res) => {
  try {
    const newLocation = req.body;
    if (supabaseAvailable) {
      const { data, error } = await supabase.from('locations').insert([newLocation]).select();
      if (error) throw error;
      return res.status(201).json(data[0]);
    }
    const location = { id: Date.now(), ...newLocation };
    mockDatabase.locations.push(location);
    res.status(201).json(location);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const approveLocation = async (req, res) => {
  try {
    const { id } = req.params;
    if (supabaseAvailable) {
      const { data, error } = await supabase.from('locations').update({ status: 'approved' }).eq('id', id).select();
      if (error) throw error;
      return res.json(data[0]);
    }
    const loc = mockDatabase.locations.find(l => l.id == id);
    if (loc) {
      loc.status = 'approved';
      return res.json(loc);
    }
    res.status(404).json({ error: 'Location not found' });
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
