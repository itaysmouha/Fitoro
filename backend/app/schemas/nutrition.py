from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class FoodItemBase(BaseModel):
    name: str
    serving_size: float
    unit: str
    calories: float
    protein: float
    carbs: float
    fats: float


class FoodItemCreate(FoodItemBase):
    pass


class FoodItemResponse(FoodItemBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True


class MealBase(BaseModel):
    food_items: List[dict]
    date: datetime
    meal_type: Optional[str] = None
    total_calories: Optional[float] = None
    total_protein: Optional[float] = None
    total_carbs: Optional[float] = None
    total_fats: Optional[float] = None


class MealCreate(MealBase):
    pass


class MealResponse(MealBase):
    id: str
    trainee_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True
