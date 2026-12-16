
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabasePublishableKey = import.meta.env
    .VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error("Supabase environment variables are missing");
  }

  return createBrowserClient(
    supabaseUrl,
    supabasePublishableKey,
    {
      auth: {
        detectSessionInUrl: false,
      },
    }
  );
}
