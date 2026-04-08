import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { LogIn, Shield } from "lucide-react";
import type { ReactNode } from "react";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const { loginStatus, login, isInitializing, isLoggingIn } =
    useInternetIdentity();

  if (isInitializing || isLoggingIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm font-body">
            {isInitializing ? "Loading…" : "Authenticating…"}
          </p>
        </div>
      </div>
    );
  }

  if (loginStatus !== "success") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
              <Shield className="w-8 h-8 text-accent" />
            </div>
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground mb-2 tracking-tight uppercase">
            Admin Access
          </h1>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            This area is restricted to Rocher SNB administrators. Sign in with
            Internet Identity to continue.
          </p>
          <Button
            onClick={login}
            className="w-full gap-2 font-display uppercase tracking-widest"
            data-ocid="auth-guard-login-btn"
          >
            <LogIn className="w-4 h-4" />
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
