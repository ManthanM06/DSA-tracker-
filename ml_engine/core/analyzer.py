import random
from datetime import datetime, timedelta
from api.scrapers import LeetCodeScraper 

class UserAnalyzer:
    def __init__(self, leetcode_data, codeforces_data):
        self.lc = leetcode_data or {}
        self.cf = codeforces_data or {}
        self.scraper = LeetCodeScraper()

    def get_leetcode_slug(self, topic_name):
        topic = topic_name.lower().strip()

        mapping = {
            "arrays": "array",
            "strings": "string",
            "data structures": "design",
            "ordered set": "binary-search-tree",
            "dsu": "union-find",
            "trees": "tree",
            "graphs": "graph",
            "matrices": "matrix",
            "stacks": "stack",
            "queues": "queue",
            "heap": "heap",
            "linked list": "linked-list",
            "dp": "dynamic-programming",
            "dynamic programming": "dynamic-programming",
            "math": "math",
            "number theory": "math",
            "geometry": "geometry",
            "greedy": "greedy",
            "brute force": "backtracking",
            "constructive algorithms": "greedy",
            "sortings": "sorting",
            "binary search": "binary-search",
            "two pointers": "two-pointers",
            "dfs and similar": "depth-first-search",
            "bfs": "breadth-first-search",
            "bitmasks": "bit-manipulation",
            "probabilities": "math",
            "game theory": "game-theory",
            "implementation": "simulation"
        }

        if topic in mapping:
            return mapping[topic]

        # fallback: replace spaces with hyphen 
        return topic.replace(" ", "-")

    def find_weaknesses(self):
        weaknesses = []
        
        # 1. Merge Topics
        lc_topics = self.lc.get('topics', {}) or {}
        
        # Safe access for nested CF data
        cf_analytics = {}
        if self.cf and 'analytics' in self.cf:
            cf_analytics = self.cf['analytics']
        
        cf_topics = cf_analytics.get('topics', {}) or {}
        
        all_topics = lc_topics.copy()
        for t, count in cf_topics.items():
            all_topics[t] = all_topics.get(t, 0) + count

        # 2. Heuristic
        total_solved = sum(all_topics.values())
        
        if total_solved > 0:
            # Sort by count (lowest first) to find weaknesses
            sorted_topics = sorted(all_topics.items(), key=lambda x: x[1])
            
            # Filter out very obscure topics if needed, for now just take bottom 3
            # We skip topics with 0 solves unless we explicitly want to suggest new areas
            active_weaknesses = [t for t in sorted_topics if t[1] > 0]
            
            # If user has barely solved anything, suggest fundamentals
            if not active_weaknesses:
                 return [
                    {"topic": "Arrays", "reason": "Fundamental building block.", "trend": "up", "color": "text-green-400"},
                    {"topic": "Strings", "reason": "Essential for interviews.", "trend": "up", "color": "text-green-400"},
                    {"topic": "Hash Maps", "reason": "Crucial for optimization.", "trend": "up", "color": "text-blue-400"}
                ]

            for topic, count in active_weaknesses[:3]:
                weaknesses.append({
                    "topic": topic,
                    "reason": f"Low practice volume ({count} solved).",
                    "trend": "up", 
                    "color": "text-orange-400"
                })
        else:
            # Cold start
            return [
                {"topic": "Arrays", "reason": "Start here.", "trend": "up", "color": "text-green-400"},
                {"topic": "Strings", "reason": "Essential basics.", "trend": "up", "color": "text-green-400"},
                {"topic": "Two Pointers", "reason": "Great for logic building.", "trend": "up", "color": "text-blue-400"}
            ]

        # Fill up to 3 if needed
        defaults = ["Dynamic Programming", "Graphs", "Trees"]
        i = 0
        while len(weaknesses) < 3:
            topic = defaults[i % 3]
            # Avoid duplicates
            if not any(w['topic'] == topic for w in weaknesses):
                weaknesses.append({
                    "topic": topic, 
                    "reason": "Recommended for skill growth.",
                    "trend": "stable",
                    "color": "text-blue-400"
                })
            i += 1

        return weaknesses[:3]

    def generate_weekly_plan(self, focus_areas):
        days = ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6"]
        plan = []
        today = datetime.now()

        for i, day_label in enumerate(days):
            current_date = today + timedelta(days=i)
            date_str = current_date.strftime("%b %d")
            day_name = current_date.strftime("%A")

            focus = focus_areas[i % len(focus_areas)]
            topic = focus['topic']

            tag_slug = self.get_leetcode_slug(topic)

            difficulty = "MEDIUM"
            count = 3
            if i == 3:
                difficulty = "HARD"; count = 2
            if i > 3:
                difficulty = "EASY"; count = 4

            print(f"[Plan] Fetching {difficulty} problems for '{topic}' -> tag '{tag_slug}' (count={count})")
            real_problems = self.scraper.fetch_problems_by_tag(tag_slug, difficulty, limit=30)

            if not real_problems:
                print(f"[Plan] No problems found for tag '{tag_slug}'. Trying 'top-interview-questions' fallback.")
                real_problems = self.scraper.fetch_problems_by_tag("top-interview-questions", difficulty, limit=30)

            task_payload = []

            if real_problems:
                # ensure we don't request more than available
                selected = random.sample(real_problems, min(len(real_problems), count))
                task_payload.append({
                    "type": "problem_set",
                    "problems": selected,
                    "count": f"{len(selected)} Problems",
                    "time": "60 Mins"
                })
            else:
                # ultimate fallback: generic practice items
                task_payload.append({
                    "type": "practice",
                    "count": f"{count} Problems",
                    "difficulty": difficulty.capitalize(),
                    "time": "45 Mins"
                })

            task_payload.append({"type": "learn", "text": f"Review {topic} patterns"})

            plan.append({
                "day": day_name,
                "date": date_str,
                "tasks": task_payload,
                "focus": topic,
                "progress": 0,
                "isRest": False
            })

        # Day 7 is Rest
        rest_date = today + timedelta(days=6)
        plan.append({
            "day": rest_date.strftime("%A"),
            "date": rest_date.strftime("%b %d"),
            "isRest": True
        })

        return plan