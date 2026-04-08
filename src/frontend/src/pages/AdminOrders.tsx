import { AuthGuard } from "@/components/AuthGuard";
import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { AlertCircle, Package } from "lucide-react";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { Order } from "../backend";
import { OrderStatus } from "../backend";

function formatDate(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function OrdersTable({
  orders,
  onCancel,
  cancellingId,
}: {
  orders: Order[];
  onCancel: (id: bigint) => void;
  cancellingId: bigint | null;
}) {
  if (orders.length === 0) {
    return (
      <div
        className="bg-card border border-border rounded-sm p-16 text-center"
        data-ocid="orders-empty"
      >
        <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <p className="font-display font-bold uppercase tracking-wide text-muted-foreground">
          No orders yet
        </p>
      </div>
    );
  }

  return (
    <div
      className="overflow-x-auto rounded-sm border border-border"
      data-ocid="orders-table"
    >
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-card border-b border-border">
            {[
              "Order ID",
              "Customer",
              "Product",
              "Qty",
              "Status",
              "Date",
              "Action",
            ].map((h) => (
              <th
                key={h}
                className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground px-4 py-3 text-left whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const isCancelled = order.status === OrderStatus.cancelled;
            return (
              <tr
                key={order.id.toString()}
                data-ocid="order-row"
                className={`border-b border-border last:border-0 transition-colors duration-150 ${isCancelled ? "opacity-50" : "hover:bg-muted/30"}`}
              >
                <td className="px-4 py-3 font-display text-xs font-bold text-muted-foreground whitespace-nowrap">
                  #{order.id.toString()}
                </td>
                <td
                  className={`px-4 py-3 font-body text-sm text-foreground ${isCancelled ? "line-through" : ""}`}
                >
                  {order.customerName}
                </td>
                <td
                  className={`px-4 py-3 font-body text-sm text-foreground max-w-[200px] truncate ${isCancelled ? "line-through" : ""}`}
                >
                  {order.product}
                </td>
                <td className="px-4 py-3 font-body text-sm text-foreground text-right">
                  {order.quantity.toString()}
                </td>
                <td className="px-4 py-3">
                  <Badge
                    className={`font-display text-[10px] font-bold uppercase tracking-widest border-0 ${
                      isCancelled
                        ? "bg-destructive/20 text-destructive"
                        : "bg-accent/20 text-accent"
                    }`}
                  >
                    {isCancelled ? "Cancelled" : "Active"}
                  </Badge>
                </td>
                <td className="px-4 py-3 font-body text-xs text-muted-foreground whitespace-nowrap">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-4 py-3">
                  {!isCancelled && (
                    <Button
                      size="sm"
                      variant="destructive"
                      data-ocid="cancel-order-btn"
                      disabled={cancellingId === order.id}
                      onClick={() => onCancel(order.id)}
                      className="font-display text-[11px] font-bold uppercase tracking-wider h-7 px-3"
                    >
                      {cancellingId === order.id ? "..." : "Cancel"}
                    </Button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function AdminOrdersContent() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const ordersQuery = useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });

  const cancelMutation = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.cancelOrder(id);
      return { id, result };
    },
    onSuccess: ({ id }) => {
      toast.success(`Order #${id.toString()} cancelled`);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardSummary"] });
      queryClient.invalidateQueries({ queryKey: ["adminNotifications"] });
    },
    onError: () => {
      toast.error("Failed to cancel order. Please try again.");
    },
  });

  const cancellingId = cancelMutation.isPending
    ? (cancelMutation.variables ?? null)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2">
            Admin Panel
          </p>
          <h1 className="font-display text-4xl font-black uppercase tracking-tight text-foreground">
            ORDERS
          </h1>
        </div>
        <Link
          to="/admin"
          className="font-display text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors duration-200"
        >
          ← Dashboard
        </Link>
      </div>

      {ordersQuery.isError && (
        <div className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-sm px-4 py-3 mb-6">
          <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
          <p className="font-body text-sm text-destructive">
            Failed to load orders.
          </p>
        </div>
      )}

      {ordersQuery.isLoading ? (
        <div className="space-y-3" data-ocid="orders-skeleton">
          {Array.from({ length: 5 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <Skeleton key={i} className="h-14 w-full rounded-sm" />
          ))}
        </div>
      ) : (
        <OrdersTable
          orders={ordersQuery.data ?? []}
          onCancel={(id) => cancelMutation.mutate(id)}
          cancellingId={cancellingId}
        />
      )}
    </div>
  );
}

export default function AdminOrders() {
  return (
    <AuthGuard>
      <Layout>
        <AdminOrdersContent />
      </Layout>
    </AuthGuard>
  );
}
