from sqlalchemy.orm import Session
from sqlalchemy import func
from app.models.property import Property
from app.models.user import User
from app.models.predictions import PropertyPrediction, DemandPrediction, Investment, AnalyticsLog
from app.models.location import Location


def get_dashboard_stats(db: Session):
    total_properties = db.query(Property).count()
    total_users = db.query(User).count()
    total_predictions = db.query(PropertyPrediction).count()
    available = db.query(Property).filter(Property.status == "available").count()
    sold = db.query(Property).filter(Property.status == "sold").count()
    avg_price_row = db.query(func.avg(Property.price)).scalar()
    avg_price = round(float(avg_price_row or 0), 2)
    buyers = db.query(User).filter(User.role == "buyer").count()
    agents = db.query(User).filter(User.role == "agent").count()
    developers = db.query(User).filter(User.role == "developer").count()
    return {
        "total_properties": total_properties,
        "total_users": total_users,
        "total_predictions": total_predictions,
        "available_properties": available,
        "sold_properties": sold,
        "average_price": avg_price,
        "buyers": buyers,
        "agents": agents,
        "developers": developers,
    }


def get_price_trends(db: Session, city: str = None):
    q = db.query(Property.property_type, func.avg(Property.price).label("avg_price"),
                 func.count(Property.id).label("count"))
    if city:
        q = q.join(Location).filter(Location.city.ilike(f"%{city}%"))
    rows = q.group_by(Property.property_type).all()
    return [{"type": r[0], "avg_price": round(float(r[1] or 0), 2), "count": r[2]} for r in rows]


def get_demand_trends(db: Session):
    rows = db.query(DemandPrediction.demand_level, func.count(DemandPrediction.id).label("cnt"))             .group_by(DemandPrediction.demand_level).all()
    return [{"demand_level": r[0], "count": r[1]} for r in rows]
