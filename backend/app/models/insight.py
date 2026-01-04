from sqlalchemy import Column, String, Float, Boolean, DateTime, JSON
from datetime import datetime
import uuid

from app.db.database import Base


class MLInsight(Base):
    __tablename__ = "ml_insights"
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    trainee_id = Column(String)
    type = Column(String, nullable=False)  # plateau, fatigue, recommendation, projection
    title = Column(String, nullable=False)
    description = Column(String, nullable=False)
    confidence = Column(Float, nullable=False)
    actionable = Column(Boolean, default=False)
    suggestions = Column(JSON)  # Array of suggestion strings
    data = Column(JSON)  # Additional data for the insight
    created_at = Column(DateTime, default=datetime.utcnow)
