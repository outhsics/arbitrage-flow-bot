import { chromium, Browser, Page, BrowserContext } from 'playwright';
import type { RedditPost } from '../types/index.js';
import logger from '../utils/logger.js';
import { config } from '../utils/config.js';

export class RedditListener {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;

  /**
   * Initialize browser with stealth settings
   */
  async init(): Promise<void> {
    try {
      logger.info('Initializing Reddit Listener browser...');

      this.browser = await chromium.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-blink-features=AutomationControlled',
        ],
      });

      this.context = await this.browser.newContext({
        userAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        viewport: { width: 1920, height: 1080 },
        locale: 'en-US',
      });

      // Set extra headers to appear more human
      await this.context.setExtraHTTPHeaders({
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      });

      this.page = await this.context.newPage();

      logger.info('Reddit Listener browser initialized successfully');
    } catch (error) {
      logger.error(`Failed to initialize browser: ${error}`);
      throw error;
    }
  }

  /**
   * Fetch posts from a subreddit
   */
  async fetchPosts(subreddit: string, limit: number = 25): Promise<RedditPost[]> {
    if (!this.page) {
      throw new Error('Browser not initialized. Call init() first.');
    }

    const posts: RedditPost[] = [];
    const url = `https://old.reddit.com/r/${subreddit}/new/`;

    try {
      logger.info(`Fetching posts from r/${subreddit}...`);

      await this.page.goto(url, {
        waitUntil: 'networkidle',
        timeout: 30000,
      });

      // Wait for posts to load
      await this.page.waitForSelector('.thing', { timeout: 10000 });

      // Extract post data
      const postData = await this.page.evaluate(
        ({ minUpvotes, minComments }) => {
          const things = document.querySelectorAll('.thing');
          const data: any[] = [];

          things.forEach((thing: Element) => {
            try {
              const titleEl = thing.querySelector('.title a');
              const upvotesEl = thing.querySelector('.score.unvoted');
              const commentsEl = thing.querySelector('.comments');
              const authorEl = thing.querySelector('.author');
              const timeEl = thing.querySelector('time');

              if (!titleEl || !upvotesEl) return;

              const upvotesText = upvotesEl.textContent || '0';
              const upvotes = parseInt(upvotesText.replace(/[^0-9]/g, '')) || 0;

              const commentsText = commentsEl?.textContent || '0 comments';
              const commentCount = parseInt(commentsText.match(/[0-9]+/)?.[0] || '0') || 0;

              // Filter by engagement
              if (upvotes < minUpvotes || commentCount < minComments) return;

              const title = titleEl.textContent || '';
              const content = thing.querySelector('.usertext-body')?.textContent || '';
              const author = authorEl?.textContent || '[unknown]';
              const permalink = thing.getAttribute('data-permalink') || '';
              const postUrl = permalink ? `https://reddit.com${permalink}` : '';

              data.push({
                id: thing.getAttribute('data-fullname') || '',
                title,
                content: content.substring(0, 500),
                author,
                subreddit: window.location.pathname.split('/')[2],
                upvotes,
                commentCount,
                url: postUrl,
                createdAt: timeEl?.getAttribute('datetime') || new Date().toISOString(),
              });
            } catch (err) {
              console.error('Error parsing post:', err);
            }
          });

          return data;
        },
        { minUpvotes: config.minUpvotes, minComments: config.minComments }
      );

      posts.push(...(postData || []));
      logger.info(`Fetched ${posts.length} qualifying posts from r/${subreddit}`);

      return posts;
    } catch (error) {
      logger.error(`Error fetching posts from r/${subreddit}: ${error}`);
      return [];
    }
  }

  /**
   * Fetch posts from all configured subreddits
   */
  async fetchAllSubreddits(): Promise<RedditPost[]> {
    const allPosts: RedditPost[] = [];

    for (const subreddit of config.subreddits) {
      try {
        const posts = await this.fetchPosts(subreddit);
        allPosts.push(...posts);

        // Small delay between requests to be polite
        await this.delay(2000);
      } catch (error) {
        logger.error(`Failed to fetch from r/${subreddit}: ${error}`);
      }
    }

    logger.info(`Total posts fetched: ${allPosts.length}`);
    return allPosts;
  }

  /**
   * Helper: Delay for specified milliseconds
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Clean up resources
   */
  async close(): Promise<void> {
    try {
      await this.browser?.close();
      logger.info('Browser closed');
    } catch (error) {
      logger.error(`Error closing browser: ${error}`);
    }
  }
}

export default RedditListener;
