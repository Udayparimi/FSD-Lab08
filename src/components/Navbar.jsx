import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  isActive ? "text-[#C8A96A]" : "hover:text-[#C8A96A] duration-300";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#1B1714]/95 backdrop-blur-md border-b border-[#403327] z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        <NavLink to="/" className="text-2xl font-bold text-[#C8A96A]">
          HotelPay
        </NavLink>

        <ul className="flex gap-10 font-medium">
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/registration" className={linkClass}>
              Registration
            </NavLink>
          </li>
          <li>
            <NavLink to="/payments" className={linkClass}>
              Payments
            </NavLink>
          </li>
          <li>
            <NavLink to="/reports" className={linkClass}>
              Reports
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics" className={linkClass}>
              Analytics
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
