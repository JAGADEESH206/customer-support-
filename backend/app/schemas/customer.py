from typing import Optional
from pydantic import BaseModel, Field

class CustomerCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100, description="Customer full name")
    email: str = Field(..., description="Customer email")
    phone: Optional[str] = Field(None, description="Customer phone number")
    company: Optional[str] = Field(None, description="Customer company")

class CustomerUpdate(BaseModel):
    name: Optional[str] = Field(None, max_length=100, description="Customer full name")
    phone: Optional[str] = Field(None, description="Customer phone number")
    company: Optional[str] = Field(None, description="Customer company")

class CustomerResponse(BaseModel):
    id: int
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True