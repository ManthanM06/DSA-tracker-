from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
from .scrapers import LeetCodeScraper, CodeforcesScraper
from core.analyzer import UserAnalyzer 

app = FastAPI()

class UserRequest(BaseModel):
    leetcode_username: Optional[str] = None
    codeforces_username: Optional[str] = None

@app.get("/")
def home():
    return {"message": "DSA Analytics Engine V2 is Running!"}

@app.post("/fetch-stats")
def get_user_stats(request: UserRequest):
    lc_scraper = LeetCodeScraper()
    cf_scraper = CodeforcesScraper()
    
    response_data = {
        "leetcode": None,
        "codeforces": None
    }
    
    # --- LEETCODE ---
    if request.leetcode_username:
        print(f"Fetching LeetCode: {request.leetcode_username}")
        # Returns { stats, heatmap, topics }
        response_data["leetcode"] = lc_scraper.fetch_stats(request.leetcode_username)
    
    # --- CODEFORCES ---
    if request.codeforces_username:
        print(f"Fetching Codeforces: {request.codeforces_username}")
        cf_info = cf_scraper.fetch_user_info(request.codeforces_username)
        
        if "error" not in cf_info:
            # Returns { verdict_stats, topics, heatmap }
            cf_subs = cf_scraper.fetch_submissions(request.codeforces_username)
            response_data["codeforces"] = {
                "profile": cf_info,
                "analytics": cf_subs
            }
        else:
            response_data["codeforces"] = {"error": cf_info["error"]}
            
    return response_data

@app.post("/generate-roadmap")
def generate_roadmap(request: UserRequest):
    lc_scraper = LeetCodeScraper()
    cf_scraper = CodeforcesScraper()
    
    # 1. Fetch fresh data (or pass it in request to save time)
    lc_data = {}
    cf_data = {}
    
    if request.leetcode_username:
        lc_data = lc_scraper.fetch_stats(request.leetcode_username)
    
    if request.codeforces_username:
        cf_info = cf_scraper.fetch_user_info(request.codeforces_username)
        if "error" not in cf_info:
            cf_subs = cf_scraper.fetch_submissions(request.codeforces_username)
            cf_data = {"analytics": cf_subs}

    # 2. Analyze
    analyzer = UserAnalyzer(lc_data, cf_data)
    focus_areas = analyzer.find_weaknesses()
    weekly_plan = analyzer.generate_weekly_plan(focus_areas)
    
    return {
        "focus_areas": focus_areas,
        "plan": weekly_plan
    }