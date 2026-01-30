import json
import os
from typing import List, Optional, Dict

DB_FILE = "users.json"

def get_users() -> Dict:
    if not os.path.exists(DB_FILE):
        return {}
    with open(DB_FILE, "r") as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return {}

def save_user(username: str, user_data: dict):
    users = get_users()
    users[username] = user_data
    with open(DB_FILE, "w") as f:
        json.dump(users, f, indent=4)

def get_user(username: str) -> Optional[dict]:
    users = get_users()
    return users.get(username)
