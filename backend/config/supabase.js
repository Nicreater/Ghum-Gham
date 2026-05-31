import { createClient } from "@supabase/supabase-js";
import dotenv from 'dotenv';
dotenv.config();

const hasSupabaseKeys = !!(process.env.SUPABASE_URL && process.env.SUPABASE_KEY);

console.log('SUPABASE_URL:', process.env.SUPABASE_URL);
console.log('SUPABASE_KEY:', process.env.SUPABASE_KEY ? 'loaded ✓' : 'missing ✗');
console.log('hasSupabaseKeys:', hasSupabaseKeys);

const supabase = createClient(
  process.env.SUPABASE_URL || 'http://placeholder',
  process.env.SUPABASE_KEY || 'placeholder'
);

if (hasSupabaseKeys) {
  console.log('Supabase client created successfully ✓');
} else {
  console.log('Supabase keys missing — running in mock mode ✗');
}

const mockDatabase = {
  locations: []
};

export { supabase, mockDatabase, hasSupabaseKeys };