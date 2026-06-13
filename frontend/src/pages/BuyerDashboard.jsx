import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import StatCard from "../components/common/StatCard";
import PropertyCard from "../components/common/PropertyCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { chartTooltipStyle } from "../components/common/chartStyles";
import { propertyAPI, predictAPI, analyticsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

function fmt(n) { return n >= 10000000 ? `Rs ${(n/10000000).toFixed(2)}Cr` : `Rs ${(n/100000).toFixed(1)}L`; }

const CITIES = ["Hyderabad","Bangalore","Mumbai","Pune","Chennai","Delhi","Noida","Gurugram"];
const TYPES  = ["1BHK","2BHK","3BHK","4BHK","Villa","Commercial"];

export default function BuyerDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setTab(params.get("tab") || "overview");
  }, [location.search]);

  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predResult, setPredResult] = useState(null);
  const [predLoading, setPredLoading] = useState(false);
  const [saved, setSaved] = useState([]);

  const [predForm, setPredForm] = useState({ city:"Hyderabad", property_type:"2BHK", area_sqft:1200, bedrooms:2, bathrooms:2, age_years:0 });
  const [search, setSearch] = useState({ city:"", property_type:"", min_price:"", max_price:"", bedrooms:"" });

  useEffect(() => {
    Promise.all([
      propertyAPI.getAll({ status:"available", limit:20 }),
      analyticsAPI.stats(),
    ]).then(([props, st]) => {
      setProperties(props); setStats(st);
    }).finally(() => setLoading(false));
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(search).filter(([,v])=>v));
      const res = await propertyAPI.getAll({ ...params, status:"available" });
      setProperties(res);
    } finally { setLoading(false); }
  };

  const handlePredict = async (e) => {
    e.preventDefault();
    setPredLoading(true);
    try {
      const r = await predictAPI.price(predForm);
      setPredResult(r);
    }
    catch(err) { alert(err); }
    finally { setPredLoading(false); }
  };

  const toggleSave = (id) => setSaved(s => s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const trendData = predResult ? [
    { label: "Now", price: predResult.predicted_price / 100000 },
    { label: "6M", price: predResult.price_6m / 100000 },
    { label: "1 Year", price: predResult.price_1y / 100000 },
    { label: "5 Year", price: predResult.price_5y / 100000 },
  ] : [];

  return (
    <div className="flex min-h-screen bg-surface-soft">
      <aside className="w-64 flex-shrink-0 p-6 border-r-2 bg-surface border-border fixed left-0 top-0 h-screen overflow-y-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm text-white bg-brand-gradient">IE</div>
          <div>
            <p className="font-black text-lg text-text">IntelliEstate</p>
            <p className="text-xs font-semibold text-primary">Buyer Portal</p>
          </div>
        </div>

        <nav className="space-y-3 mb-8">
          {["overview", "search", "predict", "saved"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className="w-full text-left px-4 py-3 rounded-lg font-semibold text-sm transition-all capitalize"
              style={{
                background: tab === t ? "#E0E7FF" : "transparent",
                color: tab === t ? "#6366F1" : "#6B7280",
              }}>
              {t === "overview" && "Overview"}
              {t === "search" && "Search"}
              {t === "predict" && "Predict Price"}
              {t === "saved" && "Saved"}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t-2 border-border">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg mb-4">
            <p className="font-bold text-text">{user?.name}</p>
            <p className="text-xs text-muted">{user?.email}</p>
            <p className="text-xs font-semibold mt-2 px-2 py-1 rounded-full inline-block bg-primary-soft text-primary">Buyer</p>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all bg-red-100 text-red-700 border border-red-200">
            <i className="bi bi-box-arrow-right text-base" aria-hidden="true" />
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8 overflow-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 text-text">Buyer Dashboard</h1>
          <p className="text-lg text-muted">Welcome back, <span className="font-bold text-primary">{user?.name}</span>!</p>
        </div>

        {tab === "overview" && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard title="Available Properties" value={stats?.available_properties??"-"} icon="house-fill" color="#6366F1" />
              <StatCard title="Avg. Market Price" value={stats ? fmt(stats.average_price) : "-"} icon="currency-rupee" color="#F59E0B" />
              <StatCard title="Total Properties" value={stats?.total_properties??"-"} icon="star-fill" color="#10B981" />
              <StatCard title="Properties Saved" value={saved.length} icon="bookmark-fill" color="#EC4899" />
            </div>

            {loading ? <LoadingSpinner /> : (
              <div>
                <h2 className="text-2xl font-black mb-6 text-text">Latest Listings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {properties.slice(0,6).map(p => <PropertyCard key={p.id} property={p} onSave={toggleSave} saved={saved.includes(p.id)} />)}
                </div>
              </div>
            )}
          </>
        )}

        {tab === "search" && (
          <div>
            <div className="p-6 rounded-2xl mb-8 bg-surface shadow-lg border border-border">
              <h2 className="text-2xl font-black mb-6 text-text">Search Properties</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
                <div><label>City</label><select value={search.city} onChange={e=>setSearch({...search,city:e.target.value})}><option value="">All Cities</option>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
                <div><label>Type</label><select value={search.property_type} onChange={e=>setSearch({...search,property_type:e.target.value})}><option value="">All Types</option>{TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
                <div><label>Min Price (Rs)</label><input type="number" value={search.min_price} onChange={e=>setSearch({...search,min_price:e.target.value})} placeholder="2000000" /></div>
                <div><label>Max Price (Rs)</label><input type="number" value={search.max_price} onChange={e=>setSearch({...search,max_price:e.target.value})} placeholder="10000000" /></div>
                <div><label>Bedrooms</label><select value={search.bedrooms} onChange={e=>setSearch({...search,bedrooms:e.target.value})}><option value="">Any</option>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></div>
              </div>
              <button onClick={handleSearch} className="btn-primary">
                <i className="bi bi-search text-base" aria-hidden="true" />
                Search
              </button>
            </div>

            {loading ? <LoadingSpinner /> : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(p => <PropertyCard key={p.id} property={p} onSave={toggleSave} saved={saved.includes(p.id)} />)}
              </div>
            )}
          </div>
        )}

        {tab === "predict" && (
          <div className="p-6 rounded-2xl bg-surface shadow-lg border border-border">
            <h2 className="text-2xl font-black mb-6 text-text">Price Prediction</h2>
            <form onSubmit={handlePredict} className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div><label>City</label><select value={predForm.city} onChange={e=>setPredForm({...predForm,city:e.target.value})}>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
              <div><label>Type</label><select value={predForm.property_type} onChange={e=>setPredForm({...predForm,property_type:e.target.value})}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label>Area (sqft)</label><input type="number" value={predForm.area_sqft} onChange={e=>setPredForm({...predForm,area_sqft:Number(e.target.value)})} /></div>
              <div><label>Bedrooms</label><input type="number" value={predForm.bedrooms} onChange={e=>setPredForm({...predForm,bedrooms:Number(e.target.value)})} /></div>
              <div><label>Bathrooms</label><input type="number" value={predForm.bathrooms} onChange={e=>setPredForm({...predForm,bathrooms:Number(e.target.value)})} /></div>
              <div><label>Age (years)</label><input type="number" value={predForm.age_years} onChange={e=>setPredForm({...predForm,age_years:Number(e.target.value)})} /></div>
              <button type="submit" disabled={predLoading} className="col-span-full btn-primary">
                {predLoading ? "Predicting..." : "Predict Price"}
              </button>
            </form>

            {predResult && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-success-soft border-2 border-[#06B6D4]">
                  <h3 className="font-black text-lg mb-4 text-success">Prediction</h3>
                  <p className="text-2xl font-black mb-2 text-success">{fmt(predResult.predicted_price)}</p>
                  <p className="text-sm text-success">Confidence: {(predResult.confidence*100).toFixed(1)}%</p>
                </div>
                <div className="p-6 rounded-2xl bg-surface shadow-sm border border-border">
                  <h3 className="font-black text-lg mb-4 text-text">Price Trend</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="label" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip contentStyle={chartTooltipStyle} />
                      <Line type="monotone" dataKey="price" stroke="#6366F1" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        )}

        {tab === "saved" && (
          <div>
            <h2 className="text-2xl font-black mb-6 text-text">Saved Properties ({saved.length})</h2>
            {saved.length === 0 ? (
              <div className="p-12 text-center rounded-2xl bg-surface border-2 border-dashed border-border">
                <p className="text-lg text-muted">No saved properties yet. Start exploring.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.filter(p => saved.includes(p.id)).map(p => <PropertyCard key={p.id} property={p} onSave={toggleSave} saved={true} />)}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
