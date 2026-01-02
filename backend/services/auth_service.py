from sqlmodel import Session, select
from models import User
from auth import get_password_hash, verify_password
from fastapi import HTTPException
import secrets
import string

def register_user(session: Session, user_create: User) -> User:
    # Check existing
    statement = select(User).where(User.email == user_create.email)
    existing_user = session.exec(statement).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Hash password
    # Note: user_create.hashed_password initially holds the plain password passed from route
    user_create.hashed_password = get_password_hash(user_create.hashed_password)
    session.add(user_create)
    session.commit()
    session.refresh(user_create)
    return user_create


def authenticate_user(session: Session, email: str, password: str):
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()
    if not user:
        return False
    if not verify_password(password, user.hashed_password):
        return False
    return user

def get_or_create_social_user(session: Session, email: str) -> User:
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()
    if user:
        return user
    
    # Create new user with random password
    chars = string.ascii_letters + string.digits
    random_password = ''.join(secrets.choice(chars) for i in range(24))
    hashed = get_password_hash(random_password)
    
    new_user = User(email=email, hashed_password=hashed)
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    return new_user