from pydantic import BaseModel
from typing import Optional, List, Any


class PricePredictRequest(BaseModel):
    city: str
    area: str = ""
    property_type: str
    area_sqft: float
    bedrooms: int
    bathrooms: int
    age_years: int = 0
    parking: bool = False
    furnished: str = "unfurnished"
    quality_score: float = 50.0
    floors: int = 1


class SHAPItem(BaseModel):
    feature: str
    impact: float
    direction: str
    value: Any


class PricePredictResponse(BaseModel):
    predicted_price: float
    confidence_score: float
    price_per_sqft: float
    price_range_low: float
    price_range_high: float
    price_6m: float
    price_1y: float
    price_5y: float
    explanations: List[SHAPItem]


class DemandPredictRequest(BaseModel):
    city: str
    property_type: str
    price: float
    area_sqft: float
    bedrooms: int
    quality_score: float = 50.0
    transport_score: float = 5.0
    school_score: float = 5.0


class DemandPredictResponse(BaseModel):
    demand_level: str
    probability_low: float
    probability_medium: float
    probability_high: float
    time_to_sell_days: int
    optimal_price: float
    pricing_advice: str


class ROIRequest(BaseModel):
    investment_amount: float
    city: str
    property_type: str
    area_sqft: float
    quality_score: float = 50.0
    investment_horizon_years: int = 5


class ROIResponse(BaseModel):
    roi_percentage: float
    total_return: float
    annual_return: float
    risk_level: str
    risk_score: float
    growth_potential: str
    recommendation: str


class RecommendationRequest(BaseModel):
    budget: float
    preferred_city: str
    bedrooms: int = 2
    listing_type: str = "sale"
    family_size: int = 3


class RecommendationResponse(BaseModel):
    property_id: int
    score: float
    is_worth_buying: str
    reason: str
