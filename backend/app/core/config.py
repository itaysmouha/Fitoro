from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    # API Settings
    PROJECT_NAME: str = "Fitoro API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    DEBUG: bool = True
    ALLOWED_HOSTS: List[str] = ["localhost", "127.0.0.1", "*.azurewebsites.net"]
    
    # Security
    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    MAX_LOGIN_ATTEMPTS: int = 5
    LOGIN_ATTEMPT_WINDOW_MINUTES: int = 15
    PASSWORD_MIN_LENGTH: int = 8
    REQUIRE_PASSWORD_SPECIAL_CHAR: bool = True
    
    # Database
    DATABASE_URL: str = "postgresql://user:password@localhost:5432/fitoro"
    
    # CORS
    ALLOWED_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173"]
    
    # Azure Blob Storage (optional)
    AZURE_STORAGE_CONNECTION_STRING: str | None = None
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
