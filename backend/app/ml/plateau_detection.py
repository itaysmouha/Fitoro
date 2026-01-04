import numpy as np
from typing import List, Dict, Optional
from datetime import datetime, timedelta


class PlateauDetector:
    """
    Detects training plateaus by analyzing workout performance over time.
    A plateau is identified when performance stagnates for a threshold period.
    """
    
    def __init__(self, threshold_weeks: int = 2, confidence_threshold: float = 0.7):
        self.threshold_weeks = threshold_weeks
        self.confidence_threshold = confidence_threshold
    
    def detect_plateaus(self, workouts: List[Dict]) -> List[Dict]:
        """
        Analyze workout history to detect plateaus in specific exercises.
        
        Args:
            workouts: List of workout dictionaries with exercises data
            
        Returns:
            List of detected plateaus with confidence scores and suggestions
        """
        plateaus = []
        
        # Group exercises by name
        exercise_history = self._group_by_exercise(workouts)
        
        for exercise_name, history in exercise_history.items():
            plateau = self._analyze_exercise_progression(exercise_name, history)
            if plateau:
                plateaus.append(plateau)
        
        return plateaus
    
    def _group_by_exercise(self, workouts: List[Dict]) -> Dict[str, List[Dict]]:
        """Group workout exercises by exercise name."""
        exercise_groups = {}
        
        for workout in workouts:
            for exercise in workout.get('exercises', []):
                name = exercise.get('name', exercise.get('exercise_id'))
                if name not in exercise_groups:
                    exercise_groups[name] = []
                exercise_groups[name].append({
                    'date': workout['date'],
                    'sets': exercise.get('sets', 0),
                    'reps': exercise.get('reps', 0),
                    'weight': exercise.get('weight', 0)
                })
        
        return exercise_groups
    
    def _analyze_exercise_progression(self, exercise_name: str, history: List[Dict]) -> Optional[Dict]:
        """Analyze if an exercise has plateaued."""
        if len(history) < 3:
            return None
        
        # Sort by date
        history = sorted(history, key=lambda x: x['date'])
        
        # Calculate total volume for each session
        volumes = [h['sets'] * h['reps'] * h['weight'] for h in history]
        
        # Check for stagnation in recent history
        recent_weeks = self.threshold_weeks
        recent_volumes = volumes[-recent_weeks:] if len(volumes) >= recent_weeks else volumes
        
        # Calculate variance
        volume_variance = np.var(recent_volumes) if len(recent_volumes) > 1 else 0
        mean_volume = np.mean(recent_volumes) if recent_volumes else 0
        
        # Low variance indicates plateau
        coefficient_of_variation = (np.sqrt(volume_variance) / mean_volume) if mean_volume > 0 else 0
        
        # Confidence based on how flat the progression is
        confidence = 1.0 - min(coefficient_of_variation, 1.0)
        
        if confidence >= self.confidence_threshold:
            return {
                'exercise': exercise_name,
                'type': 'plateau',
                'confidence': round(confidence, 2),
                'duration_weeks': len(recent_volumes),
                'current_volume': round(mean_volume, 1),
                'suggestions': self._generate_plateau_suggestions(exercise_name)
            }
        
        return None
    
    def _generate_plateau_suggestions(self, exercise_name: str) -> List[str]:
        """Generate actionable suggestions to overcome plateau."""
        suggestions = [
            f"Try pause reps on {exercise_name}",
            "Increase training frequency to 2x per week",
            "Add variation exercises",
            "Implement progressive overload with smaller increments",
            "Increase time under tension"
        ]
        return suggestions[:3]  # Return top 3 suggestions
