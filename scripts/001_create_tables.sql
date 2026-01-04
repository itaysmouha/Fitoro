-- Create Users table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'trainer',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Trainees table
CREATE TABLE IF NOT EXISTS trainees (
    id VARCHAR(36) PRIMARY KEY,
    trainer_id VARCHAR(36) NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    photo_url TEXT,
    age INTEGER NOT NULL,
    weight FLOAT NOT NULL,
    height FLOAT NOT NULL,
    goal VARCHAR(50) NOT NULL,
    experience_level VARCHAR(50) NOT NULL,
    alerts JSONB DEFAULT '[]',
    last_workout_date TIMESTAMP,
    streak INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create Exercises table
CREATE TABLE IF NOT EXISTS exercises (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    muscle_group JSONB NOT NULL,
    equipment JSONB NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    demo_url TEXT,
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Workouts table
CREATE TABLE IF NOT EXISTS workouts (
    id VARCHAR(36) PRIMARY KEY,
    trainee_id VARCHAR(36) NOT NULL,
    category VARCHAR(50) NOT NULL,
    exercises JSONB NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total_volume FLOAT,
    duration INTEGER,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainee_id) REFERENCES trainees(id) ON DELETE CASCADE
);

-- Create Food Items table
CREATE TABLE IF NOT EXISTS food_items (
    id VARCHAR(36) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    serving_size FLOAT NOT NULL,
    unit VARCHAR(50) NOT NULL,
    calories FLOAT NOT NULL,
    protein FLOAT NOT NULL,
    carbs FLOAT NOT NULL,
    fats FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Meals table
CREATE TABLE IF NOT EXISTS meals (
    id VARCHAR(36) PRIMARY KEY,
    trainee_id VARCHAR(36) NOT NULL,
    food_items JSONB NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    meal_type VARCHAR(50),
    total_calories FLOAT,
    total_protein FLOAT,
    total_carbs FLOAT,
    total_fats FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainee_id) REFERENCES trainees(id) ON DELETE CASCADE
);

-- Create Body Measurements table
CREATE TABLE IF NOT EXISTS body_measurements (
    id VARCHAR(36) PRIMARY KEY,
    trainee_id VARCHAR(36) NOT NULL,
    date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    weight FLOAT NOT NULL,
    body_fat FLOAT,
    measurements JSONB,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trainee_id) REFERENCES trainees(id) ON DELETE CASCADE
);

-- Create ML Insights table
CREATE TABLE IF NOT EXISTS ml_insights (
    id VARCHAR(36) PRIMARY KEY,
    trainee_id VARCHAR(36),
    type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    confidence FLOAT NOT NULL,
    actionable BOOLEAN DEFAULT FALSE,
    suggestions JSONB,
    data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_trainees_trainer_id ON trainees(trainer_id);
CREATE INDEX IF NOT EXISTS idx_workouts_trainee_id ON workouts(trainee_id);
CREATE INDEX IF NOT EXISTS idx_workouts_date ON workouts(date);
CREATE INDEX IF NOT EXISTS idx_meals_trainee_id ON meals(trainee_id);
CREATE INDEX IF NOT EXISTS idx_meals_date ON meals(date);
CREATE INDEX IF NOT EXISTS idx_body_measurements_trainee_id ON body_measurements(trainee_id);
CREATE INDEX IF NOT EXISTS idx_body_measurements_date ON body_measurements(date);
CREATE INDEX IF NOT EXISTS idx_ml_insights_trainee_id ON ml_insights(trainee_id);
