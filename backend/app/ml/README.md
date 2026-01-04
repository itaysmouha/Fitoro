# Fitoro ML Algorithms

Machine learning algorithms for intelligent training insights and recommendations.

## Modules

### Plateau Detection
`plateau_detection.py`

Analyzes workout performance over time to identify training plateaus.

**Features:**
- Tracks exercise progression by volume (sets × reps × weight)
- Detects stagnation using variance analysis
- Provides confidence scores for plateau identification
- Generates actionable suggestions to overcome plateaus

**Usage:**
```python
from app.ml import PlateauDetector

detector = PlateauDetector(threshold_weeks=2)
plateaus = detector.detect_plateaus(workout_history)
```

### Plan Adaptation
`plan_adaptation.py`

Provides smart training plan adjustments based on recovery and performance data.

**Features:**
- Volume optimization per muscle group
- Rest period recommendations
- Progressive overload suggestions
- Considers individual recovery capacity

**Usage:**
```python
from app.ml import PlanAdaptationEngine

engine = PlanAdaptationEngine()
recommendation = engine.analyze_volume_adjustment(trainee_data)
```

### Body Composition Projection
`body_composition.py`

Projects future body composition using linear regression with metabolic adaptation.

**Features:**
- 8-week weight projections
- Accounts for metabolic adaptation (95% retention factor)
- Goal alignment assessment
- Confidence scoring based on data consistency

**Usage:**
```python
from app.ml import BodyCompositionProjector

projector = BodyCompositionProjector()
projection = projector.project_body_composition(measurements, goal="Fat Loss")
```

### Exercise Substitution
`exercise_substitution.py`

Recommends alternative exercises based on muscle group similarity.

**Features:**
- Cosine similarity for muscle group matching
- Equipment and difficulty filtering
- Injury accommodation
- Similarity scoring (0-100%)

**Usage:**
```python
from app.ml import ExerciseSubstitutionEngine

engine = ExerciseSubstitutionEngine()
substitutes = engine.find_substitutes(
    target_exercise,
    available_exercises,
    constraints={'injury': 'lower back', 'available_equipment': ['Dumbbell', 'Bench']}
)
```

## Dependencies

- numpy: Numerical computations
- scikit-learn: Machine learning utilities (cosine similarity)
- pandas: Data manipulation (optional)

## Future Enhancements

- Deep learning models for more accurate projections
- Personalized recommendation systems
- Fatigue prediction models
- Injury risk assessment
- Nutrition optimization algorithms
