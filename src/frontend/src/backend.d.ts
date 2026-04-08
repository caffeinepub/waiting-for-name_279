import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Settings {
    tagline: string;
    socialLinks: SocialLinks;
    featuredCollection: string;
    storeName: string;
    contactEmail: string;
}
export type Timestamp = bigint;
export interface OrderSummary {
    cancelledCount: bigint;
    activeCount: bigint;
}
export interface AdminNotification {
    id: bigint;
    customerName: string;
    isRead: boolean;
    orderId: OrderId;
    message: string;
    timestamp: Timestamp;
}
export interface SocialLinks {
    tiktok: string;
    twitter: string;
    instagram: string;
}
export interface Order {
    id: OrderId;
    customerName: string;
    status: OrderStatus;
    createdAt: Timestamp;
    quantity: bigint;
    product: string;
}
export type OrderId = bigint;
export enum OrderStatus {
    active = "active",
    cancelled = "cancelled"
}
export interface backendInterface {
    addOrder(customerName: string, product: string, quantity: bigint): Promise<Order>;
    cancelOrder(id: OrderId): Promise<Order | null>;
    getAdminNotifications(): Promise<Array<AdminNotification>>;
    getDashboardSummary(): Promise<OrderSummary>;
    getOrder(id: OrderId): Promise<Order | null>;
    getSettings(): Promise<Settings | null>;
    listOrders(): Promise<Array<Order>>;
    markNotificationsRead(): Promise<void>;
    saveSettings(input: Settings): Promise<void>;
}
