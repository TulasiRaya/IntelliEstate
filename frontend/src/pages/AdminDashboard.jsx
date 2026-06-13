import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Sidebar from "../components/common/Sidebar";
import StatCard from "../components/common/StatCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { chartTooltipStyle } from "../components/common/chartStyles";
import { adminAPI, analyticsAPI } from "../services/api";

const TABS = ["overview", "users", "analytics", "monitoring"];
const ROLE_COLOR = { buyer: "#10B981", agent: "#6366F1", developer: "#F59E0B", admin: "#EC4899" };

function fmt(n) {
  if (!Number.isFinite(Number(n))) return "-";
  return n >= 10000000 ? `Rs ${(n / 10000000).toFixed(2)}Cr` : `Rs ${(n / 100000).toFixed(1)}L`;
}

export default function AdminDashboard() {
  const location = useLocation();
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const nextTab = params.get("tab") || "overview";
    setTab(TABS.includes(nextTab) ? nextTab : "overview");
  }, [location.search]);

  const loadStats = async () => {
    setLoadingStats(true);
    try { setStats(await analyticsAPI.stats()); }
    finally { setLoadingStats(false); }
  };

  const loadUsers = async () => {
    setLoadingUsers(true);
    try { setUsers(await adminAPI.getUsers()); }
    finally { setLoadingUsers(false); }
  };

  useEffect(() => { loadStats(); }, []);
  useEffect(() => { if (tab === "users" || tab === "monitoring") loadUsers(); }, [tab]);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => [u.name, u.email, u.role].some((v) => String(v || "").toLowerCase().includes(q)));
  }, [query, users]);

  const roleData = useMemo(() => ([
    { name: "Buyers", value: stats?.buyers || 0, color: ROLE_COLOR.buyer },
    { name: "Agents", value: stats?.agents || 0, color: ROLE_COLOR.agent },
    { name: "Developers", value: stats?.developers || 0, color: ROLE_COLOR.developer },
    { name: "Admins", value: Math.max((stats?.total_users || 0) - (stats?.buyers || 0) - (stats?.agents || 0) - (stats?.developers || 0), 0), color: ROLE_COLOR.admin },
  ]), [stats]);

  const platformData = useMemo(() => ([
    { name: "Properties", value: stats?.total_properties || 0 },
    { name: "Available", value: stats?.available_properties || 0 },
    { name: "Predictions", value: stats?.total_predictions || 0 },
  ]), [stats]);

  const deleteUser = async (id) => {
    if (!confirm("Delete this user?")) return;
    await adminAPI.deleteUser(id);
    loadUsers();
    loadStats();
  };

  const activeUsers = users.filter((u) => u.is_active).length;

  return (
    <div className="flex min-h-screen bg-surface-soft">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <section className="mb-8 rounded-3xl p-6 md:p-8 bg-soft-gradient">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-primary shadow-sm">
                <i className="bi bi-shield-fill-check text-base" aria-hidden="true" />
                Admin control center
              </span>
              <h1 className="mt-5 text-4xl font-black text-text">Admin Dashboard</h1>
              <p className="mt-2 max-w-2xl font-medium text-muted">
                Manage users, monitor platform health, and review real-estate intelligence performance.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {TABS.map((item) => (
                <button key={item} onClick={() => setTab(item)} className={tab === item ? "btn-primary capitalize" : "btn-secondary capitalize"}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {tab === "overview" && (
          <section className="fade-in">
            {loadingStats ? <LoadingSpinner /> : (
              <>
                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                  <StatCard title="Total Users" value={stats?.total_users ?? "-"} icon="people-fill" color="#6366F1" />
                  <StatCard title="Total Properties" value={stats?.total_properties ?? "-"} icon="building" color="#EC4899" />
                  <StatCard title="Predictions Made" value={stats?.total_predictions ?? "-"} icon="bar-chart-line" color="#10B981" />
                  <StatCard title="Avg Market Price" value={fmt(stats?.average_price)} icon="shield-fill" color="#F59E0B" />
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                  <div className="card">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-black text-text">Role Mix</h2>
                        <p className="text-sm font-medium text-muted">Current registered users by account type.</p>
                      </div>
                      <i className="bi bi-people-fill text-2xl text-primary" aria-hidden="true" />
                    </div>
                    <div className="grid gap-4 md:grid-cols-4">
                      {roleData.map((role) => (
                        <div key={role.name} className="rounded-2xl p-4" style={{ background: `${role.color}12`, border: `2px solid ${role.color}25` }}>
                          <p className="text-xs font-bold" style={{ color: "#6B7280" }}>{role.name}</p>
                          <p className="mt-2 text-3xl font-black" style={{ color: role.color }}>{role.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="card">
                    <h2 className="mb-5 text-2xl font-black text-text">Management Queue</h2>
                    {[
                      ["Available listings", stats?.available_properties ?? 0, "#EC4899"],
                      ["Prediction requests", stats?.total_predictions ?? 0, "#10B981"],
                      ["Market average", fmt(stats?.average_price), "#F59E0B"],
                    ].map(([label, value, color]) => (
                      <div key={label} className="mb-3 flex items-center justify-between rounded-xl p-4" style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                        <span className="font-bold text-muted-strong">{label}</span>
                        <span className="font-black" style={{ color }}>{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </section>
        )}

        {tab === "users" && (
          <section className="fade-in">
            <div className="card mb-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-black text-text">User Management</h2>
                  <p className="text-sm font-medium text-muted">Search users, review roles, and remove non-admin accounts.</p>
                </div>
                <div className="flex gap-2">
                  <div className="relative w-full md:w-72">
                    <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-[#6366F1]" aria-hidden="true" />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users" className="pl-10" />
                  </div>
                  <button onClick={loadUsers} className="btn-outline px-3" aria-label="Refresh users"><i className="bi bi-arrow-clockwise text-base" aria-hidden="true" /></button>
                </div>
              </div>
            </div>
            {loadingUsers ? <LoadingSpinner /> : (
              <div className="card overflow-x-auto p-0">
                <table>
                  <thead><tr>{["Name", "Email", "Role", "Status", "Action"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id}>
                        <td className="font-bold text-text">{u.name}</td>
                        <td>{u.email}</td>
                        <td><span className="badge" style={{ color: ROLE_COLOR[u.role] || "#6366F1", background: `${ROLE_COLOR[u.role] || "#6366F1"}12`, borderColor: `${ROLE_COLOR[u.role] || "#6366F1"}30` }}>{u.role}</span></td>
                        <td><span className={u.is_active ? "badge badge-green" : "badge badge-red"}>{u.is_active ? "Active" : "Inactive"}</span></td>
                        <td>
                          {u.role !== "admin" ? (
                            <button onClick={() => deleteUser(u.id)} className="rounded-lg px-3 py-2 text-xs font-bold text-red-700 bg-red-100 border border-red-200">
                              <i className="bi bi-trash-fill inline mr-1" aria-hidden="true" /> Delete
                            </button>
                          ) : <span className="text-xs font-bold text-muted">Protected</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {tab === "analytics" && (
          <section className="fade-in grid gap-6 xl:grid-cols-2">
            <div className="card">
              <h2 className="mb-2 text-2xl font-black text-text">User Distribution</h2>
              <p className="mb-5 text-sm font-medium text-muted">Accounts grouped by role.</p>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={roleData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={95} paddingAngle={5}>
                    {roleData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={chartTooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h2 className="mb-2 text-2xl font-black text-text">Platform Signals</h2>
              <p className="mb-5 text-sm font-medium text-muted">Listings and prediction activity.</p>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={platformData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="value" fill="#6366F1" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        {tab === "monitoring" && (
          <section className="fade-in grid gap-6 xl:grid-cols-2">
            <div className="card">
              <h2 className="mb-5 text-2xl font-black text-text">System Health</h2>
              {[
                ["API availability", "Operational", "check-circle-fill", "#10B981"],
                ["Authentication", "JWT enabled", "shield-fill", "#6366F1"],
                ["Analytics service", loadingStats ? "Syncing" : "Ready", "activity", "#EC4899"],
                ["Database records", `${stats?.total_properties ?? 0} properties`, "database-fill", "#F59E0B"],
              ].map(([label, value, icon, color]) => (
                <div key={label} className="mb-3 flex items-center justify-between rounded-xl p-4" style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                  <span className="flex items-center gap-3 font-bold text-muted-strong"><i className={`bi bi-${icon} text-base`} style={{ color }} aria-hidden="true" />{label}</span>
                  <span className="font-black" style={{ color }}>{value}</span>
                </div>
              ))}
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
              <StatCard title="Active Users" value={activeUsers || "-"} icon="check-circle-fill" color="#10B981" />
              <StatCard title="Tracked Users" value={users.length || stats?.total_users || "-"} icon="people-fill" color="#6366F1" />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
