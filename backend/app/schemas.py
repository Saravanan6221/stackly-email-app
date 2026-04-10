from pydantic import BaseModel, EmailStr

class EmailCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

class EmailResponse(EmailCreate):
    id: int

    class Config:
        from_attributes = True
