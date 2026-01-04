from sqlalchemy import Column, String, Float, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
import uuid

from app.db.database import Base


class BodyMeasurement(Base):
    __tablename__ = "body_measurements"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    trainee_id = Column(String, ForeignKey("trainees.id"), nullable=False)
    date = Column(DateTime, nullable=False, default=datetime.utcnow)
    weight = Column(Float, nullable=False)
    body_fat = Column(Float)
    measurements = Column(JSON)  # waist, chest, arms, legs
    notes = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    trainee = relationship("Trainee", back_populates="measurements")
