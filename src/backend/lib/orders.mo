import OrdersTypes "../types/orders";
import CommonTypes "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type Order = OrdersTypes.Order;
  public type OrderStatus = OrdersTypes.OrderStatus;
  public type OrderSummary = OrdersTypes.OrderSummary;
  public type AdminNotification = OrdersTypes.AdminNotification;
  public type OrderId = CommonTypes.OrderId;

  public func listOrders(orders : List.List<Order>) : [Order] {
    orders.toArray();
  };

  public func getOrder(orders : List.List<Order>, id : OrderId) : ?Order {
    orders.find(func(o) { o.id == id });
  };

  public func addOrder(
    orders : List.List<Order>,
    nextId : { var val : Nat },
    customerName : Text,
    product : Text,
    quantity : Nat,
  ) : Order {
    let id = nextId.val;
    nextId.val += 1;
    let order : Order = {
      id;
      customerName;
      product;
      quantity;
      status = #active;
      createdAt = Time.now();
    };
    orders.add(order);
    order;
  };

  public func cancelOrder(
    orders : List.List<Order>,
    notifications : List.List<AdminNotification>,
    nextNotifId : { var val : Nat },
    id : OrderId,
  ) : ?Order {
    var cancelled : ?Order = null;
    orders.mapInPlace(func(o) {
      if (o.id == id and o.status == #active) {
        let updated : Order = { o with status = #cancelled };
        cancelled := ?updated;
        updated;
      } else {
        o;
      };
    });
    switch (cancelled) {
      case (?order) {
        let notifId = nextNotifId.val;
        nextNotifId.val += 1;
        let notif : AdminNotification = {
          id = notifId;
          orderId = order.id;
          customerName = order.customerName;
          message = "Order #" # order.id.toText() # " by " # order.customerName # " was cancelled.";
          timestamp = Time.now();
          isRead = false;
        };
        notifications.add(notif);
      };
      case null {};
    };
    cancelled;
  };

  public func getDashboardSummary(orders : List.List<Order>) : OrderSummary {
    var active : Nat = 0;
    var cancelled : Nat = 0;
    orders.forEach(func(o) {
      switch (o.status) {
        case (#active) { active += 1 };
        case (#cancelled) { cancelled += 1 };
      };
    });
    { activeCount = active; cancelledCount = cancelled };
  };

  public func getAdminNotifications(notifications : List.List<AdminNotification>) : [AdminNotification] {
    notifications.toArray();
  };

  public func markNotificationsRead(notifications : List.List<AdminNotification>) {
    notifications.mapInPlace(func(n) { { n with isRead = true } });
  };
};
