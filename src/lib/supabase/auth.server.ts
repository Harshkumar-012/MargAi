
import { createClient } from "./server";

export async function requireVerifiedUser() {
  const supabase = createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    throw new Error("Please log in to continue.");
  }

  if (!user.email_confirmed_at) {
    throw new Error("Please verify your email before continuing.");
  }

  return user;
}
