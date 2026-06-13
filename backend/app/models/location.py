from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Location(Base):
    __tablename__ = "locations"
    id = Column(Integer, primary_key=True, index=True)
    city = Column(String(100), nullable=False, index=True)
    area = Column(String(150), nullable=False)
    state = Column(String(100), nullable=True)
    pincode = Column(String(10), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    quality_score = Column(Float, default=50.0)
    school_score = Column(Float, default=5.0)
    hospital_score = Column(Float, default=5.0)
    safety_score = Column(Float, default=5.0)
    transport_score = Column(Float, default=5.0)
    pollution_score = Column(Float, default=5.0)
    connectivity_score = Column(Float, default=5.0)
    schools_nearby = Column(Integer, default=0)
    hospitals_nearby = Column(Integer, default=0)
    malls_nearby = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    properties = relationship("Property", back_populates="location")
