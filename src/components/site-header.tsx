
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/margai_logo.png.asset.json";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/resume", label: "Resume Help" },
  { to: "/career", label: "Career Guidance" },
  { to: "/about", label: "About" },
] as const;

export function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 text-xl leading-tight font-extrabold"
      aria-label="MargAi home"
    >
      <img src={logoAsset.url} alt="" aria-hidden="true" className="h-12 w-auto" />
      <span className="text-2xl tracking-tight">
        Marg<span className="text-primary">Ai</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
      return;
    }

    setUser(null);
    setOpen(false);
    await navigate({ to: "/" });
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="wrap relative flex items-center justify-between gap-5 py-3.5">
        <Logo />

        <nav
          className={cn(
            "absolute top-full right-0 left-0 flex-col gap-1.5 border-b border-border bg-card p-3 lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:bg-transparent lg:p-0",
            open ? "flex" : "hidden",
          )}
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: true }}
              className="relative rounded-[10px] px-4 py-2.5 font-medium hover:bg-soft data-[status=active]:font-semibold data-[status=active]:text-primary data-[status=active]:after:absolute data-[status=active]:after:right-3.5 data-[status=active]:after:bottom-0.5 data-[status=active]:after:left-3.5 data-[status=active]:after:h-[3px] data-[status=active]:after:rounded data-[status=active]:after:bg-primary"
            >
              {item.label}
            </Link>
          ))}

          {user ? (
            <Button
              variant="outline"
              size="pill"
              onClick={handleLogout}
              className="lg:hidden"
            >
              Logout
            </Button>
          ) : (
            <Button asChild variant="outline" size="pill" className="lg:hidden">
              <Link to="/login" onClick={() => setOpen(false)}>
                Login
              </Link>
            </Button>
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <Button variant="outline" size="pill" onClick={handleLogout}>
              Logout
            </Button>
          ) : (
            <Button asChild variant="outline" size="pill">
              <Link to="/login">Login</Link>
            </Button>
          )}

          <Button asChild variant="hero" size="pill">
            <Link to="/resume">
              Get Started <ArrowRight />
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className="text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="no-print bg-ink py-8 text-ink-foreground">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <span>© 2026 MargAi</span>
        <nav className="flex flex-wrap gap-5">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-card">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
