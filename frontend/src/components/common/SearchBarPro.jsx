import { useState } from "react";

export default function SearchBarPro({ onSearch }) {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ location, propertyType, priceRange });
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="glass p-4 rounded-3xl border border-theme bg-surface">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-soft border border-theme">
            <i className="bi bi-geo-alt icon-xl icon-primary" aria-hidden="true" />
            <input
              type="text"
              placeholder="Enter city, area or landmark..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent outline-none text-sm text-text"
            />
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-soft border border-theme">
            <i className="bi bi-house-door icon-xl icon-primary" aria-hidden="true" />
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="outline-none bg-transparent text-sm text-text cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="land">Land</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-soft border border-theme">
            <i className="bi bi-currency-rupee icon-xl icon-primary" aria-hidden="true" />
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="outline-none bg-transparent text-sm text-text cursor-pointer"
            >
              <option value="all">Any Price</option>
              <option value="0-50">₹0 - ₹50L</option>
              <option value="50-100">₹50L - ₹1Cr</option>
              <option value="100-200">₹1Cr - ₹2Cr</option>
              <option value="200+">₹2Cr+</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 rounded-2xl flex items-center justify-center gap-2 border border-theme text-primary"
          >
            <i className="bi bi-sliders icon-md" aria-hidden="true" />
            <span className="text-sm font-semibold hidden md:inline">Filters</span>
          </button>

          <button
            type="submit"
            className="btn-primary flex items-center justify-center gap-2"
          >
            <i className="bi bi-search icon-md" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>
      </form>

      {showFilters && (
        <div className="glass mt-3 p-4 rounded-3xl border border-theme bg-surface">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-muted-strong mb-2">Bedrooms</label>
              <select className="w-full px-3 py-2 rounded-2xl border border-theme bg-surface text-text text-sm">
                <option>Any</option>
                <option>1</option>
                <option>2</option>
                <option>3</option>
                <option>4+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-muted-strong mb-2">Area (sqft)</label>
              <input type="range" className="w-full" min="500" max="5000" step="100" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-muted-strong mb-2">Age of Property</label>
              <select className="w-full px-3 py-2 rounded-2xl border border-theme bg-surface text-text text-sm">
                <option>Any</option>
                <option>New (0-1 years)</option>
                <option>Recent (1-5 years)</option>
                <option>Established (5-10 years)</option>
                <option>Older (10+ years)</option>
              </select>
            </div>
          </div>
          <button className="mt-4 btn-primary w-full" type="button">
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
}
