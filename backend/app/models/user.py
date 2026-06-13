from sqlalchemy import Column, Integer, String, Enum, DateTime, Boolean
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)
    role = Column(Enum("buyer","agent","developer","admin"), default="buyer")
    phone = Column(String(20), nullable=True)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    properties = relationship("Property", back_populates="owner", foreign_keys="Property.owner_id")
    saved_properties = relationship("SavedProperty", back_populates="user")
    recommendations = relationship("Recommendation", back_populates="user")
    investments = relationship("Investment", back_populates="user")
    analytics_logs = relationship("AnalyticsLog", back_populates="user")
