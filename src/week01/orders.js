export const getOrderTotals = (orders) => {
  return orders.map((order) => {
    return { id: order.id, total: order.price * order.quantity };
  });
};

export const filterByStatus = (orders, status) => {
  return orders.filter((order) => order.status === status);
};
