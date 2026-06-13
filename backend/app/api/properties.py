from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import Optional, List
from app.database import get_db
from app.schemas.property import PropertyCreate, PropertyUpdate, PropertyResponse, LocationCreate, LocationResponse
from app.services.property_service import get_properties, get_property, create_property, update_property, delete_property
from app.core.dependencies import get_current_user
from app.models.user import User
from app.models.location import Location

router = APIRouter(prefix="/properties", tags=["Properties"])


@router.get("/", response_model=List[PropertyResponse])
def list_properties(
    city: Optional[str] = Query(None),
    property_type: Optional[str] = Query(None),
    min_price: Optional[float] = Query(None),
    max_price: Optional[float] = Query(None),
    bedrooms: Optional[int] = Query(None),
    listing_type: Optional[str] = Query(None),
    status: Optional[str] = Query("available"),
    skip: int = 0, limit: int = 50,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return get_properties(db, city, property_type, min_price, max_price, bedrooms, status, listing_type, skip, limit)


@router.get("/{property_id}", response_model=PropertyResponse)
def get_one(property_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return get_property(db, property_id)


@router.post("/", response_model=PropertyResponse)
def create(data: PropertyCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return create_property(db, data, current_user.id)


@router.put("/{property_id}", response_model=PropertyResponse)
def update(property_id: int, data: PropertyUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return update_property(db, property_id, data, current_user.id)


@router.delete("/{property_id}")
def delete(property_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return delete_property(db, property_id, current_user.id, current_user.role)


# Locations
@router.get("/locations/all", response_model=List[LocationResponse])
def get_locations(db: Session = Depends(get_db), _: User = Depends(get_current_user)):
    return db.query(Location).all()


@router.post("/locations/create", response_model=LocationResponse)
def create_location(data: LocationCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role not in ["admin", "agent", "developer"]:
        from fastapi import HTTPException
        raise HTTPException(status_code=403, detail="Not authorized")
    loc = Location(**data.model_dump())
    db.add(loc)
    db.commit()
    db.refresh(loc)
    return loc
