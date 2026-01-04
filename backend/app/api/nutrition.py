from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.deps import get_db, get_current_user
from app.models.nutrition import Meal, FoodItem
from app.schemas.nutrition import MealCreate, MealResponse, FoodItemResponse
from app.models.user import User
from sqlalchemy import select

router = APIRouter()


@router.get("/food-items", response_model=List[FoodItemResponse])
async def get_food_items(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(FoodItem).offset(skip).limit(limit))
    food_items = result.scalars().all()
    return food_items


@router.get("/trainees/{trainee_id}/meals", response_model=List[MealResponse])
async def get_trainee_meals(
    trainee_id: str,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Meal).where(Meal.trainee_id == trainee_id).offset(skip).limit(limit)
    )
    meals = result.scalars().all()
    return meals


@router.post("/trainees/{trainee_id}/meals", response_model=MealResponse)
async def create_meal(
    trainee_id: str,
    meal_in: MealCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    meal = Meal(**meal_in.model_dump(), trainee_id=trainee_id)
    db.add(meal)
    await db.commit()
    await db.refresh(meal)
    return meal
