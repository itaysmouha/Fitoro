from sqlalchemy import Column, String, Float, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from app.db.database import Base


class Meal(Base):
    __tablename__ = "meals"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    trainee_id = Column(String, ForeignKey("trainees.id"), nullable=False)
    food_items = Column(JSON, nullable=False)  # Array of food item objects
    date = Column(DateTime, nullable=False, default=datetime.utcnow)
    meal_type = Column(String)  # breakfast, lunch, dinner, snack
    total_calories = Column(Float)
    total_protein = Column(Float)
    total_carbs = Column(Float)
    total_fats = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    trainee = relationship("Trainee", back_populates="meals")


class FoodItem(Base):
    __tablename__ = "food_items"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    serving_size = Column(Float, nullable=False)
    unit = Column(String, nullable=False)
    calories = Column(Float, nullable=False)
    protein = Column(Float, nullable=False)
    carbs = Column(Float, nullable=False)
    fats = Column(Float, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
