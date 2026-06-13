import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const features = [
  { icon: "graph-up", title: "Price Prediction", desc: "AI-powered valuations with strong accuracy", color: "var(--color-primary)" },
  { icon: "bar-chart-fill", title: "Market Insights", desc: "Real-time forecasts for smarter decisions", color: "var(--color-accent)" },
  { icon: "brain", title: "Smart Analysis", desc: "Explainable reasoning on price drivers", color: "var(--color-primary)" },
  { icon: "calculator-fill", title: "ROI Calculator", desc: "Multi-year investment projections at a glance", color: "var(--color-accent)" },
  { icon: "shield-check", title: "Risk Assessment", desc: "Identify opportunities with confidence", color: "var(--color-primary)" },
  { icon: "people-fill", title: "Community Hub", desc: "Connect with buyers, agents, and developers", color: "var(--color-accent)" },
];

const stats = [
  { val: "10K+", label: "Properties Listed", icon: "house-fill", color: "var(--color-primary)" },
  { val: "95%", label: "Prediction Accuracy", icon: "check-circle-fill", color: "var(--color-accent)" },
  { val: "5+", label: "AI/ML Models", icon: "cpu-fill", color: "var(--color-primary)" },
  { val: "3", label: "User Dashboards", icon: "grid-3x3-gap-fill", color: "var(--color-accent)" },
];

const categories = [
  { name: "Buy", icon: "house-fill", color: "var(--color-primary)", bgColor: "rgba(99, 102, 241, 0.12)" },
  { name: "Rent", icon: "building", color: "var(--color-accent)", bgColor: "rgba(236, 72, 153, 0.12)" },
  { name: "Invest", icon: "arrow-up-right-circle-fill", color: "var(--color-primary)", bgColor: "rgba(99, 102, 241, 0.12)" },
  { name: "Sell", icon: "currency-rupee", color: "var(--color-accent)", bgColor: "rgba(236, 72, 153, 0.12)" },
];

export default function Landing() {
  const navigate = useNavigate();
  const [searchLocation, setSearchLocation] = useState("");
  const [searchType, setSearchType] = useState("buy");

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/register?location=${searchLocation}&type=${searchType}`);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-4 shadow-md bg-surface border-b-2 border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white bg-brand-gradient">IE</div>
          <div>
            <span className="font-black text-lg text-text">IntelliEstate</span>
            <span className="text-xs font-semibold text-primary">Smart Real Estate</span>
          </div>
        </div>
        <div className="flex gap-3 items-center">
          <button className="px-4 py-2 text-sm font-semibold text-primary" onClick={() => navigate('/login')}>Login</button>
          <Link to="/register" className="px-5 py-2.5 text-sm font-bold rounded-lg text-white btn-primary">Get Started</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-6 md:px-8 overflow-hidden bg-soft-gradient">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=%2260%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%236366F1%27 fill-opacity=%270.1%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
        
        <div className="relative max-w-5xl mx-auto">
          {/* Trust Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-surface text-primary shadow-sm">
              <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
              Trusted by 10,000+ real estate professionals
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight text-center text-text">
            Find Your Dream <br />
            <span className="gradient-text">Property Today</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl text-center mb-12 max-w-3xl mx-auto font-medium text-muted">
            Powered by cutting-edge AI for Buyers, Agents & Developers. Get instant price predictions, market forecasts, and investment analysis—all in one place.
          </p>

          {/* Category Pills */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((cat, i) => {
              const isSelected = searchType === cat.name.toLowerCase();
              return (
                <button key={i} className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:shadow-lg"
                  style={{
                    background: isSelected ? "linear-gradient(135deg, var(--color-primary), var(--color-accent))" : cat.bgColor,
                    color: isSelected ? "white" : cat.color,
                  }}
                  onClick={() => setSearchType(cat.name.toLowerCase())}
                >
                  <i className={`bi bi-${cat.icon} text-base`} aria-hidden="true" />
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="p-4 max-w-3xl mx-auto mb-8 rounded-2xl bg-surface shadow-lg">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-soft">
                <i className="bi bi-geo-alt-fill text-primary text-xl" aria-hidden="true" />
                <input 
                  type="text" 
                  placeholder="Enter city, area or landmark..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="w-full outline-none bg-transparent font-medium"
                />
              </div>
              <button type="submit" className="px-8 py-3 rounded-lg font-bold flex items-center justify-center gap-2 whitespace-nowrap text-white transition-all hover:shadow-lg btn-primary">
                <i className="bi bi-search" aria-hidden="true" />
                Search
              </button>
            </div>
          </form>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-tone-strong">
              <p className="text-3xl md:text-4xl font-black text-primary">10K+</p>
              <p className="text-xs md:text-sm mt-1 font-semibold text-muted">Properties</p>
            </div>
            <div className="p-4 rounded-xl bg-tone-strong">
              <p className="text-3xl md:text-4xl font-black text-accent">95%</p>
              <p className="text-xs md:text-sm mt-1 font-semibold text-muted">Accurate</p>
            </div>
            <div className="p-4 rounded-xl bg-tone-strong">
              <p className="text-3xl md:text-4xl font-black text-warning">24/7</p>
              <p className="text-xs md:text-sm mt-1 font-semibold text-muted">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 md:px-8 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="p-6 rounded-2xl text-center transition-all hover:shadow-lg bg-surface border border-border" style={{ borderLeft: `4px solid ${s.color}` }}>
                <i className={`bi bi-${s.icon} text-4xl mx-auto mb-3`} style={{ color: s.color }} aria-hidden="true" />
                <p className="text-3xl md:text-4xl font-black mb-2" style={{ color: s.color }}>{s.val}</p>
                <p className="text-sm font-semibold text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 md:px-8 bg-surface-soft">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-text">Everything You Need</h2>
            <p className="text-lg font-medium text-muted">Powerful AI tools for every real estate decision</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon, title, desc, color }, i) => (
              <div key={i} className="p-8 rounded-2xl transition-all hover:shadow-xl hover:-translate-y-1 cursor-pointer bg-surface border border-border">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white" style={{ background: color }}>
                  <i className={`bi bi-${icon} text-2xl`} aria-hidden="true" />
                </div>
                <h3 className="font-black text-xl mb-3 text-text">{title}</h3>
                <p className="text-base font-medium text-muted">{desc}</p>
                <div className="flex items-center gap-2 mt-4 font-semibold text-primary">
                  <span>Learn More</span>
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-8">
        <div className="max-w-4xl mx-auto p-12 md:p-16 rounded-3xl text-center bg-brand-gradient text-white">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Ready to Transform Your Real Estate Game?</h2>
          <p className="text-lg text-white mb-12 opacity-90 font-medium">
            Join thousands of professionals making smarter decisions with AI-powered insights.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/register" className="px-10 py-4 font-bold rounded-xl text-lg transition-all hover:shadow-lg btn-primary inline-flex items-center justify-center gap-2">
              Create Free Account <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
            <button className="px-10 py-4 font-bold rounded-xl text-lg transition-all hover:bg-white/20 text-white border-2 border-white" onClick={() => navigate('/login')}>
              Sign In Instead
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 md:px-8 text-center border-t-2 bg-surface border-border">
        <p className="font-semibold mb-2 text-text">© 2024 IntelliEstate · Smart Real Estate Intelligence</p>
      </footer>
    </div>
  );
}
