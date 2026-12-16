
import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { createClient } from "@/lib/supabase/client";

export const Route = createFileRoute("/auth/callback")({
  component: AuthCallbackPage,
});

function AuthCallbackPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your account...");
  const [error, setError] = useState("");

  const hasRun = useRef(false);
  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    const completeAuthentication = async () => {
      try {
        const supabase = createClient();
        const params = new URLSearchParams(window.location.search);

        const authError =
          params.get("error_description") || params.get("error");

        if (authError) {
          throw new Error(authError);
        }

        const code = params.get("code");

        if (!code) {
          throw new Error("Verification link is invalid or has expired.");
        }

        const { data, error } =
          await supabase.auth.exchangeCodeForSession(code);

        if (error) throw error;

        if (!data.user?.email_confirmed_at) {
          await supabase.auth.signOut();
          throw new Error("Please verify your email before continuing.");
        }

        setMessage("Verification successful! Redirecting...");

        await navigate({ to: "/resume", replace: true });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Authentication failed. Please try again.",
        );
        setMessage("");
      }
    };

    void completeAuthentication();
  }, [navigate]);

  return (
    <main className="wrap flex min-h-[75vh] items-center justify-center py-12">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-lg">
        {error ? (
          <>
            <h1 className="text-2xl font-bold text-destructive">
              Verification Failed
            </h1>
            <p className="mt-4 text-muted-foreground">{error}</p>
            <Link
              to="/login"
              className="mt-6 inline-block font-semibold text-primary hover:underline"
            >
              Go to Login
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-primary">
              MargAi Authentication
            </h1>
            <p className="mt-4 text-muted-foreground">{message}</p>
          </>
        )}
      </div>
    </main>
  );
}
