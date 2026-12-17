import hashlib
import os
from datetime import datetime, timedelta
from jose import JWTError, jwt
from typing import Optional, Dict, Any

def hash_password(password: str) -> str:
    """Hash a password using SHA-256 with salt"""
    salt = os.getenv("PASSWORD_SALT", "supportmind-salt-default")
    return hashlib.sha256((password + salt).encode()).hexdigest()

def verify_password(password: str, hashed: str) -> bool:
    """Verify a password against its hash"""
    salt = os.getenv("PASSWORD_SALT", "supportmind-salt-default")
    return hash_password(password) == hashed

def create_access_token(
    data: Dict[str, Any],
    expires_delta: Optional[timedelta] = None
) -> str:
    """Create a JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(
        to_encode,
        os.getenv("SECRET_KEY", "your-secret-key"),
        algorithm=os.getenv("ALGORITHM", "HS256")
    )
    return encoded_jwt

def decode_token(token: str) -> Optional[Dict[str, Any]]:
    """Decode and validate a JWT token"""
    try:
        payload = jwt.decode(
            token,
            os.getenv("SECRET_KEY", "your-secret-key"),
            algorithms=[os.getenv("ALGORITHM", "HS256")]
        )
        return payload
    except JWTError:
        return None