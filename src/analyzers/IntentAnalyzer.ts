import type { RedditPost, PurchaseIntent } from '../types/index.js';
import logger from '../utils/logger.js';
import { config } from '../utils/config.js';

export class IntentAnalyzer {
  /**
   * Purchase intent patterns - these indicate buying intent
   */
  private readonly PURCHASE_PATTERNS = [
    /\b(looking for|searching for|need|want|buy|purchase|recommend|suggestion)\b/i,
    /\b(where can i|how to find|best place to|anyone know of)\b/i,
    /\b(cheap|affordable|budget|good value|worth it)\b/i,
    /\b(replacement|upgrade|alternative|better than)\b/i,
    /\b(birthday gift|gift for|present|christmas|holiday)\b/i,
    /\b(first time|new to|getting into|starting)\b/i,
    /\?$/, // Questions often indicate intent
  ];

  /**
   * Spam/low-quality patterns to filter out
   */
  private readonly SPAM_PATTERNS = [
    /free (bitcoin|crypto|money|iphone|ps5|xbox)/i,
    /click here|visit now|limited time only/i,
    /buy now|order today|special offer/i,
    /\$_|\$+/i, // Excessive dollar signs
    /\[deleted\]|\[removed\]/i,
  ];

  /**
   * Product extraction patterns
   */
  private readonly PRODUCT_PATTERNS = [
    /\b(laptop|phone|keyboard|mouse|monitor|headphones|camera|desk|chair)\b/i,
    /\b(playstation| xbox|nintendo|switch|steam deck)\b/i,
    /\b(backpack|watch|shoes|jacket|sunglasses|wallet)\b/i,
    /\b(coffee maker|blender|air fryer|vacuum|printer)\b/i,
    /\b(smartphone|tablet|earbuds|speaker|charger)\b/i,
  ];

  /**
   * Analyze a single post for purchase intent
   */
  analyzePost(post: RedditPost): PurchaseIntent | null {
    const text = `${post.title} ${post.content}`.toLowerCase();

    // Check for spam patterns first
    if (this.isSpam(text, post)) {
      return null;
    }

    // Calculate confidence score
    const confidenceScore = this.calculateConfidence(text, post);

    // Must meet minimum confidence threshold
    if (confidenceScore < 0.3) {
      return null;
    }

    // Extract keywords and potential product
    const extractedKeywords = this.extractKeywords(text);
    const potentialProduct = this.extractProduct(text);
    const urgencyLevel = this.calculateUrgency(text, post);

    const intent: PurchaseIntent = {
      post,
      confidenceScore,
      extractedKeywords,
      potentialProduct,
      urgencyLevel,
      timestamp: new Date(),
    };

    logger.info(
      `✅ High-intent post found! Score: ${confidenceScore.toFixed(2)} | Product: ${potentialProduct} | Subreddit: r/${post.subreddit}`
    );

    return intent;
  }

  /**
   * Analyze multiple posts and return purchase intents
   */
  analyzePosts(posts: RedditPost[]): PurchaseIntent[] {
    const intents: PurchaseIntent[] = [];

    for (const post of posts) {
      try {
        const intent = this.analyzePost(post);
        if (intent) {
          intents.push(intent);
        }
      } catch (error) {
        logger.error(`Error analyzing post ${post.id}: ${error}`);
      }
    }

    logger.info(`Analysis complete: ${intents.length}/${posts.length} posts show purchase intent`);
    return intents;
  }

  /**
   * Check if post is spam or low quality
   */
  private isSpam(text: string, post: RedditPost): boolean {
    // Check spam patterns
    for (const pattern of this.SPAM_PATTERNS) {
      if (pattern.test(text)) {
        return true;
      }
    }

    // Filter out very short posts
    if (text.length < 20) {
      return true;
    }

    // Filter out posts with [deleted] author
    if (post.author === '[deleted]') {
      return true;
    }

    return false;
  }

  /**
   * Calculate confidence score for purchase intent (0-1)
   */
  private calculateConfidence(text: string, post: RedditPost): number {
    let score = 0;
    const weights = {
      patternMatch: 0.4,
      keywordMatch: 0.3,
      engagement: 0.2,
      recency: 0.1,
    };

    // 1. Pattern matching
    let patternMatches = 0;
    for (const pattern of this.PURCHASE_PATTERNS) {
      if (pattern.test(text)) {
        patternMatches++;
      }
    }
    score += (patternMatches / this.PURCHASE_PATTERNS.length) * weights.patternMatch;

    // 2. Keyword matching
    const keywordMatches = config.keywords.filter((kw) => text.includes(kw.toLowerCase())).length;
    score += (keywordMatches / config.keywords.length) * weights.keywordMatch;

    // 3. Engagement score (upvotes + comments)
    const engagementScore = Math.min(post.upvotes / 100, 1) * 0.5 + Math.min(post.commentCount / 50, 1) * 0.5;
    score += engagementScore * weights.engagement;

    // 4. Recency (posts within 24 hours get boost)
    const hoursOld = (Date.now() - new Date(post.createdAt).getTime()) / (1000 * 60 * 60);
    if (hoursOld < 24) {
      score += weights.recency;
    } else if (hoursOld < 48) {
      score += weights.recency * 0.5;
    }

    return Math.min(score, 1);
  }

  /**
   * Extract relevant keywords from post
   */
  private extractKeywords(text: string): string[] {
    const keywords: string[] = [];

    // Add matched purchase intent keywords
    for (const keyword of config.keywords) {
      if (text.includes(keyword.toLowerCase())) {
        keywords.push(keyword);
      }
    }

    // Extract product mentions
    for (const pattern of this.PRODUCT_PATTERNS) {
      const match = text.match(pattern);
      if (match) {
        keywords.push(match[0]);
      }
    }

    return [...new Set(keywords)]; // Remove duplicates
  }

  /**
   * Extract potential product name
   */
  private extractProduct(text: string): string {
    for (const pattern of this.PRODUCT_PATTERNS) {
      const match = text.match(pattern);
      if (match) {
        return match[0];
      }
    }

    // If no product pattern matched, return first significant keyword
    const words = text.split(/\s+/).filter((w) => w.length > 4);
    return words[0] || 'unknown-product';
  }

  /**
   * Calculate urgency level based on keywords and engagement
   */
  private calculateUrgency(text: string, post: RedditPost): 'low' | 'medium' | 'high' {
    const urgentKeywords = ['urgent', 'asap', 'immediately', 'need help', 'birthday', 'gift', 'deadline'];
    const hasUrgentKeyword = urgentKeywords.some((kw) => text.includes(kw));

    const highEngagement = post.upvotes > 50 || post.commentCount > 20;

    if (hasUrgentKeyword || highEngagement) {
      return 'high';
    }

    if (post.upvotes > 20 || post.commentCount > 10) {
      return 'medium';
    }

    return 'low';
  }
}

export default IntentAnalyzer;
