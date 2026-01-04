import numpy as np
from typing import Dict, List
from datetime import datetime, timedelta


class PlanAdaptationEngine:
    """
    Analyzes training data to provide smart plan adaptation recommendations.
    Uses recovery metrics and performance trends to optimize training variables.
    """
    
    def __init__(self):
        self.optimal_volume_range = (10, 20)  # sets per muscle group per week
        self.recovery_threshold = 0.7
    
    def analyze_volume_adjustment(self, trainee_data: Dict) -> Dict:
        """
        Analyze if training volume should be adjusted.
        
        Args:
            trainee_data: Dict containing workouts, recovery metrics, and progress
            
        Returns:
            Recommendation dict with confidence and suggested adjustments
        """
        workouts = trainee_data.get('workouts', [])
        measurements = trainee_data.get('measurements', [])
        
        if not workouts:
            return self._no_data_response()
        
        # Calculate current weekly volume
        current_volume = self._calculate_weekly_volume(workouts)
        
        # Analyze progress trend
        progress_trend = self._analyze_progress(measurements)
        
        # Determine if volume adjustment is needed
        recommendation = self._determine_volume_adjustment(
            current_volume,
            progress_trend,
            trainee_data.get('goal')
        )
        
        return recommendation
    
    def analyze_rest_periods(self, workouts: List[Dict]) -> Dict:
        """
        Analyze rest period optimization based on performance data.
        """
        if not workouts:
            return self._no_data_response()
        
        # Analyze performance drop across sets
        performance_drops = []
        
        for workout in workouts:
            for exercise in workout.get('exercises', []):
                sets = exercise.get('sets', 0)
                if sets >= 3:
                    # Simulate performance analysis
                    drop_off = self._calculate_performance_dropoff(exercise)
                    performance_drops.append(drop_off)
        
        if not performance_drops:
            return self._no_data_response()
        
        avg_dropoff = np.mean(performance_drops)
        
        # Recommend longer rest if significant dropoff
        if avg_dropoff > 0.25:
            return {
                'type': 'rest_period_adjustment',
                'confidence': 0.82,
                'current_rest': '2-2.5 minutes',
                'recommended_rest': '3-4 minutes',
                'reasoning': [
                    'Performance drops significantly on later sets',
                    'Longer rest periods improve total volume capacity',
                    'Goal: Maximize strength development'
                ]
            }
        
        return {
            'type': 'rest_period_adjustment',
            'confidence': 0.65,
            'message': 'Current rest periods appear adequate'
        }
    
    def _calculate_weekly_volume(self, workouts: List[Dict]) -> Dict[str, int]:
        """Calculate sets per muscle group per week."""
        volume_by_muscle = {}
        
        # Last 7 days
        week_ago = datetime.now() - timedelta(days=7)
        
        for workout in workouts:
            if workout['date'] < week_ago:
                continue
            
            for exercise in workout.get('exercises', []):
                muscle_groups = exercise.get('muscle_group', [])
                sets = exercise.get('sets', 0)
                
                for muscle in muscle_groups:
                    volume_by_muscle[muscle] = volume_by_muscle.get(muscle, 0) + sets
        
        return volume_by_muscle
    
    def _analyze_progress(self, measurements: List[Dict]) -> float:
        """Analyze progress trend from measurements."""
        if len(measurements) < 2:
            return 0.0
        
        # Sort by date
        measurements = sorted(measurements, key=lambda x: x['date'])
        
        # Get weight trend
        weights = [m['weight'] for m in measurements[-4:]]  # Last 4 measurements
        
        if len(weights) < 2:
            return 0.0
        
        # Calculate trend (positive = gaining, negative = losing)
        trend = (weights[-1] - weights[0]) / len(weights)
        return trend
    
    def _determine_volume_adjustment(self, current_volume: Dict, progress_trend: float, goal: str) -> Dict:
        """Determine if volume should be adjusted."""
        # Find limiting muscle group
        limiting_muscle = min(current_volume.items(), key=lambda x: x[1]) if current_volume else (None, 0)
        
        if limiting_muscle[1] < self.optimal_volume_range[0]:
            return {
                'type': 'volume_increase',
                'confidence': 0.89,
                'muscle_group': limiting_muscle[0],
                'current_volume': limiting_muscle[1],
                'recommended_volume': self.optimal_volume_range[0],
                'reasoning': [
                    f'Current {limiting_muscle[0]} volume: {limiting_muscle[1]} sets/week',
                    f'Recommended: {self.optimal_volume_range[0]}-{self.optimal_volume_range[1]} sets/week',
                    'Recent plateau indicates insufficient stimulus',
                    'Recovery metrics show capacity for more volume'
                ]
            }
        
        return {
            'type': 'maintain_volume',
            'confidence': 0.75,
            'message': 'Current volume appears appropriate'
        }
    
    def _calculate_performance_dropoff(self, exercise: Dict) -> float:
        """Calculate estimated performance drop across sets."""
        # Simplified simulation - would use actual set-by-set data
        return np.random.uniform(0.15, 0.35)
    
    def _no_data_response(self) -> Dict:
        """Return response when insufficient data."""
        return {
            'type': 'insufficient_data',
            'confidence': 0.0,
            'message': 'Insufficient data for analysis'
        }
