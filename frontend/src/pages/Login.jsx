import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const routes = { buyer: "/buyer", agent: "/agent", developer: "/developer", admin: "/admin" };
const demoCreds = {
  buyer: ["buyer@intelliestate.com", "buyer123"],
  agent: ["agent@intelliestate.com", "agent123"],
  developer: ["dev@intelliestate.com", "dev123"],
  admin: ["admin@intelliestate.com", "admin123"],
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState("");

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email.trim().toLowerCase(), form.password);
      navigate(routes[user.role] || "/dashboard", { replace: true });
    } catch (err) {
      setError(typeof err === "string" ? err : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const demo = (role) => {
    setSelectedDemo(role);
    setForm({ email: demoCreds[role][0], password: demoCreds[role][1] });
    setError("");
  };

  return (
    <div className="min-h-screen px-4 py-8 md:px-8 bg-soft-gradient">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <section className="hidden lg:block">
            <Link to="/" className="mb-10 inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-black text-white bg-brand-gradient">IE</span>
              <span>
                <span className="block text-lg font-black text-text">IntelliEstate</span>
                <span className="block text-xs font-semibold text-primary">Smart Real Estate</span>
              </span>
            </Link>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-6 bg-surface text-primary shadow-sm">
              <i className="bi bi-lightning-charge text-base" aria-hidden="true" />
              Secure role-based workspace
            </span>

            <h1 className="text-5xl font-black leading-tight mb-6 text-text">
              Welcome back to your <span className="gradient-text">property intelligence</span> hub.
            </h1>
            <p className="text-lg leading-8 max-w-xl mb-8 font-medium text-muted">
              Sign in once and IntelliEstate sends you straight to the right dashboard for buying, selling, developing, or administering the platform.
            </p>

            <div className="grid gap-4 max-w-xl">
              {[
                ["JWT protected sessions", "#10B981"],
                ["Role-aware dashboard routing", "#6366F1"],
                ["API authorization on each request", "#EC4899"],
              ].map(([text, color]) => (
                <div key={text} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md">
                  <i className="bi bi-shield-check text-xl" style={{ color }} aria-hidden="true" />
                  <span className="font-bold text-muted-strong">{text}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto w-full max-w-md">
            <div className="card p-6 md:p-8 shadow-xl">
              <div className="mb-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white bg-brand-gradient">
                  <i className="bi bi-person-check text-2xl" aria-hidden="true" />
                </div>
                <h2 className="text-3xl font-black text-text">Sign in</h2>
                <p className="mt-1 text-sm font-medium text-muted">Continue to your IntelliEstate account.</p>
              </div>

              {error && (
                <div className="mb-4 rounded-lg p-3 text-sm font-semibold bg-red-100 text-red-700 border border-red-200">
                  {error}
                </div>
              )}

              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label htmlFor="email">Email address</label>
                  <div className="relative">
                    <i className="bi bi-envelope absolute left-3 top-1/2 -translate-y-1/2 text-[#6366F1]" aria-hidden="true" />
                    <input id="email" name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required autoComplete="email" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label htmlFor="password">Password</label>
                  <div className="relative">
                    <i className="bi bi-lock absolute left-3 top-1/2 -translate-y-1/2 text-[#EC4899]" aria-hidden="true" />
                    <input id="password" name="password" type={showPassword ? "text" : "password"} value={form.password} onChange={handle} placeholder="Enter password" required autoComplete="current-password" className="pl-10 pr-11" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label={showPassword ? "Hide password" : "Show password"}>
                      <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"} text-lg`} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in securely"}
                </button>
              </form>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-gray-200" />
                <span className="text-xs font-bold uppercase tracking-wide text-muted">Demo login</span>
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {Object.keys(demoCreds).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => demo(role)}
                    className="rounded-lg px-3 py-2 text-xs font-bold capitalize transition-all"
                    style={{
                      background: selectedDemo === role ? "linear-gradient(135deg, #6366F1, #EC4899)" : "#F9FAFB",
                      color: selectedDemo === role ? "white" : "#6366F1",
                      border: selectedDemo === role ? "2px solid transparent" : "2px solid #E5E7EB",
                    }}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <p className="mt-6 text-center text-sm text-muted">
                New here? <Link to="/register" className="font-bold">Create an account</Link>
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-bold text-primary">
              <i className="bi bi-sparkles text-base" aria-hidden="true" />
              Powered by AI property insights
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
