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

  useEffect(() => {
    paymentsApi
      .getAll()
      .then(setPayments)
      .catch((err) => console.log("Error updating analytics page:", err));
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

      {/* ANALYTICS GRID */}
      <div className="grid lg:grid-cols-2 gap-10">
        {/* REVENUE GRAPH */}
        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-8">Monthly Revenue</h2>

          <div className="flex items-end justify-between h-64">
            {monthlyData.map((data) => {
              const percentage = (data.revenue / maxRevenue) * 100;
              const heightPx = Math.max((percentage / 100) * 256, 20);

              return (
                <div
                  key={data.label}
                  className="flex flex-col items-center gap-3"
                >
                  <div
                    className="bg-[#C8A96A] w-10 rounded"
                    style={{ height: `${heightPx}px` }}
                  ></div>
                  <span>{data.shortLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* OCCUPANCY */}
        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-8">Room Occupancy</h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span>Occupied</span>
                <span>0%</span>
              </div>
              <div className="w-full bg-[#2D2622] rounded-full h-4">
                <div
                  className="bg-green-500 h-5 rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span>Available</span>
                <span>0%</span>
              </div>
              <div className="w-full bg-[#2D2622] rounded-full h-4">
                <div
                  className="bg-blue-500 h-5 rounded-full"
                  style={{ width: "0%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
