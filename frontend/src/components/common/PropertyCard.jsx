import { Link } from "react-router-dom";

function fmt(n) {
  if (!Number.isFinite(Number(n))) return "-";
  if (n >= 10000000) return `Rs ${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `Rs ${(n / 100000).toFixed(1)}L`;
  return `Rs ${Number(n).toLocaleString("en-IN")}`;
}

export default function PropertyCard({ property, onSave, saved }) {
  const { id, title, price, property_type, area_sqft, bedrooms, bathrooms, location, status } = property;
  const statusClass = status === "available" ? "badge badge-status-available" : "badge badge-status-unavailable";

  return (
    <div className="card property-card p-6">
      <div className="flex items-start justify-between gap-3 mb-5 property-card-header">
        <span className="badge badge-primary uppercase tracking-[0.08em] inline-flex items-center gap-2">
          <i className="bi bi-building" aria-hidden="true" />
          {property_type}
        </span>
        <span className={`${statusClass} uppercase tracking-[0.08em] inline-flex items-center gap-2`}>
          <i className={status === "available" ? "bi bi-check-circle-fill" : "bi bi-x-circle-fill"} aria-hidden="true" />
          {status}
        </span>
      </div>

      <Link to={`/property/${id}`}>
        <h3 className="font-bold text-xl mb-3 line-clamp-2 transition-colors hover:text-primary text-text">{title}</h3>
      </Link>

      {location && (
        <p className="text-sm flex items-center gap-2 mb-4 text-muted">
          <i className="bi bi-geo-alt icon-md text-primary" aria-hidden="true" />
          <span>{location.area}, {location.city}</span>
        </p>
      )}

      <p className="property-card-price mb-6">{fmt(price)}</p>

      <div className="grid grid-cols-3 gap-3 mb-6 property-card-meta">
        <div className="flex flex-col gap-2 p-3 rounded-2xl bg-surface-soft text-muted">
          <div className="inline-flex items-center gap-2 text-primary">
            <i className="bi bi-house-door-fill icon-md" aria-hidden="true" />
            <span className="text-sm font-bold text-text">{bedrooms}</span>
          </div>
          <span className="text-[0.75rem] font-normal uppercase tracking-[0.15em]">Beds</span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-2xl bg-surface-soft text-muted">
          <div className="inline-flex items-center gap-2 text-primary">
            <i className="bi bi-droplet icon-md" aria-hidden="true" />
            <span className="text-sm font-bold text-text">{bathrooms}</span>
          </div>
          <span className="text-[0.75rem] font-normal uppercase tracking-[0.15em]">Baths</span>
        </div>
        <div className="flex flex-col gap-2 p-3 rounded-2xl bg-surface-soft text-muted">
          <div className="inline-flex items-center gap-2 text-primary">
            <i className="bi bi-arrows-fullscreen icon-md" aria-hidden="true" />
            <span className="text-sm font-bold text-text">{area_sqft} sqft</span>
          </div>
          <span className="text-[0.75rem] font-normal uppercase tracking-[0.15em]">Area</span>
        </div>
      </div>

      <div className="flex items-center gap-3 property-card-action-group">
        <Link to={`/property/${id}`} className="btn-primary btn-block inline-flex items-center justify-center gap-2">
          View Details
          <i className="bi bi-arrow-right-short text-lg" aria-hidden="true" />
        </Link>
        {onSave && (
          <button
            onClick={() => onSave(id)}
            className={`btn-outline btn-icon ${saved ? "saved" : ""}`}
            aria-label={saved ? "Remove saved property" : "Save property"}
          >
            <i className={`bi bi-heart${saved ? "-fill" : ""} icon-md`} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
