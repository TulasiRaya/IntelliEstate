import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import StatCard from "../components/common/StatCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { chartTooltipStyle } from "../components/common/chartStyles";
import { predictAPI, analyticsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const CITIES = ["Hyderabad", "Bangalore", "Mumbai", "Pune", "Chennai", "Delhi", "Noida", "Gurugram"];
const TYPES = ["1BHK", "2BHK", "3BHK", "4BHK", "Villa", "Commercial", "Plot"];
const RISK_COLORS = { low: "#10B981", medium: "#F59E0B", high: "#EF4444" };
const TABS = ["overview", "roi", "risk", "locations"];

function fmt(n) {
  if (!Number.isFinite(Number(n))) return "-";
  return n >= 10000000 ? `Rs ${(n / 10000000).toFixed(2)}Cr` : `Rs ${(n / 100000).toFixed(1)}L`;
}

export default function DeveloperDashboard() {
  const { user } = useAuth();
  const location = useLocation();
  const [tab, setTab] = useState("overview");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [roiResult, setRoiResult] = useState(null);
  const [predLoading, setPredLoading] = useState(false);
  const [priceTrends, setPriceTrends] = useState([]);
  const [roiForm, setRoiForm] = useState({
    investment_amount: 10000000,
    city: "Hyderabad",
    property_type: "2BHK",
    area_sqft: 1200,
    quality_score: 70,
    investment_horizon_years: 5,
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const nextTab = params.get("tab") || "overview";
    setTab(TABS.includes(nextTab) ? nextTab : "overview");
  }, [location.search]);

  useEffect(() => {
    Promise.all([analyticsAPI.stats(), analyticsAPI.priceTrends()])
      .then(([st, pt]) => { setStats(st); setPriceTrends(pt); })
      .finally(() => setLoading(false));
  }, []);

  const handleROI = async (e) => {
    e.preventDefault();
    setPredLoading(true);
    try {
      setRoiResult(await predictAPI.roi(roiForm));
    } catch (err) {
      alert(err);
    } finally {
      setPredLoading(false);
    }
  };

  const radarData = roiResult ? [
    { subject: "ROI", value: Math.min(roiResult.roi_percentage, 100) },
    { subject: "Risk", value: 100 - roiResult.risk_score },
    { subject: "Growth", value: roiResult.growth_potential === "high" ? 80 : roiResult.growth_potential === "moderate" ? 55 : 30 },
    { subject: "Confidence", value: 70 },
    { subject: "Stability", value: roiResult.risk_level === "low" ? 85 : roiResult.risk_level === "medium" ? 60 : 35 },
  ] : [];

  const riskCards = [
    { city: "Hyderabad", type: "2BHK", score: 32, level: "low" },
    { city: "Mumbai", type: "Commercial", score: 68, level: "high" },
    { city: "Bangalore", type: "Villa", score: 45, level: "medium" },
    { city: "Pune", type: "Plot", score: 28, level: "low" },
    { city: "Delhi", type: "3BHK", score: 55, level: "medium" },
    { city: "Chennai", type: "2BHK", score: 38, level: "low" },
  ];

  const locations = [
    { city: "Hyderabad", area: "Gachibowli", grade: "A", growth: 88, label: "IT Corridor" },
    { city: "Bangalore", area: "Whitefield", grade: "A", growth: 85, label: "Tech Hub" },
    { city: "Hyderabad", area: "Banjara Hills", grade: "A+", growth: 91, label: "Premium Zone" },
    { city: "Pune", area: "Hinjewadi", grade: "B+", growth: 72, label: "Emerging IT" },
    { city: "Mumbai", area: "Powai", grade: "A", growth: 80, label: "Premium Suburb" },
    { city: "Chennai", area: "Anna Nagar", grade: "B+", growth: 68, label: "Growing Zone" },
  ];

  return (
    <div className="flex min-h-screen bg-surface-soft">
      <Sidebar />
      <main className="flex-1 overflow-auto p-6 md:p-8">
        <section className="mb-8 rounded-3xl p-6 md:p-8 bg-soft-gradient">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-accent shadow-sm">
                <i className="bi bi-sparkles text-base" aria-hidden="true" />
                Developer intelligence
              </span>
              <h1 className="mt-5 text-4xl font-black text-text">Developer Dashboard</h1>
              <p className="mt-2 max-w-2xl font-medium text-muted">
                Welcome, {user?.name}. Plan investments, inspect risk, and scout high-growth locations with AI-backed metrics.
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
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              <StatCard title="Total Properties" value={stats?.total_properties ?? "-"} icon="building" color="#EC4899" />
              <StatCard title="Available" value={stats?.available_properties ?? "-"} icon="graph-up" color="#10B981" />
              <StatCard title="Avg Market Price" value={stats ? fmt(stats.average_price) : "-"} icon="currency-dollar" color="#6366F1" />
              <StatCard title="Risk Models Ready" value="3" icon="shield-fill" color="#F59E0B" />
            </div>
            {loading ? <LoadingSpinner /> : (
              <div className="card">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-text">Market Overview</h2>
                    <p className="text-sm font-medium text-muted">Average price by property type.</p>
                  </div>
                  <i className="bi bi-bar-chart-line text-2xl text-primary" aria-hidden="true" />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={priceTrends}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="type" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
                    <Tooltip formatter={(v) => [fmt(v), "Avg Price"]} contentStyle={chartTooltipStyle} />
                    <Bar dataKey="avg_price" fill="#EC4899" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>
        )}

        {tab === "roi" && (
          <section className="fade-in grid grid-cols-1 gap-6 xl:grid-cols-2">
            <div className="card">
              <h2 className="mb-2 text-2xl font-black text-text">ROI & Risk Predictor</h2>
              <p className="mb-6 text-sm font-medium text-muted">Estimate returns, risk level, and investment profile.</p>
              <form onSubmit={handleROI} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div><label>Investment Amount (Rs)</label><input type="number" value={roiForm.investment_amount} onChange={(e) => setRoiForm({ ...roiForm, investment_amount: +e.target.value })} /></div>
                  <div><label>City</label><select value={roiForm.city} onChange={(e) => setRoiForm({ ...roiForm, city: e.target.value })}>{CITIES.map((c) => <option key={c}>{c}</option>)}</select></div>
                  <div><label>Property Type</label><select value={roiForm.property_type} onChange={(e) => setRoiForm({ ...roiForm, property_type: e.target.value })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
                  <div><label>Area (sqft)</label><input type="number" value={roiForm.area_sqft} onChange={(e) => setRoiForm({ ...roiForm, area_sqft: +e.target.value })} /></div>
                  <div><label>Quality Score (0-100)</label><input type="number" min={0} max={100} value={roiForm.quality_score} onChange={(e) => setRoiForm({ ...roiForm, quality_score: +e.target.value })} /></div>
                  <div><label>Horizon (years)</label><input type="number" min={1} max={20} value={roiForm.investment_horizon_years} onChange={(e) => setRoiForm({ ...roiForm, investment_horizon_years: +e.target.value })} /></div>
                </div>
                <button type="submit" className="btn-primary w-full py-3" disabled={predLoading}>
                  {predLoading ? "Calculating..." : "Calculate ROI"}
                </button>
              </form>
            </div>

            <div className="space-y-6">
              {roiResult ? (
                <>
                  <div className="grid gap-6 md:grid-cols-2">
                    <StatCard title="Total ROI" value={`${roiResult.roi_percentage.toFixed(1)}%`} icon="graph-up" color="#10B981" />
                    <StatCard title="Annual Return" value={`${roiResult.annual_return.toFixed(1)}%`} icon="currency-dollar" color="#6366F1" />
                  </div>
                  <div className="card">
                    <h3 className="mb-4 text-lg font-black text-text">Investment Profile</h3>
                    <ResponsiveContainer width="100%" height={240}>
                      <RadarChart data={radarData}>
                        <PolarGrid stroke="#E5E7EB" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: "#6B7280", fontSize: 12 }} />
                        <Radar dataKey="value" stroke="#EC4899" fill="#EC4899" fillOpacity={0.22} />
                      </RadarChart>
                    </ResponsiveContainer>
                    <div className="mt-4 rounded-xl p-4 bg-warning-soft border border-[#FEE3CB]">
                      <p className="text-sm font-bold text-warning">Recommendation</p>
                      <p className="mt-1 text-sm font-medium text-muted">{roiResult.recommendation}</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="card flex min-h-[360px] flex-col items-center justify-center text-center">
                  <i className="bi bi-graph-up text-4xl text-primary" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-black text-text">Run an ROI prediction</h3>
                  <p className="mt-2 max-w-sm text-sm font-medium text-muted">Your projected return, annual yield, risk score, and recommendation will appear here.</p>
                </div>
              )}
            </div>
          </section>
        )}

        {tab === "risk" && (
          <section className="fade-in grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {riskCards.map((risk) => (
              <div key={`${risk.city}-${risk.type}`} className="card">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <p className="font-black text-text">{risk.city} - {risk.type}</p>
                    <p className="text-sm font-medium text-muted">Investment risk assessment</p>
                  </div>
                  <span className="badge" style={{ color: RISK_COLORS[risk.level], background: `${RISK_COLORS[risk.level]}12`, borderColor: `${RISK_COLORS[risk.level]}30` }}>{risk.level}</span>
                </div>
                <div className="mb-2 flex justify-between text-xs font-bold text-muted">
                  <span>Risk Score</span>
                  <span style={{ color: RISK_COLORS[risk.level] }}>{risk.score}/100</span>
                </div>
                <div className="h-3 rounded-full bg-gray-100">
                  <div className="h-3 rounded-full" style={{ width: `${risk.score}%`, background: RISK_COLORS[risk.level] }} />
                </div>
              </div>
            ))}
          </section>
        )}

        {tab === "locations" && (
          <section className="fade-in grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {locations.map((item) => (
              <div key={`${item.city}-${item.area}`} className="card">
                <div className="mb-4 flex items-start justify-between">
                  <div>
                    <p className="flex items-center gap-2 font-black text-text"><i className="bi bi-geo-alt-fill text-primary" aria-hidden="true" />{item.area}</p>
                    <p className="text-sm font-medium text-muted">{item.city}</p>
                  </div>
                  <span className="badge badge-indigo">Grade {item.grade}</span>
                </div>
                <p className="mb-4 text-sm font-bold" style={{ color: "#EC4899" }}>{item.label}</p>
                <div className="mb-2 flex justify-between text-xs font-bold text-muted">
                  <span>Growth Potential</span>
                  <span className="text-success">{item.growth}/100</span>
                </div>
                <div className="h-3 rounded-full bg-gray-100">
                  <div className="h-3 rounded-full" style={{ width: `${item.growth}%`, background: "linear-gradient(135deg, #10B981, #6366F1)" }} />
                </div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
