from sqlalchemy.orm import Session, joinedload
from fastapi import HTTPException
from app.models.property import Property
from app.models.location import Location
from app.schemas.property import PropertyCreate, PropertyUpdate
from typing import Optional


def get_properties(db: Session, city: Optional[str] = None, property_type: Optional[str] = None,
                   min_price: Optional[float] = None, max_price: Optional[float] = None,
                   bedrooms: Optional[int] = None, status: str = "available",
                   listing_type: Optional[str] = None, skip: int = 0, limit: int = 50):
    q = db.query(Property).options(joinedload(Property.location))
    if status:
        q = q.filter(Property.status == status)
    if city:
        q = q.join(Location).filter(Location.city.ilike(f"%{city}%"))
    if property_type:
        q = q.filter(Property.property_type == property_type)
    if min_price:
        q = q.filter(Property.price >= min_price)
    if max_price:
        q = q.filter(Property.price <= max_price)
    if bedrooms:
        q = q.filter(Property.bedrooms == bedrooms)
    if listing_type:
        q = q.filter(Property.listing_type == listing_type)
    return q.offset(skip).limit(limit).all()


def get_property(db: Session, property_id: int):
    prop = db.query(Property).options(joinedload(Property.location)).filter(Property.id == property_id).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")
    return prop


def create_property(db: Session, data: PropertyCreate, owner_id: int):
    loc = db.query(Location).filter(Location.id == data.location_id).first()
    if not loc:
        raise HTTPException(status_code=404, detail="Location not found")
    price_per_sqft = round(data.price / data.area_sqft, 2) if data.area_sqft > 0 else 0
    prop = Property(**data.model_dump(), owner_id=owner_id, price_per_sqft=price_per_sqft)
    db.add(prop)
    db.commit()
    db.refresh(prop)
    return prop


def update_property(db: Session, property_id: int, data: PropertyUpdate, user_id: int):
    prop = get_property(db, property_id)
    if prop.owner_id != user_id:
        raise HTTPException(status_code=403, detail="Not your property")
    for k, v in data.model_dump(exclude_none=True).items():
        setattr(prop, k, v)
    db.commit()
    db.refresh(prop)
    return prop


def delete_property(db: Session, property_id: int, user_id: int, role: str):
    prop = get_property(db, property_id)
    if prop.owner_id != user_id and role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    db.delete(prop)
    db.commit()
    return {"message": "Deleted successfully"}
