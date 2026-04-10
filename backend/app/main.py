from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .database import Base, engine, SessionLocal
from .models import EmailMessage
from .schemas import EmailCreate

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Email Application API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def health():
    return {"message": "API is running 🚀"}

@app.post("/emails")
def create_email(payload: EmailCreate, db: Session = Depends(get_db)):
    item = EmailMessage(
        name=payload.name,
        email=payload.email,
        subject=payload.subject,
        message=payload.message
    )
    db.add(item)
    db.commit()
    db.refresh(item)

    return {
        "message": "Email saved successfully",
        "data": {
            "id": item.id,
            "name": item.name,
            "email": item.email,
            "subject": item.subject,
            "message": item.message
        }
    }

@app.get("/emails")
def get_emails(db: Session = Depends(get_db)):
    return db.query(EmailMessage).order_by(EmailMessage.id.desc()).all()
