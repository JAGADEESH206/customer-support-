from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional
import os

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# ... (additional dependency functions would go here)