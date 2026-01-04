from sqlalchemy import Column, String, Integer, Float, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from app.db.database import Base


class Workout(Base):
    __tablename__ = "workouts"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    trainee_id = Column(String, ForeignKey("trainees.id"), nullable=False)
    category = Column(String, nullable=False)  # Push, Pull, Legs, Full Body, Cardio
    exercises = Column(JSON, nullable=False)  # Array of exercise objects
    date = Column(DateTime, nullable=False, default=datetime.utcnow)
    total_volume = Column(Float)
    duration = Column(Integer)  # in minutes
    notes = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    trainee = relationship("Trainee", back_populates="workouts")


class Exercise(Base):
    __tablename__ = "exercises"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    muscle_group = Column(JSON, nullable=False)  # Array of muscle groups
    equipment = Column(JSON, nullable=False)  # Array of equipment
    difficulty = Column(String, nullable=False)  # Beginner, Intermediate, Advanced
    demo_url = Column(String)
    instructions = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
