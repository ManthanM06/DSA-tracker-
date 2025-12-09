import json
from ml_engine.api.scrapers import LeetCodeScraper, CodeforcesScraper

def main():
    print("--- DSA Analytics Data Fetcher (Phase 1) ---")
    
    # 1. Get User Inputs
    lc_handle = input("Enter LeetCode Username: ")
    cf_handle = input("Enter Codeforces Handle: ")
    
    print("\n[1/3] Fetching LeetCode Data...")
    lc_scraper = LeetCodeScraper()
    lc_data = lc_scraper.fetch_stats(lc_handle)
    
    print("[2/3] Fetching Codeforces Data...")
    cf_scraper = CodeforcesScraper()
    cf_info = cf_scraper.fetch_user_info(cf_handle)
    cf_subs = cf_scraper.fetch_submissions(cf_handle)
    
    # 2. Merge Data
    print("[3/3] Aggregating Data...")
    
    final_payload = {
        "user_profile": {
            "leetcode_handle": lc_handle,
            "codeforces_handle": cf_handle,
        },
        "leetcode_stats": lc_data,
        "codeforces_stats": {
            "info": cf_info,
            "analytics": cf_subs
        }
    }
    
    # 3. Print Result
    print("\n--- FINAL JSON OUTPUT ---")
    print(json.dumps(final_payload, indent=4))
    
    # Optional: Save to file to verify
    with open("user_data_dump.json", "w") as f:
        json.dump(final_payload, f, indent=4)
    print("\nData saved to 'user_data_dump.json'")

if __name__ == "__main__":
    main()