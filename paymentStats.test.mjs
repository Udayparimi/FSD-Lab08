import test from "node:test";
import assert from "node:assert/strict";
import { getRecentPayments, calculateTotalRevenue, getMonthlyRevenue } from "./src/utils/paymentStats.js";

test("pending amounts stay out of revenue and years remain distinct", () => {
  const data = [
    { paymentDate: "2025-01-01", status: "Paid", amount: "100" },
    { paymentDate: "2025-01-02", status: "Pending", amount: "900" },
    { paymentDate: "2026-01-01", status: "Paid", amount: "250" }
  ];
  assert.equal(calculateTotalRevenue(data), 350);
  assert.deepEqual(getMonthlyRevenue(data).map(row => [row.label, row.revenue, row.pending]),
    [["January 2025", 100, 1], ["January 2026", 250, 0]]);
});

test("empty input produces no revenue or buckets", () => {
  assert.equal(calculateTotalRevenue([]), 0);
  assert.deepEqual(getMonthlyRevenue([]), []);
});

test("latest ten are newest first, independent of input order", () => {
  const rows = Array.from({ length: 12 }, (_, index) => ({
    id: 12 - index, paymentDate: "2026-11-" + String(12 - index).padStart(2, "0")
  }));
  for (const input of [rows, [...rows.slice(7), ...rows.slice(0, 7)]]) {
    const snapshot = [...input];
    assert.deepEqual(getRecentPayments(input).map(p => p.id), [12, 11, 10, 9, 8, 7, 6, 5, 4, 3]);
    assert.deepEqual(input, snapshot);
  }
  const tie = { ...rows[0], id: 13 };
  assert.deepEqual(getRecentPayments([rows[0], tie], 2), [rows[0], tie]);
  assert.deepEqual(getRecentPayments(rows, 0), []);
});

test("fractional amounts reconcile to the paise", () => {
  const rows = [0.1, 0.2].map(amount => ({ amount, paymentDate: "2026-06-10", status: "Paid" }));
  assert.equal(calculateTotalRevenue(rows), 0.3);
  assert.equal(getMonthlyRevenue(rows)[0].revenue, 0.3);
});
