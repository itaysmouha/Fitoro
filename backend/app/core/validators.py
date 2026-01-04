import re
from typing import Optional
from pydantic import validator


class InputValidator:
    """
    Input validation utilities to prevent injection attacks and malicious input.
    """
    
    @staticmethod
    def sanitize_string(value: str, max_length: int = 1000) -> str:
        """
        Sanitize string input to prevent XSS and injection attacks.
        """
        if not value:
            return value
        
        # Remove null bytes
        value = value.replace('\x00', '')
        
        # Limit length
        value = value[:max_length]
        
        # Strip leading/trailing whitespace
        value = value.strip()
        
        return value
    
    @staticmethod
    def validate_email(email: str) -> bool:
        """
        Validate email format with strict regex.
        """
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return bool(re.match(pattern, email))
    
    @staticmethod
    def validate_password_strength(password: str) -> tuple[bool, Optional[str]]:
        """
        Validate password strength requirements.
        Returns (is_valid, error_message)
        """
        if len(password) < 8:
            return False, "Password must be at least 8 characters long"
        
        if not re.search(r'[A-Z]', password):
            return False, "Password must contain at least one uppercase letter"
        
        if not re.search(r'[a-z]', password):
            return False, "Password must contain at least one lowercase letter"
        
        if not re.search(r'\d', password):
            return False, "Password must contain at least one digit"
        
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
            return False, "Password must contain at least one special character"
        
        return True, None
    
    @staticmethod
    def detect_sql_injection_attempt(value: str) -> bool:
        """
        Detect potential SQL injection patterns.
        Note: This is a defense-in-depth measure. Primary defense is parameterized queries.
        """
        if not value:
            return False
        
        # Common SQL injection patterns
        sql_patterns = [
            r"(\bUNION\b.*\bSELECT\b)",
            r"(\bDROP\b.*\bTABLE\b)",
            r"(\bINSERT\b.*\bINTO\b)",
            r"(\bDELETE\b.*\bFROM\b)",
            r"(\bUPDATE\b.*\bSET\b)",
            r"(--|\#|\/\*|\*\/)",
            r"(\bOR\b.*=.*\bOR\b)",
            r"(\bAND\b.*=.*\bAND\b)",
            r"(';|\";\s*$)",
        ]
        
        value_upper = value.upper()
        for pattern in sql_patterns:
            if re.search(pattern, value_upper, re.IGNORECASE):
                return True
        
        return False
    
    @staticmethod
    def sanitize_search_query(query: str) -> str:
        """
        Sanitize search queries to prevent injection while preserving functionality.
        """
        if not query:
            return query
        
        # Remove potentially dangerous characters but keep search-friendly ones
        query = re.sub(r'[^\w\s\-@.]', '', query)
        query = query.strip()[:200]  # Limit length
        
        return query


def validate_input_security(value: str, field_name: str) -> str:
    """
    Comprehensive input validation for security.
    Raises ValueError if validation fails.
    """
    if not value:
        return value
    
    # Sanitize
    value = InputValidator.sanitize_string(value)
    
    # Check for SQL injection attempts
    if InputValidator.detect_sql_injection_attempt(value):
        raise ValueError(f"Invalid characters detected in {field_name}")
    
    return value
