from sqlalchemy import Column, Integer, String, Float, ForeignKey, Enum, DateTime, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class PropertyPrediction(Base):
    __tablename__ = "property_predictions"
    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    predicted_price = Column(Float, nullable=False)
    confidence_score = Column(Float, default=0.0)
    shap_values = Column(JSON, nullable=True)
    input_features = Column(JSON, nullable=True)
    price_6m = Column(Float, nullable=True)
    price_1y = Column(Float, nullable=True)
    price_5y = Column(Float, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    property = relationship("Property", back_populates="predictions")


class DemandPrediction(Base):
    __tablename__ = "demand_predictions"
    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    demand_level = Column(Enum("low","medium","high"), nullable=False)
    probability_low = Column(Float, default=0.0)
    probability_medium = Column(Float, default=0.0)
    probability_high = Column(Float, default=0.0)
    time_to_sell_days = Column(Integer, nullable=True)
    optimal_price = Column(Float, nullable=True)
    predicted_at = Column(DateTime, default=datetime.utcnow)
    property = relationship("Property", back_populates="demand_predictions")


class Investment(Base):
    __tablename__ = "investments"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=True)
    investment_amount = Column(Float, nullable=False)
    roi_predicted = Column(Float, nullable=True)
    risk_level = Column(Enum("low","medium","high"), nullable=True)
    risk_score = Column(Float, nullable=True)
    investment_horizon_years = Column(Integer, default=5)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="investments")
    property = relationship("Property", back_populates="investments")


class Recommendation(Base):
    __tablename__ = "recommendations"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=False)
    score = Column(Float, nullable=False)
    reason_text = Column(Text, nullable=True)
    is_worth_buying = Column(String(10), default="yes")
    created_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="recommendations")
    property = relationship("Property", back_populates="recommendations")


class SavedProperty(Base):
    __tablename__ = "saved_properties"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    property_id = Column(Integer, ForeignKey("properties.id"), nullable=False)
    saved_at = Column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="saved_properties")
    property = relationship("Property", back_populates="saved_by")


class AnalyticsLog(Base):
    __tablename__ = "analytics_logs"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String(100), nullable=False)
    endpoint = Column(String(200), nullable=True)
    payload_summary = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow)
    user = relationship("User", back_populates="analytics_logs")
