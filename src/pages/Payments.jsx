import { useEffect, useMemo, useState } from "react";
import { paymentsApi } from "../api.js";

const emptyForm = {
  customer: "",
  room: "",
  amount: "",
  paymentDate: new Date().toISOString().split("T")[0],
  status: "Paid",
};

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchPayments();
  }, []);

  async function fetchPayments() {
    try {
      const data = await paymentsApi.getAll();
      setPayments(data);
    } catch (err) {
      console.error(err);
      alert("Unable to connect to API");
    }
  }

  const totalRevenue = useMemo(
    () => payments.filter(p => p.status === "Paid").reduce((sum, p) => sum + Number(p.amount || 0), 0),
    [payments]
  );
  const paidCount = useMemo(
    () => payments.filter((p) => p.status === "Paid").length,
    [payments]
  );
  const pendingCount = useMemo(
    () => payments.filter((p) => p.status === "Pending").length,
    [payments]
  );

  const visiblePayments = useMemo(() => {
    let list = payments;

    if (statusFilter !== "All") {
      list = list.filter((p) => p.status === statusFilter);
    }

    const term = search.trim().toLowerCase();
    if (term !== "") {
      list = list.filter((p) => p.customer.toLowerCase().includes(term));
    }

    return list;
  }, [payments, search, statusFilter]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAddModal() {
    setEditingId(null);
    setForm({ ...emptyForm, paymentDate: new Date().toISOString().split("T")[0] });
    setModalOpen(true);
  }

  function openEditModal(payment) {
    setEditingId(payment._id);
    setForm({
      customer: payment.customer,
      room: payment.room,
      amount: payment.amount,
      paymentDate: payment.paymentDate
        ? String(payment.paymentDate).split("T")[0]
        : "",
      status: payment.status,
    });
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditingId(null);
  }

  async function deletePayment(id) {
    if (!confirm("Are you sure you want to delete this payment?")) return;

    try {
      await paymentsApi.remove(id);
      await fetchPayments();
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  async function savePayment() {
    if (
      form.customer === "" ||
      form.room === "" ||
      form.amount === "" ||
      form.paymentDate === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (!Number.isFinite(Number(form.amount)) || Number(form.amount) <= 0) {
      alert("Enter a positive amount.");
      return;
    }

    setSaving(true);

    try {
      const payload = {
        customer: form.customer,
        room: form.room,
        amount: form.amount,
        paymentDate: form.paymentDate,
        status: form.status,
      };

      if (editingId) {
        await paymentsApi.update(editingId, payload);
      } else {
        await paymentsApi.create(payload);
      }

      await fetchPayments();
      closeModal();
    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="max-w-7xl mx-auto px-8 pt-32 pb-20">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-bold">Payment Dashboard</h1>
          <p className="text-gray-400 mt-2">Manage hotel payment records</p>
        </div>

        <button
          onClick={openAddModal}
          className="bg-[#C8A96A] text-black px-6 py-3 rounded-xl font-semibold"
        >
          <i className="fa-solid fa-plus mr-2"></i>
          Add Payment
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <section className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="dashboard-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
          <i className="fa-solid fa-wallet text-3xl text-[#C8A96A]"></i>
          <h2 className="mt-6 text-gray-400">Total Revenue</h2>
          <p className="text-4xl font-bold mt-3">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>

        <div className="dashboard-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
          <i className="fa-solid fa-circle-check text-3xl text-green-400"></i>
          <h2 className="mt-6 text-gray-400">Paid</h2>
          <p className="text-4xl font-bold mt-3">{paidCount}</p>
        </div>

        <div className="dashboard-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
          <i className="fa-solid fa-clock text-3xl text-yellow-400"></i>
          <h2 className="mt-6 text-gray-400">Pending</h2>
          <p className="text-4xl font-bold mt-3">{pendingCount}</p>
        </div>
      </section>

      {/* SEARCH AND FILTER */}
      <div className="mb-8 space-y-4">
        <input
          type="text"
          placeholder="Search Customer..."
          className="w-full bg-[#221D19] border border-[#403327] rounded-xl px-5 py-4"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={() => setStatusFilter("All")}
            className="bg-[#C8A96A] text-black px-6 py-2 rounded-xl font-semibold hover:bg-[#d9b980]"
          >
            All
          </button>
          <button
            onClick={() => setStatusFilter("Paid")}
            className="bg-green-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-green-700"
          >
            Paid
          </button>
          <button
            onClick={() => setStatusFilter("Pending")}
            className="bg-yellow-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-yellow-700"
          >
            Pending
          </button>
        </div>
      </div>

      {/* TABLE */}
      <PaymentSummary rows={visiblePayments} />
        <div className="overflow-x-auto rounded-2xl border border-[#403327]">
        <table className="w-full">
          <thead className="bg-[#221D19]">
            <tr>
              <th className="p-5 text-left">Customer</th>
              <th className="p-5 text-left">Room</th>
              <th className="p-5 text-left">Amount</th>
              <th className="p-5 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {visiblePayments.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-8 text-gray-400">
                  No payments added yet.
                </td>
              </tr>
            ) : (
              visiblePayments.map((payment) => {
                const statusColor =
                  payment.status === "Paid" ? "bg-green-600" : "bg-yellow-600";

                return (
                  <tr key={payment._id} className="border-t border-[#403327]">
                    <td className="p-5">{payment.customer}</td>
                    <td className="p-5">{payment.room}</td>
                    <td className="p-5">
                      ₹{parseFloat(payment.amount).toLocaleString("en-IN")}
                    </td>
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <span className={`${statusColor} px-4 py-1 rounded-full`}>
                          {payment.status}
                        </span>
                        <button
                          className="text-[#C8A96A] hover:text-white text-sm"
                          onClick={() => openEditModal(payment)}
                        >
                          <i className="fa-solid fa-pen-to-square mr-1"></i>
                          Edit
                        </button>
                        <button
                          className="text-red-400 hover:text-red-300 text-sm"
                          onClick={() => deletePayment(payment._id)}
                        >
                          <i className="fa-solid fa-trash mr-1"></i>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="modal bg-[#221D19] border border-[#403327] rounded-2xl p-8 w-[95%] max-w-xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">
                {editingId ? "Edit Payment" : "Add Payment"}
              </h2>
              <button onClick={closeModal}>
                <i className="fa-solid fa-xmark text-2xl"></i>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block mb-2">Customer Name</label>
                <input
                  type="text"
                  className="w-full bg-[#14110F] border border-[#403327] rounded-xl px-5 py-4"
                  placeholder="Enter Customer"
                  value={form.customer}
                  onChange={(e) => updateField("customer", e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2">Room Number</label>
                <input
                  type="number"
                  className="w-full bg-[#14110F] border border-[#403327] rounded-xl px-5 py-4"
                  placeholder="Enter Room"
                  value={form.room}
                  onChange={(e) => updateField("room", e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2">Amount</label>
                <input
                  type="number"
                  className="w-full bg-[#14110F] border border-[#403327] rounded-xl px-5 py-4"
                  placeholder="Enter Amount"
                  value={form.amount}
                  onChange={(e) => updateField("amount", e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2">Payment Date</label>
                <input
                  type="date"
                  className="w-full bg-[#14110F] border border-[#403327] rounded-xl px-5 py-4"
                  value={form.paymentDate}
                  onChange={(e) => updateField("paymentDate", e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2">Status</label>
                <select
                  className="w-full bg-[#14110F] border border-[#403327] rounded-xl px-5 py-4"
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value)}
                >
                  <option>Paid</option>
                  <option>Pending</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={closeModal}
                className="border border-[#C8A96A] px-6 py-3 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={savePayment}
                disabled={saving}
                className="bg-[#C8A96A] text-black px-6 py-3 rounded-xl font-semibold disabled:opacity-60"
              >
                {editingId ? "Update Payment" : "Add Payment"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function PaymentSummary({ rows }) {
  const totals = { Paid: [0, 0], Pending: [0, 0] };
  for (const row of rows) {
    if (!Object.hasOwn(totals, row.status)) continue;
    const cents = Math.round(Number(row.amount) * 100);
    if (!Number.isSafeInteger(cents)) continue;
    totals[row.status][0]++;
    totals[row.status][1] += cents;
  }
  const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
  function download() {
    const lines = Object.entries(totals).map(([status, [count, cents]]) =>
      [status, count, (cents / 100).toFixed(2)].join(","));
    const url = URL.createObjectURL(new Blob(["Status,Records,INR\r\n" + lines.join("\r\n")], { type: "text/csv" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "payment-totals.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section aria-label="Filtered totals" style={{display:"flex", flexWrap:"wrap", gap:16,
      padding:18, margin:"16px 0", borderRadius:14, background:"#163537", color:"#f3fffc", alignItems:"center"}}>
      <span role="status">{rows.length} records · Collected {currency.format(totals.Paid[1] / 100)}
        {" · "}Pending {currency.format(totals.Pending[1] / 100)}</span>
      <button type="button" onClick={download} disabled={!rows.length}
        style={{marginLeft:"auto", background:"#c5eadb", color:"#15342f", borderRadius:8,
          padding:"9px 15px", fontWeight:600, cursor:rows.length ? "pointer" : "default"}}>
        Download totals
      </button>
    </section>
  );
}
