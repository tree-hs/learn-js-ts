import { describe, expect, it } from "vitest";
import {
  getOrderTotals,
  filterByStatus,
  getTotalAmount,
  countByStatus,
  groupByCategory,
  getTotalByCustomer,
} from "./orders.js";

// expect(실제값) 뒤에 붙이는 비교 방법
// .toBe(2)          숫자나 글자가 정확히 같다
// .toEqual([...])   배열이나 객체의 내용물이 같다
// .toHaveLength(3)  배열의 길이가 3이다
//
// if (result !== 기대값) 으로 직접 비교하지 않고 expect를 쓰는 이유
// 1. 배열과 객체는 == 로 비교가 안 된다. [1, 2] == [1, 2] 는 false다.
//    내용이 같아도 따로 만든 배열은 서로 다른 물건으로 취급되기 때문이다.
//    toEqual은 안의 내용물을 하나씩 비교해 준다.
// 2. 실패하면 "기대한 값"과 "실제 값"을 나란히 보여 줘서 원인을 찾기 쉽다.
// 3. 값이 다르면 오류를 던져서 vitest가 그 테스트를 실패로 집계한다.
//    삼항 연산자(a ? 1 : 2)는 값을 고를 뿐 테스트를 실패시키지 못한다.
//
// 테스트 한 개는 준비(입력 만들기) → 실행(함수 호출) → 확인(expect) 순서로 쓴다.

describe("getOrderTotals", () => {
  it("주문마다 id와 합계를 돌려준다", () => {
    const orders = [
      { id: 1, price: 1000, quantity: 2 },
      { id: 2, price: 2000, quantity: 3 },
    ];
    const result = getOrderTotals(orders);
    expect(result).toEqual([
      { id: 1, total: 2000 },
      { id: 2, total: 6000 },
    ]);
  });
});

describe("filterByStatus", () => {
  it("고른 상태의 주문만 돌려준다", () => {
    const orders = [
      { id: 1, status: "paid" },
      { id: 2, status: "paid" },
      { id: 3, status: "cancelled" },
    ];
    const result = filterByStatus(orders, "paid");
    expect(result).toEqual([
      { id: 1, status: "paid" },
      { id: 2, status: "paid" },
    ]);
  });
});

describe("getTotalAmount", () => {
  it("모든 주문의 합계", () => {
    const orders = [
      { id: 1, price: 11111, quantity: 3 },
      { id: 2, price: 100000, quantity: 1 },
      { id: 3, price: 900, quantity: 200 },
    ];
    const result = getTotalAmount(orders);
    expect(result).toBe(313333);
  });
});

describe("countByStatus", () => {
  it("상태별 주문 개수", () => {
    const orders = [
      { id: 1, status: "paid" },
      { id: 2, status: "paid" },
      { id: 3, status: "cancelled" },
      { id: 4, status: "pending" },
      { id: 5, status: "paid" },
    ];
    const result = countByStatus(orders);
    expect(result).toEqual({
      paid: 3,
      cancelled: 1,
      pending: 1,
    });
  });
});

describe("groupByCategory", () => {
  it("주문을 카테고리별로 묶어서 돌려준다", () => {
    const orders = [
      { id: 1, category: "code" },
      { id: 2, category: "food" },
      { id: 3, category: "building" },
      { id: 4, category: "clean" },
      { id: 5, category: "food" },
    ];
    const result = groupByCategory(orders);
    expect(result).toEqual({
      code: [{ id: 1, category: "code" }],
      food: [
        { id: 2, category: "food" },
        { id: 5, category: "food" },
      ],
      building: [{ id: 3, category: "building" }],
      clean: [{ id: 4, category: "clean" }],
    });
  });
});

describe("getTotalByCustomer", () => {
  it("고른 고객의 주문 합계", () => {
    const orders = [
      { id: 1, customer: "kim", price: 1000, quantity: 2 },
      { id: 2, customer: "lee", price: 2000, quantity: 3 },
      { id: 3, customer: "kim", price: 500, quantity: 4 },
    ];
    const result = getTotalByCustomer(orders);
    expect(result).toEqual({
      kim: 4000,
      lee: 6000,
    });
  });
});
