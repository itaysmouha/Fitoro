from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.deps import get_db, get_current_user
from app.models.measurement import BodyMeasurement
from app.schemas.measurement import BodyMeasurementCreate, BodyMeasurementResponse
from app.models.user import User
from sqlalchemy import select

router = APIRouter()


@router.get("/trainees/{trainee_id}/measurements", response_model=List[BodyMeasurementResponse])
async def get_trainee_measurements(
    trainee_id: str,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(BodyMeasurement).where(BodyMeasurement.trainee_id == trainee_id).offset(skip).limit(limit)
    )
    measurements = result.scalars().all()
    return measurements


@router.post("/trainees/{trainee_id}/measurements", response_model=BodyMeasurementResponse)
async def create_measurement(
    trainee_id: str,
    measurement_in: BodyMeasurementCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    measurement = BodyMeasurement(**measurement_in.model_dump(), trainee_id=trainee_id)
    db.add(measurement)
    await db.commit()
    await db.refresh(measurement)
    return measurement
