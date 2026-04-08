import type {
  Order,
  OrderId,
  OrderSummary,
  Settings,
  SocialLinks,
  Timestamp,
} from "../backend";
import { OrderStatus } from "../backend";

export type { Settings, Order, OrderId, OrderSummary, SocialLinks, Timestamp };
export { OrderStatus };

export interface AdminNotification {
  id: string;
  orderId: bigint;
  customerName: string;
  product: string;
  cancelledAt: number;
  read: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}
