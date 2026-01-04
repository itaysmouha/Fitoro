from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.deps import get_db, get_current_user
from app.crud.trainee import trainee as trainee_crud
from app.schemas.trainee import TraineeCreate, TraineeUpdate, TraineeResponse
from app.models.user import User

router = APIRouter()


@router.get("/", response_model=List[TraineeResponse])
async def get_trainees(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trainees = await trainee_crud.get_multi_by_trainer(db, trainer_id=current_user.id, skip=skip, limit=limit)
    return trainees


@router.get("/{trainee_id}", response_model=TraineeResponse)
async def get_trainee(
    trainee_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trainee = await trainee_crud.get(db, id=trainee_id)
    if not trainee or trainee.trainer_id != current_user.id:
        raise HTTPException(status_code=404, detail="Trainee not found")
    return trainee


@router.post("/", response_model=TraineeResponse, status_code=status.HTTP_201_CREATED)
async def create_trainee(
    trainee_in: TraineeCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trainee = await trainee_crud.create_with_trainer(db, obj_in=trainee_in, trainer_id=current_user.id)
    return trainee


@router.put("/{trainee_id}", response_model=TraineeResponse)
async def update_trainee(
    trainee_id: str,
    trainee_in: TraineeUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trainee = await trainee_crud.get(db, id=trainee_id)
    if not trainee or trainee.trainer_id != current_user.id:
        raise HTTPException(status_code=404, detail="Trainee not found")
    
    trainee = await trainee_crud.update(db, db_obj=trainee, obj_in=trainee_in)
    return trainee


@router.delete("/{trainee_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_trainee(
    trainee_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    trainee = await trainee_crud.get(db, id=trainee_id)
    if not trainee or trainee.trainer_id != current_user.id:
        raise HTTPException(status_code=404, detail="Trainee not found")
    
    await trainee_crud.remove(db, id=trainee_id)
    return None
