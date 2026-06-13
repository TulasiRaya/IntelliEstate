import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ROLES = ["buyer", "agent", "developer"];
const ROLE_META = {
  buyer: {
    title: "Buyer",
    desc: "Find, compare, and shortlist properties",
    color: "#10B981",
  },
  agent: {
    title: "Agent",
    desc: "Manage listings, leads, and demand insights",
    color: "#6366F1",
  },
  developer: {
    title: "Developer",
    desc: "Plan investments, ROI, and location strategy",
    color: "#EC4899",
  },
};

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "buyer", phone: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register({ ...form, email: form.email.trim().toLowerCase() });
      const routes = { buyer: "/buyer", agent: "/agent", developer: "/developer" };
      navigate(routes[user.role] || "/dashboard", { replace: true });
    } catch (err) {
      setError(typeof err === "string" ? err : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8 md:px-8 bg-soft-gradient">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <section className="hidden lg:block">
            <Link to="/" className="mb-10 inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black text-white bg-brand-gradient">IE</span>
              <span>
                <span className="block text-lg font-black text-text">IntelliEstate</span>
                <span className="block text-xs font-semibold text-primary">Smart Real Estate</span>
              </span>
            </Link>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 bg-surface text-primary shadow-sm">
              <i className="bi bi-sparkles text-base" aria-hidden="true" />
              Join the AI property workspace
            </span>

            <h1 className="text-5xl font-black leading-tight mb-6 text-text">
              Create your <span className="gradient-text">IntelliEstate</span> account.
            </h1>
            <p className="text-lg leading-8 max-w-xl mb-8 font-medium text-muted">
              Choose your role and get a dashboard tailored for your real estate workflow.
            </p>

            <div className="grid gap-4 max-w-xl">
              {ROLES.map((role) => (
                <div key={role} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: ROLE_META[role].color }}>
                    <i className="bi bi-building text-lg" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-black text-text">{ROLE_META[role].title}</p>
                    <p className="text-sm font-medium text-muted">{ROLE_META[role].desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-lg">
            <div className="mb-7 text-center lg:hidden">
              <Link to="/" className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black text-white bg-brand-gradient">IE</span>
                <span className="text-left">
                  <span className="block text-lg font-black text-text">IntelliEstate</span>
                  <span className="block text-xs font-semibold text-primary">Smart Real Estate</span>
                </span>
              </Link>
            </div>

            <div className="card p-6 md:p-8 shadow-xl">
              <div className="mb-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white bg-brand-gradient">
                  <i className="bi bi-person-check text-2xl" aria-hidden="true" />
                </div>
                <h1 className="text-3xl font-black text-text">Create account</h1>
                <p className="mt-1 text-sm font-medium text-muted">Start with the role that matches your work.</p>
              </div>

              {error && (
                <div className="mb-4 rounded-lg p-3 text-sm font-semibold bg-red-100 text-red-700 border border-red-200">
                  {error}
                </div>
              )}

              <div className="mb-5">
                <label>I am a</label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ROLES.map((role) => {
                    const active = form.role === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setForm({ ...form, role })}
                        className="rounded-xl p-3 text-left transition-all"
                        style={{
                          background: active ? `${ROLE_META[role].color}14` : "#F9FAFB",
                          border: `2px solid ${active ? ROLE_META[role].color : "#E5E7EB"}`,
                        }}
                      >
                        <span className="block text-sm font-black" style={{ color: active ? ROLE_META[role].color : "#374151" }}>{ROLE_META[role].title}</span>
                        <span className="mt-1 block text-xs font-medium leading-5 text-muted">{ROLE_META[role].desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label htmlFor="name">Full name</label>
                  <div className="relative">
                    <i className="bi bi-person absolute left-3 top-1/2 -translate-y-1/2 text-[#6366F1]" aria-hidden="true" />
                    <input id="name" name="name" value={form.name} onChange={handle} placeholder="John Doe" required autoComplete="name" className="pl-10" />
                  </div>
                </div>

                <div>
                  <label htmlFor="email">Email address</label>
                  <div className="relative">
                    <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-[#EC4899]" aria-hidden="true" />
                    <input id="email" name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required autoComplete="email" className="pl-10" />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone">Phone number</label>
                  <div className="relative">
                    <i className="bi bi-telephone absolute left-3 top-1/2 -translate-y-1/2 text-[#F59E0B]" aria-hidden="true" />
                    <input id="phone" name="phone" value={form.phone} onChange={handle} placeholder="+91 98765 43210" autoComplete="tel" className="pl-10" />
                  </div>
                </div>

                <div>
                  <label htmlFor="password">Password</label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={handle}
                      placeholder="Min 6 characters"
                      required
                      autoComplete="new-password"
                      className="pr-11"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]" aria-label={showPassword ? "Hide password" : "Show password"}>
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} text-lg`} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
                  {loading ? "Creating..." : "Create account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-muted">
                Already have an account? <Link to="/login" className="font-bold">Sign in</Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
