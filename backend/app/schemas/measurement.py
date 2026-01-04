from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class BodyMeasurementBase(BaseModel):
    date: datetime
    weight: float
    body_fat: Optional[float] = None
    measurements: Optional[dict] = None
    notes: Optional[str] = None


class BodyMeasurementCreate(BodyMeasurementBase):
    pass


class BodyMeasurementResponse(BodyMeasurementBase):
    id: str
    trainee_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True
