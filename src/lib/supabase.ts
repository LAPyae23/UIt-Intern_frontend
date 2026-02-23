import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/** Post from Supabase `posts` table (approved only for browse). */
export interface SupabasePost {
  post_id: number;
  title: string;
  description: string | null;
  required_majors: string[] | null;
  required_skills: string[] | null;
  duration: string | null;
  location: string | null;
  positions: number | null;
  deadline: string | null;
  company_id: string;
  status: string;
  created_at: string;
}

/** Row from `post_applications` (student application to a post). */
export interface PostApplicationRow {
  id?: number;
  post_id: number;
  student_id: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at?: string;
}

/** Company profile for display (company_profiles or companies). */
export interface CompanyProfileRow {
  id: string;
  company_name?: string;
  name?: string;
}
