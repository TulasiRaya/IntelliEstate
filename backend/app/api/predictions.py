from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.prediction import (
    PricePredictRequest, PricePredictResponse,
    DemandPredictRequest, DemandPredictResponse,
    ROIRequest, ROIResponse,
    RecommendationRequest,
)
from app.ml.price_model import predict_price
from app.ml.demand_model import predict_demand
from app.ml.roi_model import predict_roi
from app.ml.recommendation_engine import get_recommendations
from app.core.dependencies import get_current_user
from app.models.user import User
from typing import List

router = APIRouter(prefix="/predict", tags=["Predictions"])


@router.post("/price", response_model=PricePredictResponse)
def price_prediction(req: PricePredictRequest, current_user: User = Depends(get_current_user)):
    result = predict_price(
        city=req.city, property_type=req.property_type,
        area_sqft=req.area_sqft, bedrooms=req.bedrooms,
        bathrooms=req.bathrooms, age_years=req.age_years,
        quality_score=req.quality_score, parking=req.parking,
        furnished=req.furnished, floors=req.floors,
    )
    return PricePredictResponse(**result)


@router.post("/demand", response_model=DemandPredictResponse)
def demand_prediction(req: DemandPredictRequest, current_user: User = Depends(get_current_user)):
    result = predict_demand(
        city=req.city, property_type=req.property_type,
        price=req.price, area_sqft=req.area_sqft,
        bedrooms=req.bedrooms, quality_score=req.quality_score,
        transport_score=req.transport_score, school_score=req.school_score,
    )
    return DemandPredictResponse(**result)


@router.post("/roi", response_model=ROIResponse)
def roi_prediction(req: ROIRequest, current_user: User = Depends(get_current_user)):
    result = predict_roi(
        investment_amount=req.investment_amount, city=req.city,
        property_type=req.property_type, area_sqft=req.area_sqft,
        quality_score=req.quality_score, years=req.investment_horizon_years,
    )
    return ROIResponse(**result)


@router.post("/recommend")
def recommendations(req: RecommendationRequest, db: Session = Depends(get_db),
                    current_user: User = Depends(get_current_user)):
    return get_recommendations(
        db=db, budget=req.budget, preferred_city=req.preferred_city,
        bedrooms=req.bedrooms, listing_type=req.listing_type,
        family_size=req.family_size,
    )
