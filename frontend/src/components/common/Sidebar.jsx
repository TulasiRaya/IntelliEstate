import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV = {
  buyer: [
    { to: "/buyer", icon: "house-door", label: "Dashboard" },
    { to: "/buyer?tab=search", icon: "search", label: "Find Property" },
    { to: "/buyer?tab=predict", icon: "graph-up", label: "Price Predictor" },
    { to: "/buyer?tab=recommend", icon: "star-fill", label: "Recommendations" },
    { to: "/buyer?tab=saved", icon: "bookmark-fill", label: "Saved" },
  ],
  agent: [
    { to: "/agent", icon: "house-door", label: "Dashboard" },
    { to: "/agent?tab=demand", icon: "graph-up", label: "Demand Forecast" },
    { to: "/agent?tab=listings", icon: "building", label: "My Listings" },
    { to: "/agent?tab=analytics", icon: "bar-chart-fill", label: "Analytics" },
    { to: "/agent?tab=clients", icon: "people", label: "Client Match" },
  ],
  developer: [
    { to: "/developer", icon: "house-door", label: "Dashboard" },
    { to: "/developer?tab=roi", icon: "graph-up", label: "ROI Predictor" },
    { to: "/developer?tab=locations", icon: "geo-alt", label: "Location Scout" },
    { to: "/developer?tab=invest", icon: "bar-chart-fill", label: "Investments" },
    { to: "/developer?tab=risk", icon: "star-fill", label: "Risk Analysis" },
  ],
  admin: [
    { to: "/admin", icon: "house-door", label: "Dashboard" },
    { to: "/admin?tab=users", icon: "people", label: "Users" },
    { to: "/admin?tab=properties", icon: "building", label: "Properties" },
    { to: "/admin?tab=analytics", icon: "bar-chart-fill", label: "Analytics" },
    { to: "/admin?tab=settings", icon: "gear-fill", label: "Settings" },
  ],
};

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  if (!user) return null;

  const links = NAV[user.role] || [];
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="w-64 min-h-screen flex flex-col border-r-2 bg-surface border-theme">
      <div className="p-6 border-b-2 border-surface-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white bg-gradient-to-br from-primary to-accent">IE</div>
          <div>
            <p className="font-black text-lg text-text">IntelliEstate</p>
            <p className="text-xs font-semibold text-primary">{user.role} Portal</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map(({ to, icon, label }) => {
          const isActive = to.includes("?")
            ? location.pathname + location.search === to
            : location.pathname === to && !location.search;
          return (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all"
              style={{
                background: isActive ? "rgba(99, 102, 241, 0.12)" : "transparent",
                color: isActive ? "var(--color-primary)" : "var(--color-muted)",
                borderLeft: isActive ? "4px solid var(--color-primary)" : "4px solid transparent",
              }}
            >
              <i className={`bi bi-${icon} icon-md`} aria-hidden="true" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t-2 border-surface-soft">
        <div className="p-4 rounded-xl mb-4 bg-surface-soft">
          <p className="font-bold truncate text-text">{user.name}</p>
          <p className="text-xs truncate text-muted">{user.email}</p>
          <span className="inline-block mt-2 px-2 py-1 rounded-full text-xs font-bold capitalize badge-soft">{user.role}</span>
        </div>
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all bg-[#FEE2E2] text-[#DC2626]">
          <i className="bi bi-box-arrow-right icon-md" aria-hidden="true" /> Logout
        </button>
      </div>
    </aside>
  );
}
