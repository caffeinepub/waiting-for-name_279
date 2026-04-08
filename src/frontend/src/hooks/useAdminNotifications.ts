import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import { OrderStatus } from "../backend";

const NOTIF_STORAGE_KEY = "rocher_snb_notif_read";
const PREV_ORDERS_KEY = "rocher_snb_prev_orders";

function getReadIds(): Set<string> {
  try {
    const raw = localStorage.getItem(NOTIF_STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function saveReadIds(ids: Set<string>) {
  localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify([...ids]));
}

function getPrevCancelledIds(): Set<string> {
  try {
    const raw = localStorage.getItem(PREV_ORDERS_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function savePrevCancelledIds(ids: Set<string>) {
  localStorage.setItem(PREV_ORDERS_KEY, JSON.stringify([...ids]));
}

export interface Notification {
  id: string;
  orderId: bigint;
  customerName: string;
  product: string;
  cancelledAt: number;
  read: boolean;
}

const notifCache: Notification[] = [];

export function useAdminNotifications() {
  const { actor, isFetching } = useActor(createActor);
  const queryClient = useQueryClient();

  const query = useQuery<Notification[]>({
    queryKey: ["adminNotifications"],
    queryFn: async () => {
      if (!actor) return [];
      const orders = await actor.listOrders();
      const prevIds = getPrevCancelledIds();
      const readIds = getReadIds();
      const newCancelledIds = new Set<string>();

      const notifications: Notification[] = orders
        .filter((o) => o.status === OrderStatus.cancelled)
        .map((o) => {
          const id = `cancel-${o.id.toString()}`;
          newCancelledIds.add(id);
          const isNew = !prevIds.has(id);
          return {
            id,
            orderId: o.id,
            customerName: o.customerName,
            product: o.product,
            cancelledAt: isNew ? Date.now() : 0,
            read: readIds.has(id),
          };
        });

      savePrevCancelledIds(newCancelledIds);
      notifCache.length = 0;
      notifCache.push(...notifications);
      return notifications;
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });

  const markRead = useMutation({
    mutationFn: async () => {
      const readIds = getReadIds();
      for (const n of notifCache) {
        readIds.add(n.id);
      }
      saveReadIds(readIds);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminNotifications"] });
    },
  });

  const unreadCount = (query.data ?? []).filter((n) => !n.read).length;

  return {
    notifications: query.data ?? [],
    unreadCount,
    isLoading: query.isLoading,
    markAllRead: markRead.mutate,
  };
}
