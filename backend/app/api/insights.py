from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List

from app.core.deps import get_db, get_current_user
from app.models.insight import MLInsight
from app.schemas.insight import MLInsightResponse
from app.models.user import User
from sqlalchemy import select

router = APIRouter()


@router.get("/", response_model=List[MLInsightResponse])
async def get_insights(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(select(MLInsight).offset(skip).limit(limit))
    insights = result.scalars().all()
    return insights


@router.get("/trainees/{trainee_id}", response_model=List[MLInsightResponse])
async def get_trainee_insights(
    trainee_id: str,
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    result = await db.execute(
        select(MLInsight).where(MLInsight.trainee_id == trainee_id).offset(skip).limit(limit)
    )
    insights = result.scalars().all()
    return insights
