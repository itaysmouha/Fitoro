import numpy as np
from typing import List, Dict, Tuple
from sklearn.metrics.pairwise import cosine_similarity


class ExerciseSubstitutionEngine:
    """
    Recommends alternative exercises based on muscle group similarity,
    equipment availability, and difficulty level.
    """
    
    def __init__(self):
        self.muscle_groups = [
            'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps',
            'Quadriceps', 'Hamstrings', 'Glutes', 'Calves', 'Core'
        ]
    
    def find_substitutes(
        self,
        target_exercise: Dict,
        available_exercises: List[Dict],
        constraints: Dict = None
    ) -> List[Dict]:
        """
        Find suitable substitute exercises.
        
        Args:
            target_exercise: Exercise to find substitutes for
            available_exercises: Pool of exercises to search
            constraints: Optional constraints (equipment, difficulty)
            
        Returns:
            List of substitute exercises with similarity scores
        """
        constraints = constraints or {}
        
        # Filter by constraints
        filtered_exercises = self._filter_by_constraints(
            available_exercises,
            constraints
        )
        
        # Calculate similarity scores
        scored_exercises = []
        for exercise in filtered_exercises:
            if exercise['id'] == target_exercise['id']:
                continue  # Skip the target exercise itself
            
            similarity = self._calculate_similarity(target_exercise, exercise)
            
            scored_exercises.append({
                'exercise': exercise,
                'similarity': round(similarity * 100, 1),
                'reason': self._generate_reason(exercise, constraints)
            })
        
        # Sort by similarity
        scored_exercises.sort(key=lambda x: x['similarity'], reverse=True)
        
        return scored_exercises[:5]  # Return top 5 substitutes
    
    def _filter_by_constraints(self, exercises: List[Dict], constraints: Dict) -> List[Dict]:
        """Filter exercises by equipment and difficulty constraints."""
        filtered = exercises
        
        # Equipment constraint
        if 'available_equipment' in constraints:
            available_equipment = set(constraints['available_equipment'])
            filtered = [
                e for e in filtered
                if set(e.get('equipment', [])).issubset(available_equipment)
            ]
        
        # Difficulty constraint
        if 'max_difficulty' in constraints:
            max_diff = constraints['max_difficulty']
            difficulty_order = {'Beginner': 1, 'Intermediate': 2, 'Advanced': 3}
            filtered = [
                e for e in filtered
                if difficulty_order.get(e.get('difficulty'), 3) <= difficulty_order.get(max_diff, 3)
            ]
        
        return filtered
    
    def _calculate_similarity(self, exercise1: Dict, exercise2: Dict) -> float:
        """Calculate similarity between two exercises."""
        # Create muscle group vectors
        vec1 = self._create_muscle_vector(exercise1.get('muscle_group', []))
        vec2 = self._create_muscle_vector(exercise2.get('muscle_group', []))
        
        # Calculate cosine similarity
        similarity = cosine_similarity([vec1], [vec2])[0][0]
        
        # Adjust for difficulty match
        if exercise1.get('difficulty') == exercise2.get('difficulty'):
            similarity *= 1.1  # 10% bonus for same difficulty
        
        return min(similarity, 1.0)
    
    def _create_muscle_vector(self, muscle_groups: List[str]) -> np.ndarray:
        """Create binary vector for muscle group involvement."""
        vector = np.zeros(len(self.muscle_groups))
        
        for muscle in muscle_groups:
            if muscle in self.muscle_groups:
                idx = self.muscle_groups.index(muscle)
                vector[idx] = 1.0
        
        return vector
    
    def _generate_reason(self, exercise: Dict, constraints: Dict) -> str:
        """Generate human-readable reason for substitution."""
        reasons = []
        
        if 'injury' in constraints:
            reasons.append(f"Reduces stress on {constraints['injury']}")
        
        if 'available_equipment' in constraints:
            equipment = exercise.get('equipment', [])
            if equipment:
                reasons.append(f"Uses available equipment: {', '.join(equipment[:2])}")
        
        if not reasons:
            reasons.append("Similar muscle group activation pattern")
        
        return reasons[0]
