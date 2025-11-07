from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI(title="SatyaNetra API", version="0.1.0")

origins = ["http://localhost:5173", "http://127.0.0.1:5173"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    url: str

@app.get("/api/trends")
def get_trends() -> List[Dict[str, Any]]:
    return [
        {"date": "Oct 10", "propaganda": 9, "bots": 3, "velocity": 1.2},
        {"date": "Oct 15", "propaganda": 12, "bots": 4, "velocity": 1.8},
        {"date": "Oct 20", "propaganda": 18, "bots": 6, "velocity": 2.4},
        {"date": "Oct 25", "propaganda": 25, "bots": 9, "velocity": 3.3},
        {"date": "Oct 30", "propaganda": 22, "bots": 8, "velocity": 2.9},
        {"date": "Nov 04", "propaganda": 31, "bots": 12, "velocity": 4.1},
    ]

@app.get("/api/campaigns")
def get_campaigns():
    return [
        {"id": "C-1097", "topic": "Fuel Price Rumors", "lang": ["hi", "mr"], "posts": 432, "bots": 0.37, "mttdHours": 5.6, "risk": 0.82},
        {"id": "C-1125", "topic": "Election Boycott Hashtag", "lang": ["bn", "en"], "posts": 689, "bots": 0.44, "mttdHours": 3.1, "risk": 0.91},
        {"id": "C-1142", "topic": "Celebrity Health Hoax", "lang": ["en", "hi"], "posts": 201, "bots": 0.22, "mttdHours": 11.4, "risk": 0.63},
    ]

@app.get("/api/velocity")
def velocity():
    return [{"date": d["date"], "velocity": d["velocity"]} for d in get_trends()]

@app.get("/api/alerts")
def alerts():
    return [
        {"id": 1, "type": "High", "title": "Coordinated hashtag spike detected", "time": "2m ago"},
        {"id": 2, "type": "Medium", "title": "Duplicate meme cluster (28 imgs)", "time": "12m ago"},
        {"id": 3, "type": "High", "title": "Bot-like retweet ring (17 accts)", "time": "29m ago"},
    ]

@app.post("/api/analyze")
def analyze(req: AnalyzeRequest = Body(...)):
    return {"queued": True, "url": req.url, "message": "Analysis queued. You'll get an alert if it's part of a cluster."}
