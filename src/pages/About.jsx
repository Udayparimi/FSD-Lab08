import Footer from "../components/Footer.jsx";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-16">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">
            About Hotel Payment Tracker
          </h1>

          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Hotel Payment Tracker is a simple web application developed to
            help hotels monitor customer payments, booking information,
            monthly revenue and operational statistics through a clean
            dashboard interface.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
            <i className="fa-solid fa-credit-card text-4xl text-[#C8A96A] mb-6"></i>
            <h2 className="text-2xl font-semibold mb-4">
              Payment Management
            </h2>
            <p className="text-gray-400">
              Store and organize hotel payment records efficiently using a
              clean and responsive dashboard.
            </p>
          </div>

          <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
            <i className="fa-solid fa-chart-column text-4xl text-[#C8A96A] mb-6"></i>
            <h2 className="text-2xl font-semibold mb-4">
              Reports &amp; Analytics
            </h2>
            <p className="text-gray-400">
              View revenue summaries, payment statistics and occupancy
              information through intuitive dashboard components.
            </p>
          </div>

          <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-8">
            <i className="fa-solid fa-hard-drive text-4xl text-[#C8A96A] mb-6"></i>
            <h2 className="text-2xl font-semibold mb-4">
              MongoDB-backed API
            </h2>
            <p className="text-gray-400">
              Payment and registration records are stored in MongoDB via a
              REST API, so they remain available across devices and after
              the page is refreshed.
            </p>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="max-w-6xl mx-auto px-8 pb-16">
        <div className="bg-[#221D19] border border-[#403327] rounded-2xl p-10">
          <h2 className="text-3xl font-bold mb-8">Technologies Used</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <ul className="space-y-4 text-gray-300">
                <li>✔ React (Vite)</li>
                <li>✔ React Router</li>
                <li>✔ Tailwind CSS (CDN)</li>
                <li>✔ Font Awesome Icons</li>
              </ul>
            </div>

            <div>
              <ul className="space-y-4 text-gray-300">
                <li>✔ Express + MongoDB API</li>
                <li>✔ Nodemailer email receipts</li>
                <li>✔ Responsive Design</li>
                <li>✔ CSS Grid / Flexbox Layout</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer text="© 2026 Hotel Payment Tracker | Academic Project" />
    </>
  );
}
