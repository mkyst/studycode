import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function hasSupabaseEnv() {
  return Boolean(supabaseUrl && anonKey);
}

export function createAnonClient() {
  if (!supabaseUrl || !anonKey) {
    throw new Error("Supabase env not configured");
  }
  return createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false }
  });
}

export function createServiceClient() {
  if (!supabaseUrl || !serviceKey) {
    throw new Error("Supabase service env not configured");
  }
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false }
  });
}
