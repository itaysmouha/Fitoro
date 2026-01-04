-- Seed sample trainer
INSERT INTO users (id, email, hashed_password, name, role) VALUES
('trainer-1', 'trainer@fitoro.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyLhK7nD0z/6', 'John Trainer', 'trainer');
-- Password: password123

-- Seed sample trainees
INSERT INTO trainees (id, trainer_id, name, email, age, weight, height, goal, experience_level, streak, last_workout_date) VALUES
(
    'trainee-1',
    'trainer-1',
    'Sarah Mitchell',
    'sarah@example.com',
    28,
    68,
    168,
    'Fat Loss',
    'Intermediate',
    12,
    CURRENT_TIMESTAMP - INTERVAL '1 day'
),
(
    'trainee-2',
    'trainer-1',
    'Marcus Johnson',
    'marcus@example.com',
    34,
    82,
    180,
    'Muscle Gain',
    'Advanced',
    24,
    CURRENT_TIMESTAMP
),
(
    'trainee-3',
    'trainer-1',
    'Emily Chen',
    'emily@example.com',
    25,
    58,
    160,
    'Athletic Performance',
    'Intermediate',
    8,
    CURRENT_TIMESTAMP - INTERVAL '2 days'
);

-- Seed sample workouts
INSERT INTO workouts (id, trainee_id, category, exercises, date, total_volume, duration) VALUES
(
    'workout-1',
    'trainee-1',
    'Push',
    '[
        {"exercise_id": "ex-1", "sets": 3, "reps": 10, "weight": 80, "rest": 90},
        {"exercise_id": "ex-5", "sets": 3, "reps": 8, "weight": 50, "rest": 90},
        {"exercise_id": "ex-10", "sets": 3, "reps": 12, "weight": 20, "rest": 60}
    ]',
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    3360,
    45
),
(
    'workout-2',
    'trainee-2',
    'Pull',
    '[
        {"exercise_id": "ex-3", "sets": 4, "reps": 5, "weight": 140, "rest": 120},
        {"exercise_id": "ex-4", "sets": 3, "reps": 8, "weight": 0, "rest": 90},
        {"exercise_id": "ex-7", "sets": 3, "reps": 12, "weight": 35, "rest": 60}
    ]',
    CURRENT_TIMESTAMP,
    4260,
    50
);

-- Seed sample body measurements
INSERT INTO body_measurements (id, trainee_id, date, weight, body_fat) VALUES
('meas-1', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '7 days', 72, 22),
('meas-2', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '6 days', 71, 21.8),
('meas-3', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '5 days', 70.5, 21.5),
('meas-4', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '4 days', 69.8, 21.2),
('meas-5', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '3 days', 69, 21),
('meas-6', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '2 days', 68.5, 20.8),
('meas-7', 'trainee-1', CURRENT_TIMESTAMP - INTERVAL '1 day', 68, 20.5);

-- Seed sample ML insights
INSERT INTO ml_insights (id, trainee_id, type, title, description, confidence, actionable, suggestions) VALUES
(
    'insight-1',
    'trainee-1',
    'plateau',
    'Plateau Detected - Bench Press',
    'No progress on bench press for 3 weeks at 80kg',
    0.89,
    TRUE,
    '["Try pause reps at chest", "Increase training frequency to 2x/week", "Add close-grip variation"]'
),
(
    'insight-2',
    'trainee-3',
    'fatigue',
    'High Fatigue Risk',
    'Training volume increased 25% in last 2 weeks',
    0.76,
    TRUE,
    '["Schedule deload week", "Reduce volume by 20%", "Increase rest days"]'
),
(
    'insight-3',
    'trainee-2',
    'recommendation',
    'Optimal Training Time',
    'Best performance observed during morning sessions',
    0.82,
    FALSE,
    NULL
);
