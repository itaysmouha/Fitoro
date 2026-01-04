from typing import List
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.crud.base import CRUDBase
from app.models.trainee import Trainee
from app.schemas.trainee import TraineeCreate, TraineeUpdate


class CRUDTrainee(CRUDBase[Trainee, TraineeCreate, TraineeUpdate]):
    async def get_multi_by_trainer(
        self, db: AsyncSession, *, trainer_id: str, skip: int = 0, limit: int = 100
    ) -> List[Trainee]:
        result = await db.execute(
            select(Trainee).where(Trainee.trainer_id == trainer_id).offset(skip).limit(limit)
        )
        return result.scalars().all()

    async def create_with_trainer(
        self, db: AsyncSession, *, obj_in: TraineeCreate, trainer_id: str
    ) -> Trainee:
        obj_in_data = obj_in.model_dump()
        db_obj = Trainee(**obj_in_data, trainer_id=trainer_id)
        db.add(db_obj)
        await db.commit()
        await db.refresh(db_obj)
        return db_obj


trainee = CRUDTrainee(Trainee)
