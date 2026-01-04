from pydantic import BaseModel, EmailStr, field_validator, ValidationError
from app.core.validators import InputValidator, validate_input_security


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: str | None = None


class UserBase(BaseModel):
    email: EmailStr
    name: str
    
    @field_validator('name')
    @classmethod
    def validate_name(cls, v):
        if not v or not v.strip():
            raise ValueError('Name cannot be empty')
        return validate_input_security(v, 'name')


class UserCreate(UserBase):
    password: str
    
    @field_validator('password')
    @classmethod
    def validate_password(cls, v):
        is_valid, error_message = InputValidator.validate_password_strength(v)
        if not is_valid:
            raise ValueError(error_message)
        return v
    
    @field_validator('email')
    @classmethod
    def validate_email_format(cls, v):
        if not InputValidator.validate_email(str(v)):
            raise ValueError('Invalid email format')
        return v


class UserResponse(UserBase):
    id: str
    role: str
    is_active: bool
    
    class Config:
        from_attributes = True
