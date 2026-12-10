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
    acc[order.category] = acc[order.category] || []; // text
    acc[order.category].push(order);
    return acc;
  }, {});
};
export const getTotalByCustomer = (orders) => {
  return orders.reduce((acc, order) => {
    acc[order.customer] = acc[order.customer] || 0; // int
    acc[order.customer] += order.price * order.quantity;
    return acc;
  }, {});
};

//금액 내림차순
export const sortByAmountDesc = (orders) => {
  return [...orders].sort(
    (a, b) => b.price * b.quantity - a.price * a.quantity,
  );
};

//오래된 순
export const sortByDateAsc = (orders) => {
  return [...orders].sort(
    (a, b) => new Date(a.orderedAt) - new Date(b.orderedAt),
  );
};

//우수 고객 Top 3
export const getTopCustomers = (orders, n) => {
  const totals = getTotalByCustomer(orders);
  return Object.entries(totals)
    .map((entry) => {
      return { customer: entry[0], total: entry[1] };
    })
    .sort((a, b) => b.total - a.total)
    .slice(0, n);
};

//금액 이상인 주문만 돌려준다
export const filterByMinAmount = (orders, minAmount) => {
  return orders.filter((order) => order.price * order.quantity >= minAmount);
};

export const createMinAmountFilter = (minAmount) => {
  return (orders) => {
    return orders.filter((order) => order.price * order.quantity >= minAmount);
  };
};
