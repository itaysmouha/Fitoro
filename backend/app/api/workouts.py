from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.deps import get_db, get_current_user
from app.models.workout import Workout, Exercise
from app.schemas.workout import WorkoutCreate, WorkoutResponse, ExerciseResponse
from app.models.user import User
from sqlalchemy import select

router = APIRouter()


@router.get("/exercises", response_model=List[ExerciseResponse])
async def get_exercises(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(Exercise).offset(skip).limit(limit))
    exercises = result.scalars().all()
    return exercises


@router.get("/trainees/{trainee_id}/workouts", response_model=List[WorkoutResponse])
async def get_trainee_workouts(
    trainee_id: str,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(Workout).where(Workout.trainee_id == trainee_id).offset(skip).limit(limit)
    )
    workouts = result.scalars().all()
    return workouts


@router.post("/trainees/{trainee_id}/workouts", response_model=WorkoutResponse)
async def create_workout(
    trainee_id: str,
    workout_in: WorkoutCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    workout = Workout(**workout_in.model_dump(), trainee_id=trainee_id)
    db.add(workout)
    await db.commit()
    await db.refresh(workout)
    return workout
