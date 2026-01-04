# Fitoro API Security Documentation

This document outlines the security measures implemented in the Fitoro API to protect against common vulnerabilities and attacks.

## Security Features Implemented

### 1. Rate Limiting ✅

**Protection Against**: Brute force attacks, API abuse, DoS attacks

**Implementation**:
- Global rate limit: 60 requests per minute per IP address
- Strict limits on authentication endpoints: 5 login attempts per minute
- Automatic cleanup of old tracking data to prevent memory bloat
- Returns `HTTP 429 Too Many Requests` when limits exceeded

**Configuration**: See `backend/app/middleware/rate_limit.py`

**Testing**:
```bash
# Test rate limiting
for i in {1..10}; do curl -X POST http://localhost:8000/api/auth/login; done
```

### 2. No API Keys in Client Code ✅

**Protection Against**: Credential exposure, unauthorized access

**Implementation**:
- Backend API URL stored in environment variables (`VITE_API_BASE_URL`)
- JWT tokens used for authentication (stored in localStorage, sent via Authorization header)
- No hardcoded secrets or API keys in frontend code
- Tokens automatically included in API requests via axios interceptors

**Best Practices**:
- Tokens expire after 30 minutes (configurable)
- Tokens stored securely in localStorage (consider httpOnly cookies for production)
- Backend validates all tokens before processing requests

### 3. Authentication on All Internal Endpoints ✅

**Protection Against**: Unauthorized access to sensitive data

**Implementation**:
- All protected endpoints use `get_current_user` dependency
- JWT token validation on every request
- User ownership verification (trainers can only access their own trainees)
- Role-based access control (trainer vs trainee roles)

**Example**:
```python
@router.get("/", response_model=List[TraineeResponse])
async def get_trainees(
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user)  # ✅ Auth required
):
    # Only returns trainees belonging to this trainer
    trainees = await trainee_crud.get_multi_by_trainer(db, trainer_id=current_user.id)
    return trainees
```

### 4. CORS Configuration ✅

**Protection Against**: Cross-origin attacks, unauthorized frontend access

**Implementation**:
- Whitelist of allowed origins (configured in `.env`)
- Explicit allowed methods (GET, POST, PUT, DELETE, PATCH)
- Explicit allowed headers (Authorization, Content-Type)
- Credentials support enabled for cookie-based auth
- Preflight request caching (1 hour)

**Production Configuration**:
```env
ALLOWED_ORIGINS=["https://fitoro.com", "https://app.fitoro.com"]
```

**Development Configuration**:
```env
ALLOWED_ORIGINS=["http://localhost:3000", "http://localhost:5173"]
```

### 5. Input Validation & Injection Prevention ✅

**Protection Against**: SQL injection, XSS, prompt injection, data corruption

**Implementation**:

#### a) SQL Injection Prevention
- **Primary Defense**: SQLAlchemy ORM with parameterized queries (automatic)
- **Secondary Defense**: Input sanitization and pattern detection
- SQL injection pattern detection in `InputValidator.detect_sql_injection_attempt()`
- Blocks common patterns: UNION SELECT, DROP TABLE, etc.

#### b) XSS Prevention
- String sanitization removes null bytes and dangerous characters
- Maximum length limits on all text fields
- HTML/script tag filtering
- Content Security Policy headers prevent inline script execution

#### c) Pydantic Schema Validation
All endpoints validate input using Pydantic schemas:
```python
class TraineeBase(BaseModel):
    name: str
    age: int
    weight: float
    
    @field_validator('age')
    @classmethod
    def validate_age(cls, v):
        if v < 13 or v > 120:
            raise ValueError('Age must be between 13 and 120')
        return v
```

#### d) Password Strength Requirements
- Minimum 8 characters
- Must contain: uppercase, lowercase, digit, special character
- Enforced at schema level before reaching database

#### e) Email Validation
- Strict regex pattern matching
- Format validation via Pydantic's `EmailStr`

### 6. Security Headers ✅

**Protection Against**: Clickjacking, MIME sniffing, XSS

**Implemented Headers**:
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000; includeSubDomains
Content-Security-Policy: default-src 'self'; script-src 'self'
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### 7. Password Security ✅

**Protection Against**: Credential theft, rainbow table attacks

**Implementation**:
- Bcrypt hashing with automatic salt generation
- Passwords never stored in plaintext
- Password strength validation before hashing
- Secure password comparison using `passlib`

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)
```

### 8. Trusted Host Middleware (Production) ✅

**Protection Against**: Host header injection attacks

**Implementation**:
- Validates incoming Host headers
- Only enabled in production (`DEBUG=False`)
- Whitelist of allowed hosts

## Additional Security Recommendations

### For Production Deployment

1. **Environment Variables**
   ```bash
   # Use strong secret keys (generate with: openssl rand -hex 32)
   SECRET_KEY="your-production-secret-key-min-32-chars"
   
   # Use secure database credentials
   DATABASE_URL="postgresql://secure_user:strong_password@db:5432/fitoro"
   
   # Restrict CORS origins
   ALLOWED_ORIGINS=["https://fitoro.com"]
   
   # Disable debug mode
   DEBUG=False
   ```

2. **HTTPS Enforcement**
   - Deploy behind reverse proxy (nginx/Azure App Service)
   - Enable SSL/TLS certificates
   - Force HTTPS redirects
   - HSTS header already configured

3. **Database Security**
   - Use connection pooling
   - Enable SSL connections to database
   - Regular backups
   - Principle of least privilege for database users

4. **Token Security**
   - Consider shorter token expiration times
   - Implement refresh token rotation
   - Use httpOnly cookies instead of localStorage
   - Implement token blacklisting for logout

5. **Monitoring & Logging**
   - Log all authentication attempts
   - Monitor rate limit violations
   - Set up alerts for suspicious activity
   - Use Azure Monitor / Application Insights

6. **Dependency Security**
   ```bash
   # Regularly update dependencies
   pip install --upgrade pip
   pip-audit  # Check for known vulnerabilities
   ```

7. **API Documentation**
   - Disable Swagger UI in production (`docs_url=None`)
   - Already configured: shows only when `DEBUG=True`

## Security Testing Checklist

- [ ] Test rate limiting on login endpoint
- [ ] Verify unauthorized requests return 401
- [ ] Test CORS with different origins
- [ ] Attempt SQL injection in search fields
- [ ] Try XSS payloads in text inputs
- [ ] Verify password strength requirements
- [ ] Test token expiration
- [ ] Verify user can only access their own data
- [ ] Check security headers in responses
- [ ] Test with invalid/expired tokens

## Vulnerability Disclosure

If you discover a security vulnerability, please email: security@fitoro.com

**Do not** create public GitHub issues for security vulnerabilities.
```

```env file="" isHidden
