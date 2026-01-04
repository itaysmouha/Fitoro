import numpy as np
from typing import List, Dict, Tuple
from datetime import datetime, timedelta


class BodyCompositionProjector:
    """
    Projects future body composition using linear regression on historical data.
    Accounts for metabolic adaptation and training experience.
    """
    
    def __init__(self):
        self.projection_weeks = 8
        self.adaptation_factor = 0.95  # Metabolic adaptation slowdown
    
    def project_body_composition(self, measurements: List[Dict], goal: str) -> Dict:
        """
        Project future body composition based on historical data.
        
        Args:
            measurements: List of body measurement dicts with weight and date
            goal: Training goal (Fat Loss, Muscle Gain, etc.)
            
        Returns:
            Projection dict with predicted weight and confidence
        """
        if len(measurements) < 3:
            return self._insufficient_data_response()
        
        # Sort by date
        measurements = sorted(measurements, key=lambda x: x['date'])
        
        # Extract weights and dates
        weights = [m['weight'] for m in measurements]
        dates = [m['date'] for m in measurements]
        
        # Calculate trend
        weekly_change = self._calculate_weekly_change(weights, dates)
        
        # Apply adaptation factor
        adjusted_rate = weekly_change * self.adaptation_factor
        
        # Project future weight
        current_weight = weights[-1]
        projected_weight = current_weight + (adjusted_rate * self.projection_weeks)
        
        # Calculate confidence based on data consistency
        confidence = self._calculate_confidence(weights)
        
        # Generate weekly projections
        weekly_projections = self._generate_weekly_projections(
            current_weight,
            adjusted_rate,
            self.projection_weeks
        )
        
        return {
            'current_weight': round(current_weight, 1),
            'projected_weight': round(projected_weight, 1),
            'projection_weeks': self.projection_weeks,
            'weekly_change_rate': round(adjusted_rate, 2),
            'confidence': round(confidence, 2),
            'weekly_projections': weekly_projections,
            'goal_alignment': self._assess_goal_alignment(weekly_change, goal),
            'estimated_timeline': self._estimate_goal_timeline(current_weight, goal, adjusted_rate)
        }
    
    def _calculate_weekly_change(self, weights: List[float], dates: List[datetime]) -> float:
        """Calculate average weekly weight change."""
        if len(weights) < 2:
            return 0.0
        
        # Linear regression
        x = np.array([(dates[i] - dates[0]).days / 7 for i in range(len(dates))])
        y = np.array(weights)
        
        # Fit linear model
        coefficients = np.polyfit(x, y, 1)
        weekly_rate = coefficients[0]
        
        return weekly_rate
    
    def _calculate_confidence(self, weights: List[float]) -> float:
        """Calculate confidence based on data consistency."""
        if len(weights) < 3:
            return 0.5
        
        # Calculate R-squared for linear fit
        x = np.arange(len(weights))
        y = np.array(weights)
        
        coefficients = np.polyfit(x, y, 1)
        y_pred = np.polyval(coefficients, x)
        
        ss_res = np.sum((y - y_pred) ** 2)
        ss_tot = np.sum((y - np.mean(y)) ** 2)
        
        r_squared = 1 - (ss_res / ss_tot) if ss_tot > 0 else 0
        
        return max(0.5, min(0.95, r_squared))
    
    def _generate_weekly_projections(self, start_weight: float, rate: float, weeks: int) -> List[Dict]:
        """Generate week-by-week projections."""
        projections = []
        
        for week in range(1, weeks + 1):
            projected = start_weight + (rate * week)
            projections.append({
                'week': week,
                'weight': round(projected, 1)
            })
        
        return projections
    
    def _assess_goal_alignment(self, weekly_change: float, goal: str) -> str:
        """Assess if progress aligns with goal."""
        if goal == 'Fat Loss' and weekly_change < -0.3:
            return 'On track for fat loss goal'
        elif goal == 'Muscle Gain' and weekly_change > 0.2:
            return 'On track for muscle gain goal'
        elif goal == 'Maintenance' and abs(weekly_change) < 0.2:
            return 'Successfully maintaining weight'
        else:
            return 'Progress may need adjustment'
    
    def _estimate_goal_timeline(self, current_weight: float, goal: str, rate: float) -> str:
        """Estimate timeline to reach goal."""
        # Simplified - would use actual goal weight
        target_change = 5 if goal == 'Fat Loss' else 8 if goal == 'Muscle Gain' else 0
        
        if rate == 0:
            return 'Unable to estimate timeline'
        
        weeks_to_goal = abs(target_change / rate) if rate != 0 else 0
        
        return f'{int(weeks_to_goal)} weeks to goal weight'
    
    def _insufficient_data_response(self) -> Dict:
        """Return response for insufficient data."""
        return {
            'error': 'insufficient_data',
            'message': 'Need at least 3 measurements for projection',
            'confidence': 0.0
        }
