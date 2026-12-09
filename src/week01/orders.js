export const getOrderTotals = (orders) => {
  return orders.map((order) => {
    return { id: order.id, total: order.price * order.quantity };
  });
};

export const filterByStatus = (orders, status) => {
  return orders.filter((order) => order.status === status);
};

export const getTotalAmount = (orders) => {
  return orders.reduce((acc, order) => {
    return acc + order.price * order.quantity;
  }, 0);
};

export const countByStatus = (orders) => {
  return orders.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});
};
export const groupByCategory = (orders) => {
  return orders.reduce((acc, order) => {
    acc[order.category] = acc[order.category] || [];
    acc[order.category].push(order);
    return acc;
  }, {});
};
