import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { propertyAPI, predictAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import ShapBar from "../components/common/ShapBar";
import LoadingSpinner from "../components/common/LoadingSpinner";

function fmt(n) {
  return n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : `₹${(n / 100000).toFixed(1)}L`;
}

export default function PropertyDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [predLoading, setPredLoading] = useState(false);

  useEffect(() => {
    propertyAPI.getById(id).then(setProperty).finally(()=>setLoading(false));
  }, [id]);

  const getAIPrediction = async () => {
    if(!property) return;
    setPredLoading(true);
    try {
      const r = await predictAPI.price({
        city: property.location?.city || "Hyderabad",
        area: property.location?.area || "",
        property_type: property.property_type,
        area_sqft: property.area_sqft,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        age_years: property.age_years,
        parking: property.parking,
        furnished: property.furnished,
        quality_score: property.location?.quality_score || 70,
        floors: property.floors || 1,
      });
      setPrediction(r);
    } catch(err) { alert(err); }
    finally { setPredLoading(false); }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen bg-surface-soft"><LoadingSpinner /></div>;
  if (!property) return <div className="text-center py-20 text-text">Property not found</div>;

  const valueDiff = prediction ? ((property.price - prediction.predicted_price) / prediction.predicted_price) * 100 : 0;

  return (
    <div className="min-h-screen py-6 px-4 md:px-8 bg-surface-soft">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center gap-2 text-sm">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-primary font-semibold">
            <i className="bi bi-arrow-left-short text-xl" aria-hidden="true" />
            Back
          </button>
          <Link to="/" className="text-muted text-xs hover:text-primary">Home</Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <span className="badge-cyan">{property.property_type}</span>
                <span className={property.status==="available"?"badge-green":"badge-orange"}>{property.status}</span>
              </div>
              <h1 className="text-3xl font-black text-text mb-2">{property.title}</h1>
              {property.location && (
                <p className="flex items-center gap-2 text-sm text-muted mb-4">
                  <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                  {property.location.area}, {property.location.city}
                </p>
              )}
              <p className="text-4xl font-black text-primary mb-4">{fmt(property.price)}</p>
              {property.price_per_sqft && <p className="text-sm text-muted mb-4">₹{property.price_per_sqft}/sqft</p>}

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { icon: "house-fill", val: `${property.bedrooms} BHK`, label: "Bedrooms" },
                  { icon: "droplet-half", val: `${property.bathrooms} Bath`, label: "Bathrooms" },
                  { icon: "arrows-fullscreen", val: `${property.area_sqft} sqft`, label: "Area" },
                ].map(({ icon, val, label }, i) => (
                  <div key={i} className="p-3 rounded-lg text-center bg-surface-soft border border-border">
                    <i className={`bi bi-${icon} text-xl text-primary mb-2`} aria-hidden="true" />
                    <p className="text-sm font-semibold text-text">{val}</p>
                    <p className="text-xs text-muted">{label}</p>
                  </div>
                ))}
              </div>

              {property.description && <p className="text-sm text-muted">{property.description}</p>}
            </div>

            {/* Amenities */}
            <div className="card p-5">
              <h3 className="font-semibold text-text mb-3">Details & Amenities</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[
                  ["Age", `${property.age_years} years`],
                  ["Furnished", property.furnished],
                  ["Floors", property.floors],
                  ["Listing", property.listing_type],
                  ["Parking", property.parking ? "Yes" : "No"],
                ].map(([k, v], i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted">{k}</span>
                    <span className="text-text capitalize">{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {[property.has_gym && "Gym", property.has_pool && "Pool", property.has_garden && "Garden", property.has_security && "Security", property.parking && "Parking"].filter(Boolean).map((a, i) => (
                  <span key={i} className="badge badge-primary">{a}</span>
                ))}
              </div>
            </div>
          </div>

          {/* AI Side panel */}
          <div className="space-y-4">
            {property.location && (
              <div className="card p-5">
                <h3 className="font-semibold text-text mb-3">Location Quality Score</h3>
                <div className="relative flex items-center justify-center mb-3">
                  <div className="w-24 h-24 rounded-full grid place-items-center bg-surface-soft">
                    <div className="w-20 h-20 rounded-full grid place-items-center bg-surface border border-border">
                      <span className="text-xl font-black text-primary">{property.location.quality_score}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-xs">
                  {[
                    ["Schools", property.location.school_score],
                    ["Hospitals", property.location.hospital_score],
                    ["Safety", property.location.safety_score],
                    ["Transport", property.location.transport_score],
                  ].map(([k, v], i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1 text-xs text-muted">
                        <span>{k}</span>
                        <span>{v}/10</span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-soft">
                        <div className="h-2 rounded-full" style={{ width: `${v * 10}%`, background: "var(--color-primary)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button onClick={getAIPrediction} className="btn-primary w-full py-3 flex items-center justify-center gap-2" disabled={predLoading}>
              <i className="bi bi-graph-up" aria-hidden="true" />
              {predLoading ? "Analyzing..." : "Get AI Price Analysis"}
            </button>

            {prediction && (
              <div className="card p-5">
                <p className="text-xs text-muted mb-1">AI Fair Value</p>
                <p className="text-2xl font-black text-primary mb-2">{fmt(prediction.predicted_price)}</p>
                <div className="flex items-center gap-2 mb-3 text-sm">
                  <span className={valueDiff > 5 ? "text-accent" : valueDiff < -5 ? "text-primary" : "text-muted"}>
                    {valueDiff > 5
                      ? `⚠ Listed ${valueDiff.toFixed(1)}% above fair value`
                      : valueDiff < -5
                        ? `✓ Listed ${Math.abs(valueDiff).toFixed(1)}% below fair value — good deal!`
                        : `✓ Fairly priced`}
                  </span>
                </div>
                <div className="text-xs space-y-2 text-muted">
                  <div className="flex justify-between"><span>Confidence</span><span className="text-text">{prediction.confidence_score}%</span></div>
                  <div className="flex justify-between"><span>6M Forecast</span><span className="text-primary">{fmt(prediction.price_6m)}</span></div>
                  <div className="flex justify-between"><span>1Y Forecast</span><span className="text-primary">{fmt(prediction.price_1y)}</span></div>
                </div>
              </div>
            )}

            {prediction && <ShapBar explanations={prediction.explanations} />}
          </div>
        </div>
      </div>
    </div>
  );
}
