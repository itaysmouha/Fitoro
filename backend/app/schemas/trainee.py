from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import List, Optional
from app.core.validators import validate_input_security


class AlertBase(BaseModel):
    type: str
    message: str


class TraineeBase(BaseModel):
    name: str
    email: Optional[str] = None
    photo_url: Optional[str] = None
    age: int
    weight: float
    height: float
    goal: str
    experience_level: str
    
    @field_validator('name', 'goal', 'experience_level')
    @classmethod
    def validate_text_fields(cls, v, info):
        if v:
            return validate_input_security(v, info.field_name)
        return v
    
    @field_validator('age')
    @classmethod
    def validate_age(cls, v):
        if v < 13 or v > 120:
            raise ValueError('Age must be between 13 and 120')
        return v
    
    @field_validator('weight')
    @classmethod
    def validate_weight(cls, v):
        if v < 20 or v > 500:
            raise ValueError('Weight must be between 20 and 500 kg')
        return v
    
    @field_validator('height')
    @classmethod
    def validate_height(cls, v):
        if v < 50 or v > 300:
            raise ValueError('Height must be between 50 and 300 cm')
        return v


class TraineeCreate(TraineeBase):
    pass


class TraineeUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    photo_url: Optional[str] = None
    age: Optional[int] = None
    weight: Optional[float] = None
    height: Optional[float] = None
    goal: Optional[str] = None
    experience_level: Optional[str] = None
    alerts: Optional[List[AlertBase]] = None
    
    @field_validator('age')
    @classmethod
    def validate_age(cls, v):
        if v is not None and (v < 13 or v > 120):
            raise ValueError('Age must be between 13 and 120')
        return v
    
    @field_validator('weight')
    @classmethod
    def validate_weight(cls, v):
        if v is not None and (v < 20 or v > 500):
            raise ValueError('Weight must be between 20 and 500 kg')
        return v
    
    @field_validator('height')
    @classmethod
    def validate_height(cls, v):
        if v is not None and (v < 50 or v > 300):
            raise ValueError('Height must be between 50 and 300 cm')
        return v


class TraineeResponse(TraineeBase):
    id: str
    trainer_id: str
    alerts: List[dict]
    last_workout_date: Optional[datetime] = None
    streak: int
    created_at: datetime
    
    class Config:
        from_attributes = True
