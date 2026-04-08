import { j as jsxRuntimeExports, u as useQueryClient, L as Link } from "./index-BTc_iT5X.js";
import { A as AuthGuard, S as Skeleton } from "./skeleton-CIfmWEeD.js";
import { L as Layout, u as useActor, a as useQuery, d as useMutation, O as OrderStatus, B as Button, b as createActor } from "./Layout-gOYNAxzv.js";
import { B as Badge } from "./badge-18LSCQH0.js";
import { u as ue } from "./index-BizF_nCT.js";
import { C as CircleAlert } from "./circle-alert-CQGc4vpb.js";
import { P as Package } from "./package-4vYGlTys.js";
function formatDate(ts) {
  const ms = Number(ts) / 1e6;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
function OrdersTable({
  orders,
  onCancel,
  cancellingId
}) {
  if (orders.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-sm p-16 text-center",
        "data-ocid": "orders-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-12 h-12 text-muted-foreground mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold uppercase tracking-wide text-muted-foreground", children: "No orders yet" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "overflow-x-auto rounded-sm border border-border",
      "data-ocid": "orders-table",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "bg-card border-b border-border", children: [
          "Order ID",
          "Customer",
          "Product",
          "Qty",
          "Status",
          "Date",
          "Action"
        ].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground px-4 py-3 text-left whitespace-nowrap",
            children: h
          },
          h
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.map((order) => {
          const isCancelled = order.status === OrderStatus.cancelled;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": "order-row",
              className: `border-b border-border last:border-0 transition-colors duration-150 ${isCancelled ? "opacity-50" : "hover:bg-muted/30"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 font-display text-xs font-bold text-muted-foreground whitespace-nowrap", children: [
                  "#",
                  order.id.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: `px-4 py-3 font-body text-sm text-foreground ${isCancelled ? "line-through" : ""}`,
                    children: order.customerName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: `px-4 py-3 font-body text-sm text-foreground max-w-[200px] truncate ${isCancelled ? "line-through" : ""}`,
                    children: order.product
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-body text-sm text-foreground text-right", children: order.quantity.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: `font-display text-[10px] font-bold uppercase tracking-widest border-0 ${isCancelled ? "bg-destructive/20 text-destructive" : "bg-accent/20 text-accent"}`,
                    children: isCancelled ? "Cancelled" : "Active"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-body text-xs text-muted-foreground whitespace-nowrap", children: formatDate(order.createdAt) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: !isCancelled && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "destructive",
                    "data-ocid": "cancel-order-btn",
                    disabled: cancellingId === order.id,
                    onClick: () => onCancel(order.id),
                    className: "font-display text-[11px] font-bold uppercase tracking-wider h-7 px-3",
                    children: cancellingId === order.id ? "..." : "Cancel"
                  }
                ) })
              ]
            },
            order.id.toString()
          );
        }) })
      ] })
    }
  );
}
function AdminOrdersContent() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const ordersQuery = useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listOrders();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3e4
  });
  const cancelMutation = useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.cancelOrder(id);
      return { id, result };
    },
    onSuccess: ({ id }) => {
      ue.success(`Order #${id.toString()} cancelled`);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["dashboardSummary"] });
      queryClient.invalidateQueries({ queryKey: ["adminNotifications"] });
    },
    onError: () => {
      ue.error("Failed to cancel order. Please try again.");
    }
  });
  const cancellingId = cancelMutation.isPending ? cancelMutation.variables ?? null : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xs font-bold tracking-[0.3em] uppercase text-accent mb-2", children: "Admin Panel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-black uppercase tracking-tight text-foreground", children: "ORDERS" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/admin",
          className: "font-display text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-accent transition-colors duration-200",
          children: "← Dashboard"
        }
      )
    ] }),
    ordersQuery.isError && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-sm px-4 py-3 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-destructive", children: "Failed to load orders." })
    ] }),
    ordersQuery.isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "orders-skeleton", children: Array.from({ length: 5 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-sm" }, i)
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      OrdersTable,
      {
        orders: ordersQuery.data ?? [],
        onCancel: (id) => cancelMutation.mutate(id),
        cancellingId
      }
    )
  ] });
}
function AdminOrders() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthGuard, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminOrdersContent, {}) }) });
}
export {
  AdminOrders as default
};
