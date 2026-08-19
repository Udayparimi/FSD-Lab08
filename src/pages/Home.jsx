import { Link } from "react-router-dom";
import Footer from "../components/Footer.jsx";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h1 className="text-6xl font-bold leading-tight">
                Hotel Payment <span className="text-[#C8A96A]">Tracker</span>
              </h1>

              <p className="text-gray-400 text-lg mt-6 leading-8">
                A modern dashboard to manage hotel payments, customer
                information, revenue reports and booking analytics in one
                place.
              </p>

              <div className="flex gap-5 mt-10">
                <Link
                  to="/payments"
                  className="bg-[#C8A96A] text-black px-7 py-4 rounded-xl font-semibold hover:scale-105 duration-300"
                >
                  Manage Payments
                </Link>

                <Link
                  to="/reports"
                  className="border border-[#C8A96A] px-7 py-4 rounded-xl hover:bg-[#C8A96A] hover:text-black duration-300"
                >
                  View Reports
                </Link>
              </div>
            </div>

            <div>
              <img
                src="/image/hotel.jpg"
                alt="Hotel"
                className="rounded-3xl border border-[#403327] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-4xl font-bold text-center mb-14">Features</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="feature-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
              <i className="fa-solid fa-credit-card text-5xl text-[#C8A96A] mb-6"></i>
              <h3 className="text-2xl font-semibold mb-4">
                Payment Tracking
              </h3>
              <p className="text-gray-400">
                Track hotel payments, invoices and customer transactions
                efficiently.
              </p>
            </div>

            <div className="feature-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
              <i className="fa-solid fa-chart-column text-5xl text-[#C8A96A] mb-6"></i>
              <h3 className="text-2xl font-semibold mb-4">Revenue Reports</h3>
              <p className="text-gray-400">
                Analyze monthly revenue and payment statistics through a
                clean dashboard.
              </p>
            </div>

            <div className="feature-card bg-[#221D19] border border-[#403327] rounded-2xl p-8">
              <i className="fa-solid fa-hotel text-5xl text-[#C8A96A] mb-6"></i>
              <h3 className="text-2xl font-semibold mb-4">Hotel Analytics</h3>
              <p className="text-gray-400">
                View occupancy, bookings and operational insights with
                interactive dashboards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="stat-card bg-[#221D19] border border-[#403327] rounded-2xl p-8 text-center">
              <h2 className="text-5xl font-bold text-[#C8A96A]">350+</h2>
              <p className="text-gray-400 mt-4">Customers</p>
            </div>

            <div className="stat-card bg-[#221D19] border border-[#403327] rounded-2xl p-8 text-center">
              <h2 className="text-5xl font-bold text-[#C8A96A]">₹15L+</h2>
              <p className="text-gray-400 mt-4">Revenue</p>
            </div>

            <div className="stat-card bg-[#221D19] border border-[#403327] rounded-2xl p-8 text-center">
              <h2 className="text-5xl font-bold text-[#C8A96A]">92%</h2>
              <p className="text-gray-400 mt-4">Occupancy</p>
            </div>

            <div className="stat-card bg-[#221D19] border border-[#403327] rounded-2xl p-8 text-center">
              <h2 className="text-5xl font-bold text-[#C8A96A]">4.8★</h2>
              <p className="text-gray-400 mt-4">Guest Rating</p>
            </div>
          </div>
        </div>
      </section>

      <Footer text="© 2026 Hotel Payment Tracker | Lab 2 Project" />
    </>
  );
}
