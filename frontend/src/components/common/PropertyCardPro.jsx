import { useState } from "react";

export default function PropertyCardPro({ property }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="group cursor-pointer overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl bg-[#0F2044] border border-[#0A334F]">
      <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-[#071525] to-[#0C2D4D]">
        {property.image ? (
          <img src={property.image} alt={property.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-[#7DD3FC]">No Image</span>
          </div>
        )}

        <div className="absolute top-3 left-3 flex gap-2">
          {property.featured && (
            <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r from-primary to-accent">Featured</span>
          )}
          {property.isNew && (
            <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-primary">New</span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white" onClick={() => setIsFavorite(!isFavorite)}>
            <i className={`bi bi-heart${isFavorite ? "-fill" : ""} icon-md`} aria-hidden="true" />
          </button>
          <button className="w-9 h-9 rounded-full flex items-center justify-center bg-white/10 text-white">
            <i className="bi bi-share-fill icon-md" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <p className="text-2xl md:text-3xl font-black text-white">₹{property.price?.toLocaleString() || "N/A"}</p>
        </div>
      </div>

      <div className="p-4 md:p-5 bg-[#071525] text-white">
        <h3 className="font-bold mb-2 line-clamp-2 text-lg">{property.name}</h3>

        <div className="flex items-start gap-2 mb-4 text-sm text-[#A5B4FC]">
          <i className="bi bi-geo-alt icon-md text-primary mt-1" aria-hidden="true" />
          <p className="line-clamp-2">{property.location}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-white/10 text-center text-sm text-[#A5B4FC]">
          <div>
            <p className="font-bold text-white">{property.beds || "—"}</p>
            <p className="text-xs">Bedrooms</p>
          </div>
          <div>
            <p className="font-bold text-white">{property.baths || "—"}</p>
            <p className="text-xs">Bathrooms</p>
          </div>
          <div>
            <p className="font-bold text-white">{property.sqft || "—"} sqft</p>
            <p className="text-xs">Area</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          {property.prediction && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/10 text-[#D1D5DB]">
              <i className="bi bi-lightning-fill icon-md text-accent" aria-hidden="true" />
              <span className="text-xs">Predicted: ₹{property.prediction?.toLocaleString()}</span>
            </div>
          )}
          {property.roi && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/10 text-[#D1D5DB]">
              <i className="bi bi-graph-up icon-md text-primary" aria-hidden="true" />
              <span className="text-xs">ROI: {property.roi}%</span>
            </div>
          )}
        </div>

        <button className="w-full py-2.5 rounded-lg font-semibold text-sm transition-all bg-primary text-white">
          View Details
        </button>
      </div>
    </div>
  );
}
