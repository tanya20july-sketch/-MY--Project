
from sqlalchemy import Column, Integer, String, DateTime, func
from database import Base

class Idea(Base):
    __tablename__ = "ideas"

    id = Column(Integer, primary_key=True, index=True)
    idea = Column(String(2000), nullable=False)
    status = Column(String(50), default="Received")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
