from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import require_role
from app.models.user import User
from app.models.property import Property
from app.schemas.user import UserResponse
from typing import List

router = APIRouter(prefix="/admin", tags=["Admin"])
admin_only = require_role("admin")


@router.get("/users", response_model=List[UserResponse])
def list_users(db: Session = Depends(get_db), _=Depends(admin_only)):
    return db.query(User).all()


@router.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db), _=Depends(admin_only)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        from fastapi import HTTPException
        raise HTTPException(404, "User not found")
    db.delete(user)
    db.commit()
    return {"message": "User deleted"}


@router.get("/properties/all")
def all_properties(db: Session = Depends(get_db), _=Depends(admin_only)):
    return db.query(Property).count()
