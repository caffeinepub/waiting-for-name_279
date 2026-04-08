import OrdersLib "../lib/orders";
import List "mo:core/List";

mixin (
  orders : List.List<OrdersLib.Order>,
  nextOrderId : { var val : Nat },
  notifications : List.List<OrdersLib.AdminNotification>,
  nextNotifId : { var val : Nat },
) {
  public query func listOrders() : async [OrdersLib.Order] {
    OrdersLib.listOrders(orders);
  };

  public query func getOrder(id : OrdersLib.OrderId) : async ?OrdersLib.Order {
    OrdersLib.getOrder(orders, id);
  };

  public shared func addOrder(customerName : Text, product : Text, quantity : Nat) : async OrdersLib.Order {
    OrdersLib.addOrder(orders, nextOrderId, customerName, product, quantity);
  };

  public shared func cancelOrder(id : OrdersLib.OrderId) : async ?OrdersLib.Order {
    OrdersLib.cancelOrder(orders, notifications, nextNotifId, id);
  };

  public query func getDashboardSummary() : async OrdersLib.OrderSummary {
    OrdersLib.getDashboardSummary(orders);
  };

  public query func getAdminNotifications() : async [OrdersLib.AdminNotification] {
    OrdersLib.getAdminNotifications(notifications);
  };

  public shared func markNotificationsRead() : async () {
    OrdersLib.markNotificationsRead(notifications);
  };
};
