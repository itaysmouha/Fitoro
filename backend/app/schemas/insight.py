from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class MLInsightBase(BaseModel):
    trainee_id: Optional[str] = None
    type: str
    title: str
    description: str
    confidence: float
    actionable: bool = False
    suggestions: Optional[List[str]] = None
    data: Optional[dict] = None


class MLInsightCreate(MLInsightBase):
    pass


class MLInsightResponse(MLInsightBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True
