"""
ROI and Investment Risk Prediction.
"""

CITY_GROWTH = {
    "mumbai": 0.11, "bangalore": 0.13, "delhi": 0.10, "gurugram": 0.12,
    "hyderabad": 0.14, "pune": 0.12, "chennai": 0.10, "noida": 0.09,
    "kolkata": 0.08, "ahmedabad": 0.09,
}

TYPE_GROWTH = {
    "1BHK": 0.09, "2BHK": 0.11, "3BHK": 0.10, "4BHK": 0.09,
    "Villa": 0.12, "Commercial": 0.13, "Plot": 0.15,
}


def predict_roi(investment_amount: float, city: str, property_type: str,
                area_sqft: float, quality_score: float, years: int = 5):
    base_growth = CITY_GROWTH.get(city.lower(), 0.09)
    type_growth = TYPE_GROWTH.get(property_type, 0.10)
    quality_boost = (quality_score - 50) / 1000

    annual_growth = (base_growth + type_growth) / 2 + quality_boost
    total_return = investment_amount * ((1 + annual_growth) ** years)
    roi_pct = ((total_return - investment_amount) / investment_amount) * 100

    # Risk assessment
    risk_score = 50.0
    if city.lower() in ["mumbai", "delhi"]:
        risk_score += 10  # high price = higher risk
    if quality_score < 40:
        risk_score += 15
    if years < 3:
        risk_score += 10
    if property_type == "Plot":
        risk_score -= 5
    risk_score = min(max(risk_score, 10), 95)

    if risk_score < 40:
        risk_level, growth_potential, rec = "low", "high", "Excellent investment opportunity with stable returns."
    elif risk_score < 65:
        risk_level, growth_potential, rec = "medium", "moderate", "Good investment with balanced risk-return profile."
    else:
        risk_level, growth_potential, rec = "high", "low", "High risk investment. Proceed with thorough due diligence."

    return {
        "roi_percentage": round(roi_pct, 2),
        "total_return": round(total_return, 2),
        "annual_return": round(annual_growth * 100, 2),
        "risk_level": risk_level,
        "risk_score": round(risk_score, 1),
        "growth_potential": growth_potential,
        "recommendation": rec,
    }
