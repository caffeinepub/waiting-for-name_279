import Common "common";

module {
  public type OrderStatus = {
    #active;
    #cancelled;
  };

  public type Order = {
    id : Common.OrderId;
    customerName : Text;
    product : Text;
    quantity : Nat;
    status : OrderStatus;
    createdAt : Common.Timestamp;
  };

  public type OrderSummary = {
    activeCount : Nat;
    cancelledCount : Nat;
  };

  public type AdminNotification = {
    id : Nat;
    orderId : Common.OrderId;
    customerName : Text;
    message : Text;
    timestamp : Common.Timestamp;
    isRead : Bool;
  };
};
