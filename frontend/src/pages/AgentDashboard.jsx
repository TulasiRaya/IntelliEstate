import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/common/StatCard";
import PropertyCard from "../components/common/PropertyCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { chartTooltipStyle } from "../components/common/chartStyles";
import { propertyAPI, predictAPI, analyticsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const CITIES = ["Hyderabad","Bangalore","Mumbai","Pune","Chennai","Delhi","Noida","Gurugram"];
const TYPES = ["1BHK","2BHK","3BHK","4BHK","Villa","Commercial"];
const DEMAND_COLORS = { low: "#EF4444", medium: "#F59E0B", high: "#10B981" };

function fmt(n) { return n >= 10000000 ? `₹${(n/10000000).toFixed(2)}Cr` : `₹${(n/100000).toFixed(1)}L`; }

export default function AgentDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demandResult, setDemandResult] = useState(null);
  const [demandLoading, setDemandLoading] = useState(false);
  const [demandTrends, setDemandTrends] = useState([]);
  const [priceTrends, setPriceTrends] = useState([]);

  const [demandForm, setDemandForm] = useState({
    city: "Hyderabad",
    property_type: "2BHK",
    budget_range: "mid",
    price: 7500000,
    area_sqft: 1200,
    bedrooms: 2,
    quality_score: 50.0,
    transport_score: 5.0,
    school_score: 5.0,
  });

  useEffect(() => {
    Promise.all([
      propertyAPI.getAll({ limit: 12 }),
      analyticsAPI.stats(),
    ]).then(([props, st]) => {
      setProperties(props);
      setStats(st);
      setPriceTrends([
        { type: "1BHK", avg_price: 4500000, count: 45 },
        { type: "2BHK", avg_price: 7500000, count: 62 },
        { type: "3BHK", avg_price: 12000000, count: 38 },
        { type: "Villa", avg_price: 18000000, count: 25 },
      ]);
      setDemandTrends([
        { demand_level: "low", count: 30 },
        { demand_level: "medium", count: 55 },
        { demand_level: "high", count: 40 },
      ]);
    }).finally(() => setLoading(false));
  }, []);

  const handleDemand = async (e) => {
    e.preventDefault();
    setDemandLoading(true);
    try {
      const r = await predictAPI.demand(demandForm);
      setDemandResult(r);
    } catch (err) {
      alert(err);
    } finally {
      setDemandLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-surface-soft">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 p-6 border-r-2 bg-surface border-border fixed left-0 top-0 h-screen overflow-y-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm text-white bg-brand-gradient">IE</div>
          <div>
            <p className="font-black text-lg text-text">IntelliEstate</p>
            <p className="text-xs font-semibold text-primary">Agent Portal</p>
          </div>
        </div>

        <nav className="space-y-3 mb-8">
          {["overview", "demand", "listings", "analytics"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`w-full text-left px-4 py-3 rounded-lg font-semibold text-sm transition-all capitalize ${tab === t ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface'}`}>
              {t === "overview" && "📊 Overview"}
              {t === "demand" && "📈 Demand Forecast"}
              {t === "listings" && "🏠 My Listings"}
              {t === "analytics" && "📉 Analytics"}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t-2 border-border">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
            <p className="font-bold text-text">{user?.name}</p>
            <p className="text-xs text-muted">{user?.email}</p>
            <p className="text-xs font-semibold mt-2 px-2 py-1 rounded-full inline-block bg-warning-soft text-warning">🏢 Agent</p>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all bg-red-100 text-red-700 border border-red-200">
            <i className="bi bi-door-open text-lg" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 text-text">Agent Dashboard</h1>
          <p className="text-lg text-muted">Welcome, <span className="font-bold text-primary">{user?.name}</span>! 👋</p>
        </div>

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard title="Active Listings" value={stats?.available_properties ?? "-"} icon="graph-up" color="#6366F1" />
              <StatCard title="Avg. Sell Time" value="45 days" icon="clock-history" color="#F59E0B" />
              <StatCard title="Avg. Price" value={stats ? fmt(stats.average_price) : "-"} icon="currency-dollar" color="#10B981" />
              <StatCard title="Active Clients" value={stats?.buyers ?? "-"} icon="people-fill" color="#EC4899" />
            </div>

            {loading ? <LoadingSpinner /> : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Demand Levels Chart */}
                <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
                  <h3 className="font-black text-lg mb-6 text-text">Demand Levels Distribution</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={demandTrends} dataKey="count" nameKey="demand_level" cx="50%" cy="50%" outerRadius={80} label={({demand_level,count})=>`${demand_level}: ${count}`}>
                        {demandTrends.map((d,i)=><Cell key={i} fill={DEMAND_COLORS[d.demand_level]||"#6B7280"} />)}
                      </Pie>
                      <Tooltip contentStyle={chartTooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Price by Type Chart */}
                <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
                  <h3 className="font-black text-lg mb-6 text-text">Average Price by Type</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={priceTrends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="type" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" tickFormatter={v=>`${(v/1000000).toFixed(0)}Cr`} />
                      <Tooltip formatter={v=>[fmt(v),"Price"]} contentStyle={chartTooltipStyle} />
                      <Bar dataKey="avg_price" fill="#6366F1" radius={[4,4,0,0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            <h2 className="text-2xl font-black mb-6 text-text">Featured Listings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.slice(0,6).map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          </>
        )}

        {/* DEMAND TAB */}
        {tab === "demand" && (
          <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
            <h2 className="text-2xl font-black mb-6 text-text">Demand Forecasting</h2>
            <form onSubmit={handleDemand} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">City</label>
                <select value={demandForm.city} onChange={e=>setDemandForm({...demandForm,city:e.target.value})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text">
                  {CITIES.map(c=><option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Property Type</label>
                <select value={demandForm.property_type} onChange={e=>setDemandForm({...demandForm,property_type:e.target.value})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text">
                  {TYPES.map(t=><option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Budget Range</label>
                <select value={demandForm.budget_range} onChange={e=>{
                  const value = e.target.value;
                  const priceValue = value === "high" ? 18000000 : value === "mid" ? 7500000 : 3000000;
                  setDemandForm({...demandForm, budget_range: value, price: priceValue});
                }} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text">
                  <option value="low">Low (Budget)</option>
                  <option value="mid">Mid (Budget)</option>
                  <option value="high">High (Budget)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Price (Rs)</label>
                <input type="number" value={demandForm.price} onChange={e=>setDemandForm({...demandForm,price:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Bedrooms</label>
                <select value={demandForm.bedrooms} onChange={e=>setDemandForm({...demandForm,bedrooms:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text">
                  {[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Area (sqft)</label>
                <input type="number" value={demandForm.area_sqft} onChange={e=>setDemandForm({...demandForm,area_sqft:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Quality Score</label>
                <input type="number" min="1" max="100" value={demandForm.quality_score} onChange={e=>setDemandForm({...demandForm,quality_score:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">Transport Score</label>
                <input type="number" min="1" max="10" value={demandForm.transport_score} onChange={e=>setDemandForm({...demandForm,transport_score:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-muted-strong">School Score</label>
                <input type="number" min="1" max="10" value={demandForm.school_score} onChange={e=>setDemandForm({...demandForm,school_score:Number(e.target.value)})} className="w-full px-4 py-2 rounded-lg border-2 border-border text-text" />
              </div>
              <div className="md:col-span-4 flex items-end">
                <button type="submit" disabled={demandLoading} className={`w-full px-4 py-2 rounded-lg font-bold text-white ${demandLoading ? 'bg-gray-300' : 'bg-brand-gradient'}`}>
                  {demandLoading ? "Analyzing..." : "Analyze"}
                </button>
              </div>
            </form>

            {demandResult && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-success-soft border-2 border-[#86EFAC]">
                  <h3 className="font-black text-lg mb-4 text-success">Demand Level</h3>
                  <p className="text-3xl font-black mb-2 text-success">{demandResult.demand_level?.toUpperCase()}</p>
                  <p className="text-sm text-success">Confidence: {(Math.max(demandResult.probability_low, demandResult.probability_medium, demandResult.probability_high) * 100).toFixed(1)}%</p>
                </div>
                <div className="p-6 rounded-2xl bg-surface shadow-sm border border-border">
                  <h3 className="font-black text-lg mb-4 text-text">Key Insights</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-muted">
                      <span>Time to Sell (avg)</span>
                      <span className="font-semibold text-text">{demandResult.time_to_sell_days || "N/A"} days</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted">
                      <span>Optimal List Price</span>
                      <span className="font-semibold text-success">{demandResult.optimal_price ? fmt(demandResult.optimal_price) : "N/A"}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* LISTINGS TAB */}
        {tab === "listings" && (
          <div>
            <h2 className="text-2xl font-black mb-6 text-text">Available Listings</h2>
            {loading ? <LoadingSpinner /> : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(p => <PropertyCard key={p.id} property={p} />)}
              </div>
            )}
          </div>
        )}

        {/* ANALYTICS TAB */}
        {tab === "analytics" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
              <h3 className="font-black text-lg mb-6 text-text">Price Distribution by Type</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={priceTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="type" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" tickFormatter={v=>`₹${(v/1000000).toFixed(0)}Cr`} />
                  <Tooltip formatter={v=>[fmt(v),"Avg Price"]} contentStyle={chartTooltipStyle} />
                  <Bar dataKey="avg_price" fill="#6366F1" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
              <h3 className="font-black text-lg mb-6 text-text">Listing Count by Type</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={priceTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="type" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Bar dataKey="count" fill="#EC4899" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
