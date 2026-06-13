"""
Create database tables for IntelliEstate.
Run: python seed.py
"""
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import engine, Base
from app.models.user import User
from app.models.location import Location
from app.models.property import Property, PropertyPrice
from app.models.predictions import PropertyPrediction, DemandPrediction, Investment, Recommendation, SavedProperty, AnalyticsLog

Base.metadata.create_all(bind=engine)
print("Database tables created. Insert your own data manually.")
