// Core type definitions for Arbitrage Bot

export interface RedditPost {
  id: string;
  title: string;
  content: string;
  author: string;
  subreddit: string;
  upvotes: number;
  commentCount: number;
  url: string;
  createdAt: Date;
}

export interface PurchaseIntent {
  post: RedditPost;
  confidenceScore: number;
  extractedKeywords: string[];
  potentialProduct: string;
  urgencyLevel: 'low' | 'medium' | 'high';
  timestamp: Date;
}

export interface SupplierMatch {
  intent: PurchaseIntent;
  supplierUrl: string;
  productTitle: string;
  price: number;
  rating: number;
  orderCount: number;
  profitMargin: number;
  timestamp: Date;
}

export interface ConversionPage {
  match: SupplierMatch;
  pageUrl: string;
  generatedFiles: string[];
  timestamp: Date;
}

export interface BotConfig {
  subreddits: string[];
  checkIntervalMinutes: number;
  minUpvotes: number;
  minComments: number;
  keywords: string[];
  telegramBotToken?: string;
  telegramChatId?: string;
  webhookUrl?: string;
  webhookEnabled: boolean;
  notificationLanguage?: 'en' | 'zh';
}
