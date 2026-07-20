const mockDatabase = {
  locations: []
};

const supabase = null;
const hasSupabaseKeys = false;
let supabaseAvailable = false;

async function initSupabase() {
  console.log('📦 Running in mock mode');
}

export { supabase, mockDatabase, hasSupabaseKeys, supabaseAvailable, initSupabase };
