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
} from "../utils/paymentStats.js";

export default function Reports() {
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

  const totalPayments = payments.length;
  const paidPercentage =
    totalPayments > 0 ? Math.round((paidCount / totalPayments) * 100) : 0;
  const pendingPercentage =
    totalPayments > 0 ? Math.round((pendingCount / totalPayments) * 100) : 0;

  const monthlyRows = monthlyData.filter(
    (data) => data.revenue > 0 || data.paid > 0 || data.pending > 0
  );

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
        <h1 className="text-4xl font-bold">Revenue Reports</h1>
        <p className="text-gray-400 mt-2">Hotel revenue and payment overview</p>
      </div>

      {/* SUMMARY */}
      <div className="grid md:grid-cols-4 gap-8 mb-12">
        <div className="dashboard-card bg-[#221D19] rounded-2xl border border-[#403327] p-8">
          <i className="fa-solid fa-money-bill-wave text-4xl text-[#C8A96A]"></i>
          <p className="mt-5 text-gray-400">Revenue</p>
          <h2 className="text-3xl font-bold mt-3">
            {formatCurrency(totalRevenue)}
          </h2>
        </div>

        <div className="dashboard-card bg-[#221D19] rounded-2xl border border-[#403327] p-8">
          <i className="fa-solid fa-users text-4xl text-blue-400"></i>
          <p className="mt-5 text-gray-400">Customers</p>
          <h2 className="text-3xl font-bold mt-3">{uniqueCustomers}</h2>
        </div>

        <div className="dashboard-card bg-[#221D19] rounded-2xl border border-[#403327] p-8">
          <i className="fa-solid fa-circle-check text-4xl text-green-400"></i>
          <p className="mt-5 text-gray-400">Paid</p>
          <h2 className="text-3xl font-bold mt-3">{paidCount}</h2>
        </div>

        <div className="dashboard-card bg-[#221D19] rounded-2xl border border-[#403327] p-8">
          <i className="fa-solid fa-clock text-4xl text-yellow-400"></i>
          <p className="mt-5 text-gray-400">Pending</p>
          <h2 className="text-3xl font-bold mt-3">{pendingCount}</h2>
        </div>
      </div>

      {/* REPORT TABLE */}
      <div className="overflow-x-auto rounded-2xl border border-[#403327]">
        <table className="w-full">
          <thead className="bg-[#221D19]">
            <tr>
              <th className="p-5 text-left">Month</th>
              <th className="p-5 text-left">Revenue</th>
              <th className="p-5 text-left">Paid</th>
              <th className="p-5 text-left">Pending</th>
            </tr>
          </thead>

          <tbody>
            {monthlyRows.map((data) => (
              <tr key={data.label} className="border-t border-[#403327]">
                <td className="p-5">{data.label}</td>
                <td className="p-5">{formatCurrencyFull(data.revenue)}</td>
                <td className="p-5">{data.paid}</td>
                <td className="p-5">{data.pending}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAYMENT STATUS */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-8">Payment Status</h2>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <span>Paid</span>
              <span>{paidPercentage}%</span>
            </div>
            <div className="w-full bg-[#2D2622] rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${paidPercentage}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Pending</span>
              <span>{pendingPercentage}%</span>
            </div>
            <div className="w-full bg-[#2D2622] rounded-full h-4">
              <div
                className="bg-yellow-500 h-4 rounded-full"
                style={{ width: `${pendingPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
