from sqlalchemy import Column, String, Integer, Float, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from app.db.database import Base


class Trainee(Base):
    __tablename__ = "trainees"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    trainer_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    email = Column(String)
    photo_url = Column(String)
    age = Column(Integer, nullable=False)
    weight = Column(Float, nullable=False)
    height = Column(Float, nullable=False)
    goal = Column(String, nullable=False)  # Fat Loss, Muscle Gain, Maintenance, Athletic Performance
    experience_level = Column(String, nullable=False)  # Beginner, Intermediate, Advanced
    alerts = Column(JSON, default=list)
    last_workout_date = Column(DateTime)
    streak = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    trainer = relationship("User", back_populates="trainees", foreign_keys=[trainer_id])
    workouts = relationship("Workout", back_populates="trainee", cascade="all, delete-orphan")
    meals = relationship("Meal", back_populates="trainee", cascade="all, delete-orphan")
    measurements = relationship("BodyMeasurement", back_populates="trainee", cascade="all, delete-orphan")
