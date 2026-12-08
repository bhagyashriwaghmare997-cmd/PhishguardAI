import { NavLink } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/analyzer", "Analyzer"],
  ["/history", "History"],
  ["/dashboard", "Dashboard"],
  ["/awareness", "Awareness"],
  ["/about", "About"],
];

export default function Navbar() {
  return (
    <nav className="flex flex-wrap items-center justify-between px-6 py-4 border-b border-slate-800">
      <span className="text-xl font-bold text-green-400">🛡️ PhishGuard AI</span>
      <div className="flex flex-wrap gap-5 text-sm">
        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? "text-green-400 font-semibold" : "text-slate-300 hover:text-green-400"
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}