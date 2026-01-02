from fastapi import APIRouter, Depends, HTTPException, status, Request
from fastapi.responses import RedirectResponse
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import Session
from database import get_session
from models import User
from services.auth_service import register_user, authenticate_user, get_or_create_social_user
from auth import create_access_token, get_current_user
from pydantic import BaseModel
import os
import httpx
from urllib.parse import urlencode

router = APIRouter(prefix="/api/auth", tags=["auth"])


class UserCreate(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


@router.get("/me", response_model=User, response_model_exclude={"hashed_password"})
def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user


@router.post(
    "/register", response_model=User, response_model_exclude={"hashed_password"}
)
def register(user_in: UserCreate, session: Session = Depends(get_session)):
    user = User(email=user_in.email, hashed_password=user_in.password)
    return register_user(session, user)


@router.post("/login", response_model=Token)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    session: Session = Depends(get_session),
):
    user = authenticate_user(session, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token = create_access_token(data={"sub": str(user.id)})
    return {"access_token": access_token, "token_type": "bearer"}

# --- Google OAuth ---
@router.get("/login/google")
async def login_google():
    client_id = os.environ.get("GOOGLE_CLIENT_ID")
    if not client_id:
        raise HTTPException(status_code=500, detail="Google Client ID not configured")
    
    redirect_uri = "http://localhost:8000/api/auth/callback/google"
    params = {
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "response_type": "code",
        "scope": "openid email profile",
        "access_type": "offline",
        "prompt": "consent"
    }
    url = f"https://accounts.google.com/o/oauth2/v2/auth?{urlencode(params)}"
    return RedirectResponse(url)

@router.get("/callback/google")
async def callback_google(code: str, session: Session = Depends(get_session)):
    try:
        client_id = os.environ.get("GOOGLE_CLIENT_ID")
        client_secret = os.environ.get("GOOGLE_CLIENT_SECRET")
        if not client_id or not client_secret:
            print("Error: Missing Google credentials in env")
            raise HTTPException(status_code=500, detail="Google credentials not configured")

        redirect_uri = "http://localhost:8000/api/auth/callback/google"
        
        token_url = "https://oauth2.googleapis.com/token"
        async with httpx.AsyncClient() as client:
            resp = await client.post(token_url, data={
                "client_id": client_id,
                "client_secret": client_secret,
                "code": code,
                "grant_type": "authorization_code",
                "redirect_uri": redirect_uri,
            })
            token_data = resp.json()
            if "error" in token_data:
                print(f"Google Token Error: {token_data}")
                raise HTTPException(status_code=400, detail=f"Google Error: {token_data.get('error_description')}")
            
            access_token = token_data.get("access_token")
            if not access_token:
                 print(f"No access token in response: {token_data}")
                 raise HTTPException(status_code=400, detail="Failed to retrieve access token from Google")

            user_info_resp = await client.get("https://www.googleapis.com/oauth2/v3/userinfo", headers={"Authorization": f"Bearer {access_token}"})
            user_info = user_info_resp.json()
            
        email = user_info.get("email")
        if not email:
            print(f"No email in user info: {user_info}")
            raise HTTPException(status_code=400, detail="Email not found in Google profile")
        
        user = get_or_create_social_user(session, email)
        app_token = create_access_token(data={"sub": str(user.id)})
        
        # Redirect to frontend with token
        return RedirectResponse(f"http://localhost:3000/login?token={app_token}")
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal Server Error during Google Auth: {str(e)}")

# --- GitHub OAuth ---
@router.get("/login/github")
async def login_github():
    client_id = os.environ.get("GITHUB_CLIENT_ID")
    if not client_id:
        raise HTTPException(status_code=500, detail="GitHub Client ID not configured")
    
    redirect_uri = "http://localhost:8000/api/auth/callback/github"
    params = {
        "client_id": client_id,
        "redirect_uri": redirect_uri,
        "scope": "user:email",
    }
    url = f"https://github.com/login/oauth/authorize?{urlencode(params)}"
    return RedirectResponse(url)

@router.get("/callback/github")
async def callback_github(code: str, session: Session = Depends(get_session)):
    try:
        client_id = os.environ.get("GITHUB_CLIENT_ID")
        client_secret = os.environ.get("GITHUB_CLIENT_SECRET")
        if not client_id or not client_secret:
            print("Error: Missing GitHub credentials in env")
            raise HTTPException(status_code=500, detail="GitHub credentials not configured")
        
        token_url = "https://github.com/login/oauth/access_token"
        async with httpx.AsyncClient() as client:
            resp = await client.post(token_url, data={
                "client_id": client_id,
                "client_secret": client_secret,
                "code": code,
            }, headers={"Accept": "application/json"})
            token_data = resp.json()
            
            if "error" in token_data:
                 print(f"GitHub Token Error: {token_data}")
                 raise HTTPException(status_code=400, detail=f"GitHub Error: {token_data.get('error_description')}")
            
            access_token = token_data.get("access_token")
            if not access_token:
                 print(f"No access token in response: {token_data}")
                 raise HTTPException(status_code=400, detail="Failed to retrieve access token from GitHub")

            user_resp = await client.get("https://api.github.com/user", headers={"Authorization": f"Bearer {access_token}"})
            user_data = user_resp.json()
            
            email = user_data.get("email")
            if not email:
                # Fetch emails if private
                emails_resp = await client.get("https://api.github.com/user/emails", headers={"Authorization": f"Bearer {access_token}"})
                emails = emails_resp.json()
                for e in emails:
                    if e["primary"] and e["verified"]:
                        email = e["email"]
                        break
        
        if not email:
            print("No verified email found for GitHub user")
            raise HTTPException(status_code=400, detail="Verified email not found in GitHub profile")

        user = get_or_create_social_user(session, email)
        app_token = create_access_token(data={"sub": str(user.id)})
        
        return RedirectResponse(f"http://localhost:3000/login?token={app_token}")
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal Server Error during GitHub Auth: {str(e)}")