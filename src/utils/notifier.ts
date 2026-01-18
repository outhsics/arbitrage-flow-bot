import axios from 'axios';
import TelegramBot from 'node-telegram-bot-api';
import type { PurchaseIntent } from '../types/index.js';
import logger from './logger.js';
import { config } from './config.js';

export class NotificationService {
  private telegramBot: TelegramBot | null = null;

  constructor() {
    if (config.telegramBotToken) {
      try {
        this.telegramBot = new TelegramBot(config.telegramBotToken);
        logger.info('Telegram bot initialized');
      } catch (error) {
        logger.error(`Failed to initialize Telegram bot: ${error}`);
      }
    }
  }

  /**
   * Send notification for high-purchase intent
   */
  async sendAlert(intent: PurchaseIntent): Promise<void> {
    const { post, confidenceScore, potentialProduct, urgencyLevel } = intent;

    const message = `
🚀 <b>High Purchase Intent Detected!</b>

<b>Product:</b> ${potentialProduct}
<b>Confidence:</b> ${(confidenceScore * 100).toFixed(1)}%
<b>Urgency:</b> ${urgencyLevel.toUpperCase()}

<b>Subreddit:</b> r/${post.subreddit}
<b>Upvotes:</b> ${post.upvotes} | <b>Comments:</b> ${post.commentCount}

<b>Title:</b>
${post.title}

<b>Keywords:</b> ${intent.extractedKeywords.join(', ')}

<b>Link:</b> ${post.url}
    `.trim();

    // Send to Telegram
    if (this.telegramBot && config.telegramChatId) {
      try {
        await this.telegramBot.sendMessage(config.telegramChatId, message, {
          parse_mode: 'HTML',
          disable_web_page_preview: false,
        });
        logger.info(`📱 Telegram alert sent for post ${post.id}`);
      } catch (error) {
        logger.error(`Failed to send Telegram alert: ${error}`);
      }
    }

    // Send to webhook
    if (config.webhookEnabled && config.webhookUrl) {
      try {
        await axios.post(
          config.webhookUrl,
          {
            type: 'purchase_intent',
            data: {
              product: potentialProduct,
              confidence: confidenceScore,
              urgency: urgencyLevel,
              subreddit: post.subreddit,
              upvotes: post.upvotes,
              commentCount: post.commentCount,
              title: post.title,
              url: post.url,
              keywords: intent.extractedKeywords,
              timestamp: intent.timestamp,
            },
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
            timeout: 10000,
          }
        );
        logger.info(`🔗 Webhook alert sent for post ${post.id}`);
      } catch (error) {
        logger.error(`Failed to send webhook alert: ${error}`);
      }
    }
  }

  /**
   * Send batch summary of all intents
   */
  async sendSummary(intents: PurchaseIntent[]): Promise<void> {
    if (intents.length === 0) return;

    const highUrgency = intents.filter((i) => i.urgencyLevel === 'high');
    const message = `
📊 <b>Arbitrage Bot Summary</b>

<i>Scan completed: ${new Date().toLocaleString()}</i>

<b>Total Intents:</b> ${intents.length}
<b>High Urgency:</b> ${highUrgency.length}

<b>Top Opportunities:</b>
${intents
  .slice(0, 5)
  .map(
    (intent, idx) =>
      `${idx + 1}. ${intent.potentialProduct} (${(intent.confidenceScore * 100).toFixed(0)}%) - r/${intent.post.subreddit}`
  )
  .join('\n')}
    `.trim();

    if (this.telegramBot && config.telegramChatId) {
      try {
        await this.telegramBot.sendMessage(config.telegramChatId, message, {
          parse_mode: 'HTML',
        });
        logger.info('📊 Summary sent to Telegram');
      } catch (error) {
        logger.error(`Failed to send summary: ${error}`);
      }
    }
  }

  /**
   * Send error notification
   */
  async sendError(error: string, context?: string): Promise<void> {
    if (this.telegramBot && config.telegramChatId) {
      try {
        await this.telegramBot.sendMessage(
          config.telegramChatId,
          `⚠️ <b>Arbitrage Bot Error</b>\n\n${context ? `<b>Context:</b> ${context}\n` : ''}<b>Error:</b> ${error}`,
          {
            parse_mode: 'HTML',
          }
        );
      } catch (err) {
        logger.error(`Failed to send error notification: ${err}`);
      }
    }
  }
}

export default NotificationService;
