import requests
import json
import random

class LeetCodeScraper:
    def __init__(self):
        self.url = "https://leetcode.com/graphql"
    
    def fetch_stats(self, username):
        query = """query getUserProfile($username: String!) { matchedUser(username: $username) { username submissionCalendar submitStats: submitStatsGlobal { acSubmissionNum { difficulty count submissions } } tagProblemCounts { advanced { tagName tagSlug problemsSolved } intermediate { tagName tagSlug problemsSolved } fundamental { tagName tagSlug problemsSolved } } } }"""
        variables = {"username": username}
        try:
            response = requests.post(self.url, json={'query': query, 'variables': variables}, headers={'Content-Type': 'application/json', 'Referer': 'https://leetcode.com'})
            data = response.json()
            user_data = data.get("data", {}).get("matchedUser", {})
            if not user_data: return {}
            stats_list = user_data['submitStats']['acSubmissionNum']
            basic_stats = {"total_solved": stats_list[0]['count'], "easy_solved": stats_list[1]['count'], "medium_solved": stats_list[2]['count'], "hard_solved": stats_list[3]['count']}
            calendar = json.loads(user_data.get('submissionCalendar', '{}'))
            tag_counts = {}
            raw_tags = user_data.get('tagProblemCounts', {})
            for cat in ['advanced', 'intermediate', 'fundamental']:
                for tag in raw_tags.get(cat, []):
                    tag_counts[tag['tagName']] = tag['problemsSolved']
            return {"stats": basic_stats, "heatmap": calendar, "topics": tag_counts}
        except: return {}

    def fetch_problems_by_tag(self, tag_slug, difficulty="MEDIUM", limit=15):
        """
        Fetches problems via GraphQL. 
        FIX: Removed categorySlug to search ALL problems.
        """
        query = """
        query problemsetQuestionList($categorySlug: String, $limit: Int, $skip: Int, $filters: QuestionListFilterInput) {
          problemsetQuestionList: questionList(
            categorySlug: $categorySlug
            limit: $limit
            skip: $skip
            filters: $filters
          ) {
            total: totalNum
            questions: data {
              difficulty
              isPaidOnly
              title
              titleSlug
            }
          }
        }
        """
        
        variables = {
            "categorySlug": "", 
            "limit": limit,
            "skip": 0,
            "filters": {
                "tags": [tag_slug],
                "difficulty": difficulty.upper()
            }
        }
        
        try:
            response = requests.post(
                self.url, 
                json={'query': query, 'variables': variables},
                headers={'Content-Type': 'application/json', 'Referer': 'https://leetcode.com'}
            )
            
            data = response.json()
            questions = data.get("data", {}).get("problemsetQuestionList", {}).get("questions", [])
            
            cleaned = []
            for q in questions:
                if not q.get('isPaidOnly', False):
                    cleaned.append({
                        "title": q['title'],
                        "url": f"https://leetcode.com/problems/{q['titleSlug']}/",
                        "difficulty": q['difficulty']
                    })
            
            return cleaned
            
        except Exception as e:
            print(f"Scraper Error: {e}")
            return []

class CodeforcesScraper:
    def __init__(self): self.base_url = "https://codeforces.com/api/"
    def fetch_user_info(self, handle):
        try:
            r = requests.get(f"{self.base_url}user.info?handles={handle}").json()
            return r['result'][0] if r['status'] == 'OK' else {"error": "Err"}
        except: return {"error": "Err"}
    def fetch_submissions(self, handle):
        try:
            r = requests.get(f"{self.base_url}user.status?handle={handle}&from=1&count=1000").json()
            if r['status'] != 'OK': return {}
            tags = {}
            heatmap = {}
            verdict = {"OK":0, "WRONG_ANSWER":0, "TIME_LIMIT":0}
            for s in r['result']:
                v = s.get('verdict')
                if v in verdict: verdict[v]+=1
                if v == 'OK':
                    for t in s.get('problem', {}).get('tags', []): tags[t] = tags.get(t,0)+1
                ts = s.get('creationTimeSeconds')
                if ts: heatmap[ts] = heatmap.get(ts,0)+1
            return {"verdict_stats": verdict, "topics": tags, "heatmap": heatmap}
        except: return {}