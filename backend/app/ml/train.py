"""
Model training script — run once to train and save models.
Usage: python -m app.ml.train
"""
import pandas as pd
import numpy as np
import os
import joblib

SAVE_DIR = os.path.join(os.path.dirname(__file__), "saved_models")
os.makedirs(SAVE_DIR, exist_ok=True)


def generate_synthetic_data(n=2000):
    """Generate synthetic real estate data for training."""
    np.random.seed(42)
    cities = ["mumbai", "bangalore", "hyderabad", "delhi", "pune", "chennai"]
    types = ["1BHK", "2BHK", "3BHK", "Villa", "Commercial"]

    city_base = {"mumbai": 18000, "bangalore": 12000, "hyderabad": 9000,
                 "delhi": 14000, "pune": 9500, "chennai": 10000}
    type_mult = {"1BHK": 0.85, "2BHK": 1.0, "3BHK": 1.15, "Villa": 1.5, "Commercial": 1.3}

    rows = []
    for _ in range(n):
        city = np.random.choice(cities)
        ptype = np.random.choice(types)
        sqft = np.random.uniform(400, 4000)
        beds = np.random.randint(1, 5)
        baths = np.random.randint(1, 4)
        age = np.random.randint(0, 30)
        quality = np.random.uniform(30, 95)
        transport = np.random.uniform(2, 10)
        school = np.random.uniform(2, 10)

        price = city_base[city] * sqft * type_mult[ptype]
        price *= (1 - age * 0.008)
        price *= (1 + (quality - 50) / 500)
        price *= np.random.uniform(0.92, 1.08)

        # Demand label
        score = (5 if city in ["mumbai", "bangalore"] else 2) +                 (3 if ptype in ["2BHK", "3BHK"] else 0) +                 (2 if quality > 70 else 0) + (2 if transport > 7 else 0)
        demand = "high" if score >= 8 else ("medium" if score >= 4 else "low")

        rows.append([list(cities).index(city), list(types).index(ptype),
                     sqft, beds, baths, age, quality, int(np.random.random() > 0.5), 1,
                     price, demand, quality, price / sqft, school, transport])

    cols = ["city_enc", "type_enc", "area_sqft", "bedrooms", "bathrooms",
            "age_years", "quality_score", "parking", "floors",
            "price", "demand_level", "quality", "price_per_sqft", "school_score", "transport_score"]
    return pd.DataFrame(rows, columns=cols)


def train_price_model(df):
    from xgboost import XGBRegressor
    from sklearn.model_selection import train_test_split

    features = ["city_enc", "type_enc", "area_sqft", "bedrooms", "bathrooms",
                "age_years", "quality_score", "parking", "floors"]
    X, y = df[features], df["price"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    model = XGBRegressor(n_estimators=300, learning_rate=0.05, max_depth=6, random_state=42)
    model.fit(X_train, y_train)
    score = model.score(X_test, y_test)
    print(f"  Price model R² = {score:.4f}")
    joblib.dump(model, os.path.join(SAVE_DIR, "price_model.pkl"))
    return model


def train_demand_model(df):
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.model_selection import train_test_split

    features = ["quality_score", "price_per_sqft", "school_score", "transport_score"]
    X, y = df[features], df["demand_level"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    model = RandomForestClassifier(n_estimators=200, random_state=42)
    model.fit(X_train, y_train)
    score = model.score(X_test, y_test)
    print(f"  Demand model accuracy = {score:.4f}")
    joblib.dump(model, os.path.join(SAVE_DIR, "demand_model.pkl"))
    return model


if __name__ == "__main__":
    print("Generating synthetic dataset...")
    df = generate_synthetic_data(2000)
    print("Training price model...")
    train_price_model(df)
    print("Training demand model...")
    train_demand_model(df)
    print("All models saved to saved_models/")
