import { useEffect, useMemo, useState } from "react";
import { paymentsApi } from "../api.js";
import {
  calculatePaidCount,
  calculatePendingCount,
  calculateTotalRevenue,
  calculateUniqueCustomers,
  formatCurrency,
  formatCurrencyFull,
  getMonthlyRevenue,
  getRecentPayments,
} from "../utils/paymentStats.js";

export default function Analytics() {
  const [payments, setPayments] = useState([]);

  const [state, setState] = useState("loading");
  useEffect(() => {
    let active = true;
    paymentsApi
      .getAll()
      .then(rows => {
        if (!active) return;
        setPayments(rows);
        setState("ready");
      })
      .catch(() => { if (active) setState("error"); });
    return () => { active = false; };
  }, []);

  const totalRevenue = useMemo(() => calculateTotalRevenue(payments), [payments]);
  const paidCount = useMemo(() => calculatePaidCount(payments), [payments]);
  const pendingCount = useMemo(
    () => calculatePendingCount(payments),
    [payments]
  );
  const uniqueCustomers = useMemo(
    () => calculateUniqueCustomers(payments),
    [payments]
  );
  const monthlyData = useMemo(() => getMonthlyRevenue(payments), [payments]);
  const recentPayments = useMemo(
    () => getRecentPayments(payments, 10),
    [payments]
  );

  const maxRevenue = Math.max(...monthlyData.map((d) => d.revenue), 1);

  if (state !== "ready") {
    return (
      <section className="max-w-7xl mx-auto pt-32 pb-20 px-8">
        {state === "loading" ? <p role="status">Loading payments…</p> : (
          <div role="alert">
            <p>Could not load your ledger.</p>
            <button className="underline" onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto pt-32 pb-20 px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
        <p className="text-gray-400 mt-2">
          Performance overview of hotel operations
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-6">
          <i className="fa-solid fa-hotel text-4xl text-[#C8A96A]"></i>
          <p className="mt-5 text-gray-400">Paid Payments</p>
          <h2 className="text-4xl font-bold mt-2">{paidCount}</h2>
        </div>

        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-6">
          <i className="fa-solid fa-calendar-check text-4xl text-blue-400"></i>
          <p className="mt-5 text-gray-400">Pending Payments</p>
          <h2 className="text-4xl font-bold mt-2">{pendingCount}</h2>
        </div>

        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-6">
          <i className="fa-solid fa-indian-rupee-sign text-4xl text-green-400"></i>
          <p className="mt-5 text-gray-400">Revenue</p>
          <h2 className="text-4xl font-bold mt-2">
            {formatCurrency(totalRevenue)}
          </h2>
        </div>

        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-6">
          <i className="fa-solid fa-star text-4xl text-yellow-400"></i>
          <p className="mt-5 text-gray-400">Customers</p>
          <h2 className="text-4xl font-bold mt-2">{uniqueCustomers}</h2>
        </div>
      </div>

      <section aria-label="Monthly collections" className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-8">Collected by month</h2>
        {!monthlyData.length && <p>No dated payments yet.</p>}
        {monthlyData.map(row => (
          <div key={row.label} style={{ marginBottom: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
              <span>{row.label}</span>
              <strong>{formatCurrencyFull(row.revenue)}</strong>
            </div>
            <div aria-hidden="true" style={{ background: "#423b35", borderRadius: 6, marginTop: 6 }}>
              <div style={{ width: (row.revenue / maxRevenue * 100) + "%", background: "#c8a96a", height: 10, borderRadius: 6 }} />
            </div>
            <small>{row.paid} paid · {row.pending} pending</small>
          </div>
        ))}
      </section>

      {/* RECENT ACTIVITY */}
      <div className="mt-12 bg-[#221D19] border border-[#403327] rounded-2xl p-8">
        <h2 className="text-2xl font-semibold mb-8">Recent Activity</h2>

        <div className="space-y-5">
          {recentPayments.length === 0 ? (
            <div>No recent activity</div>
          ) : (
            recentPayments.map((payment) => {
              const statusColor =
                payment.status === "Paid"
                  ? "text-green-400"
                  : "text-yellow-400";

              return (
                <div
                  key={payment._id}
                  className="flex justify-between border-b border-[#403327] pb-4"
                >
                  <span>
                    Room {payment.room} - {payment.customer}
                  </span>
                  <span className={statusColor}>
                    {formatCurrencyFull(payment.amount)}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
