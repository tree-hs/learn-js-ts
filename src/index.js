// npm run dev 로 실행되는 파일. 과제 함수를 불러와 console.log로 확인하는 용도로 쓴다.
console.log("learn-js-ts 실행 확인");
import { orders } from "./week01/orders.data.js";
import {
  getOrderTotals,
  filterByStatus,
  getTotalAmount,
  countByStatus,
  groupByCategory,
  getTotalByCustomer,
  sortByAmountDesc,
  sortByDateAsc,
  getTopCustomers,
  filterByMinAmount,
  createMinAmountFilter,
} from "./week01/orders.js";

/*
console.log(getOrderTotals(orders));
console.log(filterByStatus(orders, "paid").length);
console.log(getTotalAmount(orders));
console.log(countByStatus(orders));
const groups = groupByCategory(orders);
console.log(groups.code.map((order) => order.id));
console.log(groups.food.map((order) => order.id));
console.log(getTotalByCustomer(orders));
console.log(sortByAmountDesc(orders));
console.log(sortByAmountDesc(orders).map((order) => order.id));
console.log(
  sortByDateAsc(orders).map((order) => order.id + " = " + order.orderedAt),
);
*/
//console.log(getTopCustomers(orders, 3));
//console.log(filterByMinAmount(orders, 100000).map((order) => order.id));
const over100k = createMinAmountFilter(100000);
console.log(over100k(orders).map((order) => order.id));
