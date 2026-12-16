
import { createServerFn } from "@tanstack/react-start";
import { requireVerifiedUser } from "./supabase/auth.server";

export const checkVerifiedUser = createServerFn({
  method: "GET",
}).handler(async () => {
  const user = await requireVerifiedUser();

  return {
    id: user.id,
    email: user.email,
  };
});
