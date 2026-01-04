# Fitoro Backend API

FastAPI backend for the Fitoro fitness coaching platform.

## Features

- JWT authentication
- PostgreSQL database with SQLAlchemy ORM
- RESTful API endpoints for all features
- ML algorithms for insights and recommendations
- Azure integration ready

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update database URL in `.env`

4. Run the server:
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

## API Documentation

Interactive API docs available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Project Structure

```
backend/
├── app/
│   ├── api/              # API route handlers
│   ├── core/             # Core configuration and security
│   ├── crud/             # Database operations
│   ├── db/               # Database setup
│   ├── models/           # SQLAlchemy models
│   ├── schemas/          # Pydantic schemas
│   └── ml/               # ML algorithms
├── main.py               # FastAPI application
├── requirements.txt      # Python dependencies
└── Dockerfile            # Docker configuration
```

## Database Migrations

Using Alembic for database migrations:

```bash
# Create a new migration
alembic revision --autogenerate -m "description"

# Apply migrations
alembic upgrade head
```

## Security Features

Fitoro API includes comprehensive security measures:

### Rate Limiting
- Global: 60 requests/minute per IP
- Auth endpoints: 5 attempts/minute
- Automatic cleanup to prevent memory bloat

### Input Validation
- SQL injection detection and prevention
- XSS protection with input sanitization
- Password strength requirements (8+ chars, uppercase, lowercase, digit, special char)
- Email format validation
- Field-level data validation with Pydantic

### Authentication & Authorization
- JWT token-based authentication
- Password hashing with bcrypt
- Token expiration (30 minutes default)
- User ownership verification on all endpoints
- Role-based access control (trainer/trainee)

### Security Headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Strict-Transport-Security (HSTS)
- Content-Security-Policy (CSP)
- Permissions-Policy

### CORS Protection
- Whitelist of allowed origins
- Explicit allowed methods and headers
- Credentials support for secure cookie handling

See `SECURITY.md` for complete security documentation and testing checklist.

## Production Deployment

### Environment Variables (Required)

Generate a secure secret key:
```bash
openssl rand -hex 32
```

Update your `.env` file:
```env
SECRET_KEY=your-generated-secret-key-here
DATABASE_URL=postgresql://user:password@host:5432/fitoro
ALLOWED_ORIGINS=https://yourdomain.com
DEBUG=False
```

### Azure Deployment

1. **Create Azure Resources:**
   - Azure App Service (Python 3.11)
   - Azure Database for PostgreSQL
   - Azure Blob Storage (optional)

2. **Configure App Service:**
   ```bash
   az webapp config appsettings set --name fitoro-api --resource-group fitoro-rg --settings \
     SECRET_KEY="your-secret-key" \
     DATABASE_URL="postgresql://..." \
     ALLOWED_ORIGINS="https://fitoro.com" \
     DEBUG="False"
   ```

3. **Deploy with GitHub Actions:**
   - Configure secrets in GitHub repository
   - Push to main branch triggers deployment

See `.github/workflows/deploy.yml` for CI/CD pipeline configuration.

## Development

### Run with Docker

```bash
# Build and run with docker-compose
docker-compose up --build

# Run migrations
docker-compose exec api alembic upgrade head

# Create admin user
docker-compose exec api python scripts/create_admin.py
```

### Testing

```bash
# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests
pytest

# Run with coverage
pytest --cov=app tests/
```

### API Testing

Use the included Swagger UI at `http://localhost:8000/docs` or import the Postman collection:

```bash
# Test authentication
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"trainer@fitoro.com","password":"yourpassword"}'

# Test protected endpoint
curl -X GET http://localhost:8000/api/trainees \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## ML Algorithms

The platform includes four ML-powered features:

1. **Plateau Detection** - Identifies training plateaus using variance analysis
2. **Smart Plan Adaptation** - Recommends volume/rest adjustments
3. **Body Composition Projection** - Forecasts weight changes over 8 weeks
4. **Exercise Substitution** - Suggests alternatives based on muscle groups

See `app/ml/README.md` for algorithm details.

## Support

For issues or questions:
- GitHub Issues: https://github.com/fitoro/api/issues
- Documentation: https://docs.fitoro.com
- Security: security@fitoro.com
