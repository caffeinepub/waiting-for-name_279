import { AuthGuard } from "@/components/AuthGuard";
import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { createActor } from "../backend";

function AdminDashboardContent() {
  const { actor, isFetching } = useActor(createActor);

  const summaryQuery = useQuery({
    queryKey: ["dashboardSummary"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardSummary();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });

  const summary = summaryQuery.data;
  const totalOrders = summary
    ? summary.activeCount + summary.cancelledCount
    : BigInt(0);

  const statCards = [
    {
      id: "total",
      label: "Total Orders",
      value: summaryQuery.isLoading ? null : totalOrders.toString(),
      icon: ShoppingBag,
      color: "text-foreground",
    },
    {
      id: "active",
      label: "Active Orders",
      value: summaryQuery.isLoading
        ? null
        : (summary?.activeCount.toString() ?? "0"),
      icon: Package,
      color: "text-accent",
    },
    {
      id: "cancelled",
      label: "Cancelled Orders",
      value: summaryQuery.isLoading
        ? null
        : (summary?.cancelledCount.toString() ?? "0"),
      icon: XCircle,
      color: "text-destructive",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
          Admin Panel
        </p>
        <h1 className="font-display text-4xl font-black uppercase tracking-tight text-foreground">
          DASHBOARD
        </h1>
      </div>

      {/* Stat Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10"
        data-ocid="dashboard-stats"
      >
        {statCards.map((s) => (
          <div
            key={s.id}
            className="bg-card border border-border rounded-sm p-6"
            data-ocid={`stat-${s.id}`}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            {s.value === null ? (
              <Skeleton className="h-9 w-16" />
            ) : (
              <p className={`font-display font-black text-4xl ${s.color}`}>
                {s.value}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Quick Nav */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/admin/orders"
          data-ocid="admin-nav-orders"
          className="bg-card border border-border rounded-sm p-6 hover:border-accent transition-smooth group block"
        >
          <Package className="w-8 h-8 text-accent mb-3" />
          <h2 className="font-display font-bold text-foreground uppercase tracking-wide group-hover:text-accent transition-colors duration-200">
            Orders
          </h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            View and manage all customer orders
          </p>
        </Link>
        <Link
          to="/admin/settings"
          data-ocid="admin-nav-settings"
          className="bg-card border border-border rounded-sm p-6 hover:border-accent transition-smooth group block"
        >
          <Settings className="w-8 h-8 text-accent mb-3" />
          <h2 className="font-display font-bold text-foreground uppercase tracking-wide group-hover:text-accent transition-colors duration-200">
            Settings
          </h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            Store name, tagline, social links
          </p>
        </Link>
        <Link
          to="/admin"
          data-ocid="admin-nav-dashboard"
          className="bg-card border border-border rounded-sm p-6 hover:border-accent transition-smooth group block"
        >
          <LayoutDashboard className="w-8 h-8 text-accent mb-3" />
          <h2 className="font-display font-bold text-foreground uppercase tracking-wide group-hover:text-accent transition-colors duration-200">
            Dashboard
          </h2>
          <p className="text-muted-foreground text-sm mt-1 font-body">
            Overview and key metrics
          </p>
        </Link>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <AuthGuard>
      <Layout>
        <AdminDashboardContent />
      </Layout>
    </AuthGuard>
  );
}
