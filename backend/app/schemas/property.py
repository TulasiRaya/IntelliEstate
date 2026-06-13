from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class LocationCreate(BaseModel):
    city: str
    area: str
    state: Optional[str] = None
    pincode: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    quality_score: float = 50.0
    school_score: float = 5.0
    hospital_score: float = 5.0
    safety_score: float = 5.0
    transport_score: float = 5.0
    pollution_score: float = 5.0
    connectivity_score: float = 5.0
    schools_nearby: int = 0
    hospitals_nearby: int = 0
    malls_nearby: int = 0


class LocationResponse(LocationCreate):
    id: int
    class Config:
        from_attributes = True


class PropertyCreate(BaseModel):
    title: str
    description: Optional[str] = None
    property_type: str
    listing_type: str = "sale"
    price: float
    area_sqft: float
    bedrooms: int = 1
    bathrooms: int = 1
    floors: int = 1
    age_years: int = 0
    parking: bool = False
    furnished: str = "unfurnished"
    has_gym: bool = False
    has_pool: bool = False
    has_garden: bool = False
    has_security: bool = False
    location_id: int


class PropertyUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    status: Optional[str] = None
    furnished: Optional[str] = None


class PropertyResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    property_type: str
    status: str
    listing_type: str
    price: float
    price_per_sqft: Optional[float]
    area_sqft: float
    bedrooms: int
    bathrooms: int
    age_years: int
    parking: bool
    furnished: str
    has_gym: bool
    has_pool: bool
    has_garden: bool
    has_security: bool
    location_id: int
    owner_id: int
    created_at: datetime
    location: Optional[LocationResponse] = None
    class Config:
        from_attributes = True
