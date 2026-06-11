// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vhhbkgticrchnwzrqpxn.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZoaGJrZ3RpY3JjaG53enJxcHhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNTY4ODIsImV4cCI6MjA5NjczMjg4Mn0.OTnlENDTXIuwCHNqptdAdzr_h8HL2JhVgMtCocmRP_g';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
