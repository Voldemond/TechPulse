import feedparser
import google.generativeai as genai
import os
from datetime import datetime
import psycopg2
from psycopg2.extras import execute_values
import time
import json
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

class FreeTechPulseScraper:
    def __init__(self):
        # FREE Gemini API
        api_key = os.environ.get("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in environment variables")
        
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-1.5-flash')
        
        # Database connection
        db_url = os.environ.get("DATABASE_URL")
        if not db_url:
            raise ValueError("DATABASE_URL not found in environment variables")
        
        self.db_conn = psycopg2.connect(db_url)
        
        # Smart feed priorities
        self.feeds = {
            'breaking': {
                'AI': ['https://blog.google/technology/ai/rss/'],
                'DevTools': ['https://github.blog/feed/'],
                'General': ['https://news.ycombinator.com/rss'],
            },
            'high': {
                'DevTools': ['https://vercel.com/blog/rss.xml'],
                'General': ['https://techcrunch.com/feed/'],
            },
            'normal': {
                'Research': [
                    'https://export.arxiv.org/rss/cs.AI',
                    'https://export.arxiv.org/rss/cs.LG',
                ],
            }
        }
    
    def article_exists(self, url):
        """Check if article already processed"""
        cursor = self.db_conn.cursor()
        cursor.execute("SELECT id FROM news_items WHERE url = %s", (url,))
        exists = cursor.fetchone() is not None
        cursor.close()
        return exists
    
    def generate_summary_free(self, title, content):
        """Use FREE Gemini API for summarization"""
        prompt = f"""You are a technical news analyst for developers.

Article Title: {title}
Content: {content[:3000]}

Generate a JSON response (no markdown, just JSON):
{{
  "summary": "One technical sentence (max 20 words) explaining what this means for developers",
  "key_insights": [
    "First key technical insight",
    "Second key technical insight", 
    "Third key technical insight"
  ]
}}

Focus on: Technical implications, why developers care, actionable insights."""

        try:
            response = self.model.generate_content(prompt)
            text = response.text.strip()
            
            # Clean markdown if present
            if text.startswith('```'):
                text = text.split('\n', 1)[1].rsplit('\n```', 1)[0]
            if text.startswith('json'):
                text = text[4:].strip()
            
            return json.loads(text)
            
        except Exception as e:
            print(f"⚠️  AI Error: {e}")
            # Fallback
            return {
                "summary": title[:100] if len(title) > 100 else title,
                "key_insights": [
                    "Breaking news in technology",
                    "Stay tuned for more details",
                    "Read the full article for context"
                ]
            }
    
    def scrape_priority_feeds(self, priority='all'):
        """Scrape feeds based on priority"""
        new_items = []
        
        priorities_to_scrape = [priority] if priority != 'all' else ['breaking', 'high', 'normal']
        
        for priority_level in priorities_to_scrape:
            if priority_level not in self.feeds:
                continue
                
            print(f"\n🔥 Scraping {priority_level.upper()} priority feeds...")
            
            for category, feed_urls in self.feeds[priority_level].items():
                for feed_url in feed_urls:
                    try:
                        print(f"  📡 Fetching: {feed_url}")
                        feed = feedparser.parse(feed_url)
                        
                        if not feed.entries:
                            print(f"  ⚠️  No entries found in feed")
                            continue
                        
                        # Only process latest 5 articles per feed
                        for entry in feed.entries[:5]:
                            url = entry.get('link', '')
                            
                            if not url:
                                continue
                            
                            # Skip if already exists
                            if self.article_exists(url):
                                print(f"  ⏭️  Skipped (exists): {entry.get('title', '')[:50]}...")
                                continue
                            
                            title = entry.get('title', 'Untitled')
                            content = entry.get('summary', entry.get('description', ''))
                            published = entry.get('published_parsed', None)
                            
                            if published:
                                published_dt = datetime(*published[:6])
                            else:
                                published_dt = datetime.now()
                            
                            print(f"  ✓ Processing: {title[:60]}...")
                            
                            # FREE AI summarization
                            ai_result = self.generate_summary_free(title, content)
                            
                            new_items.append({
                                'title': title,
                                'url': url,
                                'category': category,
                                'summary': ai_result['summary'],
                                'key_insights': ai_result['key_insights'],
                                'source': feed.feed.get('title', 'Unknown'),
                                'published_at': published_dt,
                                'priority': priority_level
                            })
                            
                            # Rate limiting for free API (4 requests per minute)
                            time.sleep(15)
                    
                    except Exception as e:
                        print(f"  ✗ Error scraping {feed_url}: {e}")
        
        # Batch insert
        if new_items:
            self.save_to_database(new_items)
        
        return new_items
    
    def save_to_database(self, items):
        """Batch save to database"""
        cursor = self.db_conn.cursor()
        
        values = [
            (
                item['title'], item['url'], item['category'],
                item['summary'], item['key_insights'], item['source'],
                item['published_at'], item['priority']
            )
            for item in items
        ]
        
        execute_values(
            cursor,
            """
            INSERT INTO news_items 
            (title, url, category, summary, key_insights, source, published_at, priority)
            VALUES %s
            ON CONFLICT (url) DO NOTHING
            """,
            values
        )
        
        self.db_conn.commit()
        cursor.close()
        print(f"\n💾 Saved {len(items)} new articles to database!")
    
    def close(self):
        """Close database connection"""
        if self.db_conn:
            self.db_conn.close()

# CLI Interface
def main():
    import sys
    
    priority = 'all'
    if len(sys.argv) > 1:
        priority = sys.argv[1]
    
    print("🚀 TechPulse Free Scraper Starting...")
    print(f"📊 Priority: {priority.upper()}")
    
    try:
        scraper = FreeTechPulseScraper()
        items = scraper.scrape_priority_feeds(priority)
        scraper.close()
        
        print(f"\n✅ Scraping complete! Processed {len(items)} new articles.")
    except Exception as e:
        print(f"\n❌ Error: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()