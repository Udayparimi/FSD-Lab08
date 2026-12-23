import Ledger from "./Ledger.jsx";
import { useEffect, useState } from "react";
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
  const [state, setState] = useState("loading");

  useEffect(() => {
    fetchPayments();
  }, []);

  async function fetchPayments() {
    setState("loading");
    try {
      const data = await paymentsApi.getAll();
      if (!Array.isArray(data)) throw new Error("Invalid response");
      setPayments(data);
      setState("ready");
    } catch {
      setState("error");
    }
  }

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
    <main className="max-w-7xl mx-auto px-2 sm:px-6 pt-28 pb-16">
      <Ledger payments={payments} state={state} retry={fetchPayments} add={openAddModal}
        edit={openEditModal} remove={deletePayment} />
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
