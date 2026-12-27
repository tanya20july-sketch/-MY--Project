
from fastapi import FastAPI
from pydantic import BaseModel, Field
from database import SessionLocal
from models import Idea as IdeaModel

app = FastAPI(
    title="AI Software Development Platform",
    description="An AI-powered platform to assist software development.",
    version="1.0.0"
)

# Data model for user's software idea
class IdeaRequest(BaseModel):
    idea: str = Field(
        min_length=10,
        max_length=2000,
        description="Describe your software idea"
    )

# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Software Development Platform!",
        "status": "Project is running successfully"
    }

# Idea submission API

@app.post("/ideas")
def submit_idea(request: IdeaRequest):

    # Step 1: Create database session
    db = SessionLocal()

    try:
        # Step 2: Create a database object
        new_idea = IdeaModel(
            idea=request.idea
        )

        # Step 3: Add idea to database session
        db.add(new_idea)

        # Step 4: Save changes permanently
        db.commit()

        # Step 5: Get the saved record
        db.refresh(new_idea)

        return {
            "message": "Your idea has been saved successfully!",
            "id": new_idea.id,
            "submitted_idea": new_idea.idea,
            "status": new_idea.status
        }

    except Exception:
        db.rollback()
        raise

    finally:
        # Step 6: Close database session
        db.close()
