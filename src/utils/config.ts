import dotenv from 'dotenv';
import type { BotConfig } from '../types/index.js';

dotenv.config();

export const config: BotConfig = {
  subreddits: process.env.REDDIT_SUBREDDITS?.split(',') || [
    'BuyItForLife',
    'gadgets',
    'tech',
    'gaming',
  ],
  checkIntervalMinutes: parseInt(process.env.REDDIT_CHECK_INTERVAL_MINUTES || '5'),
  minUpvotes: parseInt(process.env.MIN_UPVOTES_THRESHOLD || '10'),
  minComments: parseInt(process.env.MIN_COMMENT_COUNT || '3'),
  keywords: process.env.KEYWORD_FILTERS?.split(',') || [
    'buy',
    'looking for',
    'need',
    'recommend',
    'where to get',
    'best',
    'cheap',
  ],
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  telegramChatId: process.env.TELEGRAM_CHAT_ID,
  webhookUrl: process.env.WEBHOOK_URL,
  webhookEnabled: process.env.WEBHOOK_ENABLED === 'true',
  notificationLanguage: (process.env.NOTIFICATION_LANGUAGE as 'en' | 'zh') || 'zh',
};

export default config;
