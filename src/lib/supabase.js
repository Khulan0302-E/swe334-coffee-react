import { createClient } from "@supabase/supabase-js";

// .env (локал) болон Vercel → Settings → Environment Variables-д тохируулна
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Түлхүүр байхгүй бол null → сайт localStorage горимоор ажилласаар байна
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
