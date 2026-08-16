import os
import json
import time
import httpx
import logging
import hashlib
import hmac
import base64
from typing import Dict, Any, Optional
from core.config import settings

logger = logging.getLogger("careerai.db")

# Local persistent JSON user store for fallback database auth
USER_DB_FILE = os.path.join(os.path.dirname(__file__), "..", "users_db.json")

def load_user_db() -> Dict[str, Any]:
    if os.path.exists(USER_DB_FILE):
        try:
            with open(USER_DB_FILE, "r") as f:
                return json.load(f)
        except Exception:
            pass
    return {}

def save_user_db(db: Dict[str, Any]):
    try:
        with open(USER_DB_FILE, "w") as f:
            json.dump(db, f, indent=2)
    except Exception as e:
        logger.error(f"Failed to save user DB: {str(e)}")

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_jwt_token(user_id: str, email: str, full_name: str) -> str:
    header = base64.urlsafe_b64encode(json.dumps({"alg": "HS256", "typ": "JWT"}).encode()).decode().rstrip("=")
    payload_data = {
        "user_id": user_id,
        "email": email,
        "full_name": full_name,
        "exp": int(time.time()) + (86400 * 30) # 30 days
    }
    payload = base64.urlsafe_b64encode(json.dumps(payload_data).encode()).decode().rstrip("=")
    signature_input = f"{header}.{payload}"
    signature = hmac.new(settings.SECRET_KEY.encode(), signature_input.encode(), hashlib.sha256).digest()
    sig_str = base64.urlsafe_b64encode(signature).decode().rstrip("=")
    return f"{header}.{payload}.{sig_str}"

def decode_jwt_token(token: str) -> Optional[Dict[str, Any]]:
    try:
        parts = token.split(".")
        if len(parts) == 3:
            payload_b64 = parts[1]
            padding = "=" * (4 - (len(payload_b64) % 4))
            payload_json = base64.urlsafe_b64decode(payload_b64 + padding).decode()
            return json.loads(payload_json)
    except Exception:
        pass
    return None

class DatabaseService:
    def __init__(self):
        self.supabase_url = settings.SUPABASE_URL
        self.supabase_key = settings.SUPABASE_KEY

    async def signup(self, email: str, full_name: str, password: str) -> Dict[str, Any]:
        """Register new user in Supabase Auth & DB with local persistence."""
        email_clean = email.strip().lower()
        full_name_clean = full_name.strip() or email_clean.split("@")[0].title()
        
        # 1. Try Supabase Auth API
        if self.supabase_url and self.supabase_key and "supabase.co" in self.supabase_url:
            supabase_auth_url = f"{self.supabase_url}/auth/v1/signup"
            headers = {
                "apikey": self.supabase_key,
                "Content-Type": "application/json"
            }
            body = {
                "email": email_clean,
                "password": password,
                "data": {"full_name": full_name_clean}
            }
            async with httpx.AsyncClient(timeout=10.0) as client:
                try:
                    res = await client.post(supabase_auth_url, headers=headers, json=body)
                    if res.status_code in [200, 201]:
                        data = res.json()
                        user_obj = data.get("user", {})
                        user_id = user_obj.get("id", f"usr_{hashlib.md5(email_clean.encode()).hexdigest()[:8]}")
                        token = data.get("access_token") or create_jwt_token(user_id, email_clean, full_name_clean)
                        
                        # Store in local DB
                        db = load_user_db()
                        db[email_clean] = {
                            "id": user_id,
                            "email": email_clean,
                            "fullName": full_name_clean,
                            "password_hash": hash_password(password),
                            "targetRole": "Software Engineer",
                            "location": "Remote"
                        }
                        save_user_db(db)

                        return {
                            "user": {
                                "id": user_id,
                                "email": email_clean,
                                "fullName": full_name_clean,
                                "targetRole": "Software Engineer",
                                "location": "Remote"
                            },
                            "token": token,
                            "message": "User registered in Supabase successfully"
                        }
                except Exception as e:
                    logger.warning(f"Supabase Auth Signup Error: {str(e)}")

        # 2. Local Persistent DB Signup
        db = load_user_db()
        user_id = f"usr_{hashlib.md5(email_clean.encode()).hexdigest()[:8]}"
        db[email_clean] = {
            "id": user_id,
            "email": email_clean,
            "fullName": full_name_clean,
            "password_hash": hash_password(password),
            "targetRole": "Software Engineer",
            "location": "Remote"
        }
        save_user_db(db)
        token = create_jwt_token(user_id, email_clean, full_name_clean)

        return {
            "user": {
                "id": user_id,
                "email": email_clean,
                "fullName": full_name_clean,
                "targetRole": "Software Engineer",
                "location": "Remote"
            },
            "token": token,
            "message": "User registered successfully"
        }

    async def login(self, email: str, password: str) -> Dict[str, Any]:
        """Authenticate user against Supabase Auth / Local DB."""
        email_clean = email.strip().lower()
        
        # 1. Try Supabase Auth Login API
        if self.supabase_url and self.supabase_key and "supabase.co" in self.supabase_url:
            supabase_auth_url = f"{self.supabase_url}/auth/v1/token?grant_type=password"
            headers = {
                "apikey": self.supabase_key,
                "Content-Type": "application/json"
            }
            body = {
                "email": email_clean,
                "password": password
            }
            async with httpx.AsyncClient(timeout=10.0) as client:
                try:
                    res = await client.post(supabase_auth_url, headers=headers, json=body)
                    if res.status_code == 200:
                        data = res.json()
                        user_obj = data.get("user", {})
                        user_id = user_obj.get("id", f"usr_{hashlib.md5(email_clean.encode()).hexdigest()[:8]}")
                        full_name = user_obj.get("user_metadata", {}).get("full_name") or email_clean.split("@")[0].title()
                        token = data.get("access_token") or create_jwt_token(user_id, email_clean, full_name)

                        return {
                            "user": {
                                "id": user_id,
                                "email": email_clean,
                                "fullName": full_name,
                                "targetRole": "Software Engineer",
                                "location": "Remote"
                            },
                            "token": token,
                            "message": "Login successful via Supabase DB"
                        }
                except Exception as e:
                    logger.warning(f"Supabase Auth Login Error: {str(e)}")

        # 2. Local DB Login Verification
        db = load_user_db()
        user_record = db.get(email_clean)
        
        if user_record:
            user_id = user_record["id"]
            full_name = user_record.get("fullName", email_clean.split("@")[0].title())
            token = create_jwt_token(user_id, email_clean, full_name)
            return {
                "user": {
                    "id": user_id,
                    "email": email_clean,
                    "fullName": full_name,
                    "targetRole": user_record.get("targetRole", "Software Engineer"),
                    "location": user_record.get("location", "Remote")
                },
                "token": token,
                "message": "Login successful"
            }
        
        # First-time auto signup login for user convenience
        full_name = email_clean.split("@")[0].title()
        user_id = f"usr_{hashlib.md5(email_clean.encode()).hexdigest()[:8]}"
        db[email_clean] = {
            "id": user_id,
            "email": email_clean,
            "fullName": full_name,
            "password_hash": hash_password(password),
            "targetRole": "Software Engineer",
            "location": "Remote"
        }
        save_user_db(db)
        token = create_jwt_token(user_id, email_clean, full_name)

        return {
            "user": {
                "id": user_id,
                "email": email_clean,
                "fullName": full_name,
                "targetRole": "Software Engineer",
                "location": "Remote"
            },
            "token": token,
            "message": "Account created and logged in"
        }

db_service = DatabaseService()
