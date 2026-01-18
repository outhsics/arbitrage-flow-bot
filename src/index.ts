import { CronJob } from 'cron';
import RedditListener from './listeners/RedditListener.js';
import IntentAnalyzer from './analyzers/IntentAnalyzer.js';
import NotificationService from './utils/notifier.js';
import logger from './utils/logger.js';
import { config } from './utils/config.js';

class ArbitrageBot {
  private listener: RedditListener;
  private analyzer: IntentAnalyzer;
  private notifier: NotificationService;
  private job: CronJob | null = null;

  constructor() {
    this.listener = new RedditListener();
    this.analyzer = new IntentAnalyzer();
    this.notifier = new NotificationService();
  }

  /**
   * Start the bot
   */
  async start(): Promise<void> {
    try {
      logger.info('🚀 Starting Arbitrage Bot...');
      logger.info(`📡 Monitoring subreddits: ${config.subreddits.join(', ')}`);
      logger.info(`⏰ Check interval: ${config.checkIntervalMinutes} minutes`);

      // Initialize browser
      await this.listener.init();

      // Run initial scan
      await this.runScan();

      // Set up cron job for recurring scans
      const cronPattern = `*/${config.checkIntervalMinutes} * * * *`;
      this.job = new CronJob(
        cronPattern,
        async () => {
          await this.runScan();
        },
        null,
        true
      );

      logger.info(`✅ Bot started successfully! Next scan in ${config.checkIntervalMinutes} minutes.`);
      logger.info('Press Ctrl+C to stop the bot');
    } catch (error) {
      logger.error(`Failed to start bot: ${error}`);
      await this.stop();
      process.exit(1);
    }
  }

  /**
   * Run a single scan cycle
   */
  private async runScan(): Promise<void> {
    const scanStartTime = Date.now();

    try {
      logger.info('🔍 Starting new scan cycle...');

      // 1. Fetch posts from Reddit
      const posts = await this.listener.fetchAllSubreddits();

      if (posts.length === 0) {
        logger.warn('No posts found. Check your network connection.');
        return;
      }

      // 2. Analyze posts for purchase intent
      const intents = this.analyzer.analyzePosts(posts);

      if (intents.length === 0) {
        logger.info('No purchase intents detected in this cycle.');
        return;
      }

      // 3. Send notifications for high-confidence intents
      let alertsSent = 0;
      for (const intent of intents) {
        // Only alert for medium+ urgency or high confidence
        if (intent.urgencyLevel !== 'low' || intent.confidenceScore > 0.7) {
          await this.notifier.sendAlert(intent);
          alertsSent++;
          await this.delay(1000); // Rate limit notifications
        }
      }

      // 4. Send summary
      if (alertsSent > 0) {
        await this.notifier.sendSummary(intents);
      }

      const scanDuration = ((Date.now() - scanStartTime) / 1000).toFixed(2);
      logger.info(`✅ Scan completed in ${scanDuration}s. Found ${intents.length} intents, sent ${alertsSent} alerts.`);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      logger.error(`Error during scan: ${errorMessage}`);
      await this.notifier.sendError(errorMessage, 'Scan cycle');
    }
  }

  /**
   * Stop the bot gracefully
   */
  async stop(): Promise<void> {
    try {
      logger.info('Stopping Arbitrage Bot...');

      if (this.job) {
        this.job.stop();
      }

      await this.listener.close();

      logger.info('✅ Bot stopped gracefully.');
    } catch (error) {
      logger.error(`Error stopping bot: ${error}`);
    }
  }

  /**
   * Helper: Delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

// Main execution
const bot = new ArbitrageBot();

// Handle graceful shutdown
process.on('SIGINT', async () => {
  logger.info('Received SIGINT signal...');
  await bot.stop();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  logger.info('Received SIGTERM signal...');
  await bot.stop();
  process.exit(0);
});

process.on('uncaughtException', async (error) => {
  logger.error(`Uncaught exception: ${error}`);
  await bot.stop();
  process.exit(1);
});

process.on('unhandledRejection', async (reason, promise) => {
  logger.error(`Unhandled rejection at ${promise}: ${reason}`);
});

// Start the bot
bot.start().catch((error) => {
  logger.error(`Fatal error starting bot: ${error}`);
  process.exit(1);
});

export default ArbitrageBot;
