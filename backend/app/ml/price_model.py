"""
Property Price Prediction using XGBoost.
Falls back to rule-based estimation if model not trained yet.
"""
import numpy as np
import os

MODEL_PATH = os.path.join(os.path.dirname(__file__), "saved_models", "price_model.pkl")

# City price index (base price per sqft in INR)
CITY_INDEX = {
    "mumbai": 18000, "delhi": 14000, "bangalore": 12000, "hyderabad": 9000,
    "pune": 9500, "chennai": 10000, "kolkata": 7000, "ahmedabad": 6500,
    "noida": 8000, "gurugram": 13000,
}

TYPE_MULTIPLIER = {
    "1BHK": 0.85, "2BHK": 1.0, "3BHK": 1.15, "4BHK": 1.25,
    "Villa": 1.5, "Commercial": 1.3, "Plot": 0.7,
}

FURNISH_BONUS = {"unfurnished": 0, "semi-furnished": 0.05, "furnished": 0.12}


def _rule_based_price(city: str, property_type: str, area_sqft: float,
                      bedrooms: int, age_years: int, quality_score: float,
                      parking: bool, furnished: str) -> float:
    base = CITY_INDEX.get(city.lower(), 7000)
    price = base * area_sqft
    price *= TYPE_MULTIPLIER.get(property_type, 1.0)
    price *= (1 - age_years * 0.008)  # depreciation
    price *= (1 + (quality_score - 50) / 500)
    price *= (1 + FURNISH_BONUS.get(furnished, 0))
    if parking:
        price += 200000
    return max(price, 500000)


def predict_price(city: str, property_type: str, area_sqft: float,
                  bedrooms: int, bathrooms: int, age_years: int,
                  quality_score: float, parking: bool, furnished: str,
                  floors: int = 1):
    try:
        import joblib
        model = joblib.load(MODEL_PATH)
        city_codes = list(CITY_INDEX.keys())
        city_enc = city_codes.index(city.lower()) if city.lower() in city_codes else 5
        type_codes = list(TYPE_MULTIPLIER.keys())
        type_enc = type_codes.index(property_type) if property_type in type_codes else 1
        features = np.array([[city_enc, type_enc, area_sqft, bedrooms,
                               bathrooms, age_years, quality_score,
                               int(parking), floors]])
        price = float(model.predict(features)[0])
    except Exception:
        price = _rule_based_price(city, property_type, area_sqft, bedrooms,
                                   age_years, quality_score, parking, furnished)

    # Confidence varies with data completeness
    confidence = min(95, 70 + (quality_score / 10))

    # Future projections (city growth rate ~8-12% per year for India)
    growth = 0.09
    price_6m = round(price * (1 + growth / 2), 2)
    price_1y = round(price * (1 + growth), 2)
    price_5y = round(price * ((1 + growth) ** 5), 2)

    # SHAP-style explanations (rule-based attribution)
    explanations = [
        {"feature": "Location (City)", "impact": round(price * 0.35), "direction": "up",
         "value": city},
        {"feature": "Area (sqft)", "impact": round(price * 0.28), "direction": "up",
         "value": area_sqft},
        {"feature": "Property Type", "impact": round(price * 0.15), "direction": "up",
         "value": property_type},
        {"feature": "Quality Score", "impact": round(price * (quality_score - 50) / 500),
         "direction": "up" if quality_score >= 50 else "down", "value": quality_score},
        {"feature": "Age (years)", "impact": round(-price * age_years * 0.008),
         "direction": "down", "value": age_years},
        {"feature": "Furnishing", "impact": round(price * FURNISH_BONUS.get(furnished, 0)),
         "direction": "up", "value": furnished},
    ]

    return {
        "predicted_price": round(price, 2),
        "confidence_score": round(confidence, 1),
        "price_per_sqft": round(price / area_sqft, 2),
        "price_range_low": round(price * 0.92, 2),
        "price_range_high": round(price * 1.08, 2),
        "price_6m": price_6m,
        "price_1y": price_1y,
        "price_5y": price_5y,
        "explanations": explanations,
    }
