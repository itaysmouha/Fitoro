# Fitoro Database Schema

PostgreSQL database schema for the Fitoro fitness coaching platform.

## Setup

### Using Docker

```bash
docker run --name fitoro-db \
  -e POSTGRES_DB=fitoro \
  -e POSTGRES_USER=user \
  -e POSTGRES_PASSWORD=password \
  -p 5432:5432 \
  -d postgres:16
```

### Run Migrations

```bash
cd backend
alembic upgrade head
```

### Seed Data

```bash
# Run seed scripts in order
psql -U user -d fitoro -f scripts/001_create_tables.sql
psql -U user -d fitoro -f scripts/002_seed_exercises.sql
psql -U user -d fitoro -f scripts/003_seed_food_items.sql
psql -U user -d fitoro -f scripts/004_seed_sample_data.sql
```

## Database Schema

### Tables

**users** - Trainer and trainee accounts
- Authentication credentials
- Profile information
- Role-based access control

**trainees** - Trainee profiles
- Personal information
- Goals and experience level
- Current status and streaks

**exercises** - Exercise library
- Exercise details
- Muscle groups and equipment
- Difficulty levels

**workouts** - Workout logs
- Exercise sets and reps
- Volume and duration tracking
- Date and notes

**food_items** - Food database
- Nutrition information
- Serving sizes
- Macro breakdowns

**meals** - Meal logs
- Food items consumed
- Total macros
- Meal timing

**body_measurements** - Progress tracking
- Weight and body fat
- Body measurements
- Progress photos

**ml_insights** - AI-generated insights
- Plateau detection
- Fatigue warnings
- Recommendations

## Indexes

All foreign keys have indexes for optimal query performance.
Date fields are indexed for time-series queries.

## Sample Data

Default trainer account:
- Email: trainer@fitoro.com
- Password: password123

Sample trainees with workout and nutrition history included.
