from sqlalchemy import Column, Integer, String, Float, ForeignKey, Enum, Boolean, DateTime, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Property(Base):
    __tablename__ = "properties"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)
    property_type = Column(Enum("1BHK","2BHK","3BHK","4BHK","Villa","Commercial","Plot"), nullable=False)
    status = Column(Enum("available","sold","rented","pending"), default="available")
    listing_type = Column(Enum("sale","rent"), default="sale")
    price = Column(Float, nullable=False)
    price_per_sqft = Column(Float, nullable=True)
    area_sqft = Column(Float, nullable=False)
    bedrooms = Column(Integer, default=1)
    bathrooms = Column(Integer, default=1)
    floors = Column(Integer, default=1)
    age_years = Column(Integer, default=0)
    parking = Column(Boolean, default=False)
    furnished = Column(Enum("unfurnished","semi-furnished","furnished"), default="unfurnished")
    has_gym = Column(Boolean, default=False)
    has_pool = Column(Boolean, default=False)
    has_garden = Column(Boolean, default=False)
    has_security = Column(Boolean, default=False)
    location_id = Column(Integer, ForeignKey("locations.id"), nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    location = relationship("Location", back_populates="properties")
    owner = relationship("User", back_populates="properties", foreign_keys=[owner_id])
    price_history = relationship("PropertyPrice", back_populates="property")
    predictions = relationship("PropertyPrediction", back_populates="property")
    demand_predictions = relationship("DemandPrediction", back_populates="property")
    saved_by = relationship("SavedProperty", back_populates="property")
    recommendations = relationship("Recommendation", back_populates="property")
    investments = relationship("Investment", back_populates="property")


class PropertyPrice(Base):
    __tablename__ = "property_prices"
    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=False)
    price = Column(Float, nullable=False)
    recorded_at = Column(DateTime, default=datetime.utcnow)
    property = relationship("Property", back_populates="price_history")
