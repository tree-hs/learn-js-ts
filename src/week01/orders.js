export const getOrderTotals = (orders) => {
  return orders.map((order) => {
    return { id: order.id, total: order.price * order.quantity };
  });
};
