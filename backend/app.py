from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI(title="Book Finder Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

users = {}  # simple in-memory store: {username: {"favorites": []}}
GOOGLE_BOOKS_API = "https://www.googleapis.com/books/v1/volumes"

@app.get("/")
def health():
    return {"status": "ok"}

@app.post("/login")
def login(payload: dict):
    username = payload.get("username")
    if not username:
        raise HTTPException(status_code=400, detail="username required")
    if username not in users:
        users[username] = {"favorites": []}
    return {"message": f"welcome {username}"}

@app.get("/search")
def search(q: str):
    params = {"q": q, "maxResults": 20}
    res = requests.get(GOOGLE_BOOKS_API, params=params, timeout=10)
    res.raise_for_status()
    data = res.json()
    items = data.get("items", []) or []
    books = []
    for item in items:
        vid = item.get("id")
        v = item.get("volumeInfo", {})
        books.append({
            "id": vid,
            "title": v.get("title", "No Title"),
            "authors": v.get("authors", ["Unknown"]),
            "publishedDate": v.get("publishedDate", "Unknown"),
            "description": v.get("description", "") or "",
            "thumbnail": v.get("imageLinks", {}).get("thumbnail", ""),
        })
    return books

@app.get("/book/{book_id}")
def book_detail(book_id: str):
    res = requests.get(f"{GOOGLE_BOOKS_API}/{book_id}", timeout=10)
    if res.status_code != 200:
        raise HTTPException(status_code=404, detail="book not found")
    data = res.json()
    v = data.get("volumeInfo", {})
    return {
        "id": data.get("id"),
        "title": v.get("title", "No Title"),
        "authors": v.get("authors", ["Unknown"]),
        "publishedDate": v.get("publishedDate", "Unknown"),
        "description": v.get("description", "") or "",
        "thumbnail": v.get("imageLinks", {}).get("thumbnail", ""),
    }

@app.post("/favorites/add")
def add_favorite(payload: dict):
    username = payload.get("username")
    book = payload.get("book")
    if not username or not book:
        raise HTTPException(status_code=400, detail="username and book required")
    if username not in users:
        raise HTTPException(status_code=400, detail="user not found")
    existing = [b for b in users[username]["favorites"] if b.get("id") == book.get("id")]
    if not existing:
        users[username]["favorites"].append(book)
    return {"message": "added"}

@app.get("/favorites/{username}")
def get_favorites(username: str):
    if username not in users:
        raise HTTPException(status_code=400, detail="user not found")
    return users[username]["favorites"]

@app.post("/favorites/remove")
def remove_favorite(payload: dict):
    username = payload.get("username")
    book = payload.get("book")
    if not username or not book:
        raise HTTPException(status_code=400, detail="username and book required")
    if username not in users:
        raise HTTPException(status_code=400, detail="user not found")
    users[username]["favorites"] = [b for b in users[username]["favorites"] if b.get("id") != book.get("id")]
    return {"message": "removed"}
