import List "mo:core/List";
import Time "mo:core/Time";
import SettingsLib "lib/settings";
import OrdersLib "lib/orders";
import SettingsApi "mixins/settings-api";
import OrdersApi "mixins/orders-api";

actor {
  var settingsState : { var current : ?SettingsLib.Settings } = { var current = null };
  let orders = List.empty<OrdersLib.Order>();
  var nextOrderId : { var val : Nat } = { var val = 0 };
  let notifications = List.empty<OrdersLib.AdminNotification>();
  var nextNotifId : { var val : Nat } = { var val = 0 };

  // Seed 5 sample orders
  let _seed = do {
    ignore OrdersLib.addOrder(orders, nextOrderId, "Jordan Lee", "Baggy Cargo Pants", 1);
    ignore OrdersLib.addOrder(orders, nextOrderId, "Marcus Chen", "Oversized Gym T-Shirt", 2);
    ignore OrdersLib.addOrder(orders, nextOrderId, "Aisha Patel", "Streetwear Hoodie", 1);
    ignore OrdersLib.addOrder(orders, nextOrderId, "Tyler Brooks", "Track Joggers", 3);
    ignore OrdersLib.addOrder(orders, nextOrderId, "Sofia Rivera", "Rocher SNB Cap", 1);
  };

  include SettingsApi(settingsState);
  include OrdersApi(orders, nextOrderId, notifications, nextNotifId);
};
