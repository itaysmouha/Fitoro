from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional


class WorkoutExerciseBase(BaseModel):
    exercise_id: str
    sets: int
    reps: int
    weight: float
    rest: int
    notes: Optional[str] = None


class WorkoutBase(BaseModel):
    category: str
    exercises: List[dict]
    date: datetime
    total_volume: Optional[float] = None
    duration: Optional[int] = None
    notes: Optional[str] = None


class WorkoutCreate(WorkoutBase):
    pass


class WorkoutResponse(WorkoutBase):
    id: str
    trainee_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True


class ExerciseBase(BaseModel):
    name: str
    muscle_group: List[str]
    equipment: List[str]
    difficulty: str
    demo_url: Optional[str] = None
    instructions: Optional[str] = None


class ExerciseCreate(ExerciseBase):
    pass


class ExerciseResponse(ExerciseBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True
