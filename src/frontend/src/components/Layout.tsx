import { Button } from "@/components/ui/button";
import { useAdminNotifications } from "@/hooks/useAdminNotifications";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation } from "@tanstack/react-router";
import { Bell, Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const navLinks = [
  { label: "NEW ARRIVALS", href: "/shop?filter=new" },
  { label: "CLOTHING", href: "/shop?filter=clothing" },
  { label: "ACCESSORIES", href: "/shop?filter=accessories" },
  { label: "COLLECTIONS", href: "/shop?filter=collections" },
  { label: "ABOUT", href: "/about" },
];

function AdminBell() {
  const { unreadCount, markAllRead, notifications } = useAdminNotifications();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Admin notifications"
        data-ocid="admin-notif-bell"
        onClick={() => {
          setOpen(!open);
          if (!open && unreadCount > 0) markAllRead();
        }}
        className="relative p-2 rounded-md hover:bg-muted transition-colors duration-200"
      >
        <Bell className="w-5 h-5 text-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-background text-[10px] font-bold rounded-full flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
              Notifications
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div
            className="max-h-72 overflow-y-auto"
            data-ocid="admin-notif-list"
          >
            {notifications.length === 0 ? (
              <p className="text-muted-foreground text-sm px-4 py-6 text-center">
                No notifications
              </p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`px-4 py-3 border-b border-border last:border-0 ${!n.read ? "bg-accent/5" : ""}`}
                >
                  <p className="text-sm font-body text-foreground">
                    <span className="text-accent font-semibold">
                      {n.customerName}
                    </span>{" "}
                    cancelled order for{" "}
                    <span className="font-semibold">{n.product}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Order #{n.orderId.toString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { loginStatus, login, clear } = useInternetIdentity();
  const location = useLocation();

  const isLoggedIn = loginStatus === "success";
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header
        className="bg-card border-b border-border sticky top-0 z-40"
        data-ocid="main-nav"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex-shrink-0" aria-label="Rocher SNB Home">
              <span className="font-display font-black text-xl tracking-tighter text-foreground uppercase select-none">
                ROCHER SNB
              </span>
            </Link>
            <nav
              className="hidden lg:flex items-center gap-6"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-display text-xs font-bold tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200 uppercase"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Search"
                className="hidden sm:flex p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <Search className="w-5 h-5" />
              </button>
              {isAdminRoute && isLoggedIn && <AdminBell />}
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  {isAdminRoute ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clear}
                      className="font-display text-xs uppercase tracking-wider"
                      data-ocid="nav-logout-btn"
                    >
                      Sign Out
                    </Button>
                  ) : (
                    <Link to="/admin">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="font-display text-xs uppercase tracking-wider gap-1"
                        data-ocid="nav-admin-btn"
                      >
                        <User className="w-4 h-4" />
                        Admin
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  aria-label="Account"
                  onClick={login}
                  className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors duration-200"
                  data-ocid="nav-account-btn"
                >
                  <User className="w-5 h-5" />
                </button>
              )}
              <button
                type="button"
                aria-label="Cart"
                className="p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors duration-200 relative"
                data-ocid="nav-cart-btn"
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Toggle mobile menu"
                className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground transition-colors duration-200"
                onClick={() => setMobileOpen(!mobileOpen)}
                data-ocid="nav-mobile-toggle"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
        {mobileOpen && (
          <div
            className="lg:hidden border-t border-border bg-card"
            data-ocid="nav-mobile-menu"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-sm font-bold tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted px-3 py-2 rounded-md transition-colors duration-200 uppercase"
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-border mt-2 pt-2">
                {isLoggedIn ? (
                  <>
                    <Link to="/admin" onClick={() => setMobileOpen(false)}>
                      <button
                        type="button"
                        className="w-full text-left font-display text-sm font-bold tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted px-3 py-2 rounded-md transition-colors duration-200 uppercase"
                      >
                        Admin Panel
                      </button>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setMobileOpen(false);
                      }}
                      className="w-full text-left font-display text-sm font-bold tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted px-3 py-2 rounded-md transition-colors duration-200 uppercase"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      login();
                      setMobileOpen(false);
                    }}
                    className="w-full text-left font-display text-sm font-bold tracking-widest text-muted-foreground hover:text-foreground hover:bg-muted px-3 py-2 rounded-md transition-colors duration-200 uppercase"
                  >
                    Sign In
                  </button>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>
      <main className="flex-1 bg-background">{children}</main>
      <Footer />
    </div>
  );
}
