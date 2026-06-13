"""
Content-based Property Recommendation Engine.
"""
from sqlalchemy.orm import Session
from app.models.property import Property
from app.models.location import Location
from sqlalchemy.orm import joinedload


def get_recommendations(db: Session, budget: float, preferred_city: str,
                         bedrooms: int, listing_type: str, family_size: int, limit: int = 10):
    # Fetch matching properties within budget range
    props = db.query(Property).options(joinedload(Property.location))        .join(Location)        .filter(
            Property.status == "available",
            Property.listing_type == listing_type,
            Property.price <= budget * 1.15,
            Property.price >= budget * 0.70,
            Location.city.ilike(f"%{preferred_city}%"),
        ).limit(50).all()

    scored = []
    for p in props:
        score = 100.0
        # Budget fit
        price_diff = abs(p.price - budget) / budget
        score -= price_diff * 40

        # Bedroom match
        bed_diff = abs(p.bedrooms - bedrooms)
        score -= bed_diff * 10

        # Family size bonus
        if family_size >= 4 and p.bedrooms >= 3:
            score += 10
        if family_size <= 2 and p.bedrooms <= 2:
            score += 10

        # Quality score bonus
        if p.location:
            score += (p.location.quality_score - 50) * 0.2

        # Amenities bonus
        if p.has_security:
            score += 3
        if p.has_gym:
            score += 2
        if p.parking:
            score += 2

        score = max(0, min(100, score))

        if p.price <= budget * 0.9:
            worth = "yes"
            reason = f"Within budget, {p.bedrooms}BHK in {p.location.area if p.location else preferred_city} — great value."
        elif p.price <= budget:
            worth = "maybe"
            reason = f"At your budget limit. Good match for family of {family_size}."
        else:
            worth = "no"
            reason = "Slightly over budget. Consider negotiating price."

        scored.append({
            "property_id": p.id,
            "score": round(score, 2),
            "is_worth_buying": worth,
            "reason": reason,
            "property": {
                "id": p.id,
                "title": p.title,
                "price": p.price,
                "property_type": p.property_type,
                "area_sqft": p.area_sqft,
                "bedrooms": p.bedrooms,
                "city": p.location.city if p.location else "",
                "area": p.location.area if p.location else "",
            }
        })

    return sorted(scored, key=lambda x: x["score"], reverse=True)[:limit]
