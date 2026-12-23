import test from "node:test";
import assert from "node:assert/strict";
import { calculateTotalRevenue, getMonthlyRevenue } from "./src/utils/paymentStats.js";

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
