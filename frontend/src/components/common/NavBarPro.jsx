import { useState } from "react";
import { Link } from "react-router-dom";

export default function NavBarPro({ user, onLogout, currentPage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", path: "/dashboard", icon: "house-door" },
    { label: "Properties", path: "/properties", icon: "grid" },
    { label: "Analytics", path: "/analytics", icon: "bar-chart-fill" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0B1628CC] border-b border-theme">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm text-white bg-gradient-to-br from-primary to-accent">IE</div>
            <span className="font-bold text-white text-lg hidden sm:inline">IntelliEstate</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-2 text-sm font-semibold transition"
                  style={{ color: currentPage === item.label ? "var(--color-primary)" : "#B0C4D8" }}
                >
                  <i className={`bi bi-${item.icon} icon-md`} aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg transition bg-white/10 text-primary">
              <i className="bi bi-bell-fill icon-md" aria-hidden="true" />
            </button>

            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="text-right">
                <p className="text-sm font-semibold text-white">{user?.name || "User"}</p>
                <p className="text-xs capitalize text-[#B0C4D8]">{user?.role || "Guest"}</p>
              </div>
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold bg-gradient-to-br from-primary to-accent text-[#0B1628]">
                {user?.name?.charAt(0) || "U"}
              </div>
              <button onClick={onLogout} className="p-2 hover:bg-white/10 rounded-lg transition text-white">
                <i className="bi bi-box-arrow-right icon-md" aria-hidden="true" />
              </button>
            </div>

            <button className="md:hidden p-2 text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <i className={`bi bi-${mobileMenuOpen ? "x-lg" : "list"} icon-lg`} aria-hidden="true" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/10">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link key={item.path} to={item.path} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition bg-white/10 text-primary">
                  <i className={`bi bi-${item.icon} icon-md`} aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
              <button onClick={onLogout} className="px-3 py-2 rounded-lg text-sm font-semibold text-red-500 hover:bg-red-500/10 transition">
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
