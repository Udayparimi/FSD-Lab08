// =============================
// Stats helpers for Reports / Analytics pages.
// Ported from the original js/helper.js — same logic, but these are now
// pure functions over a `payments` array instead of DOM-mutating code.
// =============================

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function calculateTotalRevenue(payments) {
  return payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + Math.round(Number(p.amount || 0) * 100), 0) / 100;
}

export function calculatePaidCount(payments) {
  return payments.filter((p) => p.status === "Paid").length;
}

export function calculatePendingCount(payments) {
  return payments.filter((p) => p.status === "Pending").length;
}

export function calculateUniqueCustomers(payments) {
  return new Set(payments.map((p) => p.customer)).size;
}

// Keyed by "YYYY-MM" so the same month in different years isn't merged.
export function getMonthlyRevenue(payments) {
  const monthlyData = {};

  payments.forEach((payment) => {
    try {
      if (!payment.paymentDate) return;

      const date = new Date(payment.paymentDate);
      if (isNaN(date.getTime())) return;

      const monthIndex = date.getUTCMonth();
      const year = date.getUTCFullYear();
      const key = `${year}-${String(monthIndex + 1).padStart(2, "0")}`;

      if (!monthlyData[key]) {
        monthlyData[key] = {
          label: `${MONTH_NAMES[monthIndex]} ${year}`,
          shortLabel: MONTH_SHORT[monthIndex],
          year,
          monthIndex,
          revenue: 0,
          paid: 0,
          pending: 0,
        };
      }

      if (payment.status === "Paid") monthlyData[key].revenue = (Math.round(monthlyData[key].revenue * 100) + Math.round(Number(payment.amount) * 100)) / 100;
      if (payment.status === "Paid") {
        monthlyData[key].paid++;
      } else {
        monthlyData[key].pending++;
      }
    } catch (error) {
      console.log("Error processing payment date:", error);
    }
  });

  return Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, data]) => data);
}

export function getRecentPayments(payments, limit = 10) {
  // Newest first, retaining API order on ties. Undated rows follow valid dates.
  const timestamp = value => {
    const time = Date.parse(value || "");
    return Number.isFinite(time) ? time : -Infinity;
  };
  return [...payments]
    .sort((a, b) => timestamp(b.paymentDate) - timestamp(a.paymentDate))
    .slice(0, Math.max(0, Math.trunc(limit)));
}

export function formatCurrency(amount) {
  const num = parseFloat(amount || 0);
  if (num >= 100000) {
    return "₹" + (num / 100000).toFixed(1) + "L";
  }
  return "₹" + num.toLocaleString("en-IN");
}

export function formatCurrencyFull(amount) {
  const num = parseFloat(amount || 0);
  return "₹" + num.toLocaleString("en-IN");
}
