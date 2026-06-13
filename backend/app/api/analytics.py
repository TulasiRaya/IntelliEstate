from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.services.analytics_service import get_dashboard_stats, get_price_trends, get_demand_trends
from app.core.dependencies import get_current_user
from app.models.user import User

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/stats")
def stats(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_dashboard_stats(db)


@router.get("/price-trends")
def price_trends(city: Optional[str] = Query(None), db: Session = Depends(get_db),
                 current_user: User = Depends(get_current_user)):
    return get_price_trends(db, city)


@router.get("/demand-trends")
def demand_trends(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_demand_trends(db)
