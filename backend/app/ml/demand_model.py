"""
Property Demand Prediction using Random Forest.
Falls back to rule-based logic if model not trained.
"""
import numpy as np
import os

MODEL_PATH = os.path.join(os.path.dirname(__file__), "saved_models", "demand_model.pkl")

HIGH_DEMAND_CITIES = ["mumbai", "bangalore", "delhi", "gurugram", "hyderabad", "pune"]
HIGH_DEMAND_TYPES = ["2BHK", "3BHK"]


def predict_demand(city: str, property_type: str, price: float, area_sqft: float,
                   bedrooms: int, quality_score: float, transport_score: float,
                   school_score: float):
    try:
        import joblib
        model = joblib.load(MODEL_PATH)
        features = np.array([[quality_score, price / area_sqft,
                               school_score, transport_score]])
        level = model.predict(features)[0]
        proba = model.predict_proba(features)[0]
        classes = model.classes_.tolist()
        probs = {classes[i]: float(proba[i]) for i in range(len(classes))}
    except Exception:
        # Rule-based fallback
        score = 0
        if city.lower() in HIGH_DEMAND_CITIES:
            score += 3
        if property_type in HIGH_DEMAND_TYPES:
            score += 2
        if quality_score >= 70:
            score += 2
        if transport_score >= 7:
            score += 2
        price_per_sqft = price / area_sqft
        if price_per_sqft < 8000:
            score += 2

        if score >= 7:
            level = "high"
            probs = {"low": 0.10, "medium": 0.25, "high": 0.65}
        elif score >= 4:
            level = "medium"
            probs = {"low": 0.20, "medium": 0.55, "high": 0.25}
        else:
            level = "low"
            probs = {"low": 0.60, "medium": 0.30, "high": 0.10}

    ttl_map = {"low": 180, "medium": 75, "high": 25}
    time_to_sell = ttl_map.get(level, 90)

    # Optimal price suggestion
    if level == "high":
        optimal = round(price * 1.05, 2)
        advice = "High demand area — you can price 5% above market value."
    elif level == "medium":
        optimal = round(price * 1.0, 2)
        advice = "Moderate demand — list at market price for faster sale."
    else:
        optimal = round(price * 0.92, 2)
        advice = "Low demand area — consider pricing 8% below market for faster sale."

    return {
        "demand_level": level,
        "probability_low": round(probs.get("low", 0.2), 3),
        "probability_medium": round(probs.get("medium", 0.5), 3),
        "probability_high": round(probs.get("high", 0.3), 3),
        "time_to_sell_days": time_to_sell,
        "optimal_price": optimal,
        "pricing_advice": advice,
    }
