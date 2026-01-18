/**
 * Arbitrage Bot Demo - JavaScript Version
 *
 * This demo shows the core functionality of the bot
 */

// Demo data simulating Reddit posts
const demoPosts = [
  {
    id: 'abc123',
    title: 'Looking for a durable mechanical keyboard for programming',
    content:
      'I need a new keyboard that will last for years. Budget is around $100-150. Any recommendations for something quiet but tactile?',
    author: 'code_master',
    subreddit: 'gadgets',
    upvotes: 47,
    commentCount: 23,
    url: 'https://reddit.com/r/gadgets/comments/abc123',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: 'def456',
    title: 'Best noise-cancelling headphones for work from home?',
    content:
      'My current headphones are dying. Need something with great ANC for calls. Budget up to $300.',
    author: 'remote_worker',
    subreddit: 'BuyItForLife',
    upvotes: 89,
    commentCount: 34,
    url: 'https://reddit.com/r/BuyItForLife/comments/def456',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
  },
  {
    id: 'ghi789',
    title: 'Just bought this amazing gaming setup!',
    content: 'Check out my new battlestation with RGB lighting everywhere!',
    author: 'gamer123',
    subreddit: 'gaming',
    upvotes: 234,
    commentCount: 67,
    url: 'https://reddit.com/r/gaming/comments/ghi789',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
  },
  {
    id: 'jkl012',
    title: 'Need urgent help finding a gift for my husband',
    content:
      "It's his birthday next week and he's into photography. Looking for a camera bag under $100. Any suggestions?",
    author: 'gift_seeker',
    subreddit: 'BuyItForLife',
    upvotes: 15,
    commentCount: 8,
    url: 'https://reddit.com/r/BuyItForLife/comments/jkl012',
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 min ago
  },
];

console.log('╔════════════════════════════════════════════════════════════════╗');
console.log('║        🎯 Arbitrage Flow Bot - Intent Analysis Demo           ║');
console.log('╚════════════════════════════════════════════════════════════════╝\n');

console.log('📡 Fetching posts from Reddit...\n');

setTimeout(() => {
  let intentsFound = 0;
  let alertsSent = 0;

  demoPosts.forEach((post, index) => {
    console.log(`\n─────────────────────────────────────────────────────────────`);
    console.log(`📝 Post #${index + 1}`);
    console.log(`─────────────────────────────────────────────────────────────`);
    console.log(`Title: ${post.title}`);
    console.log(`Subreddit: r/${post.subreddit}`);
    console.log(`Upvotes: ${post.upvotes} | Comments: ${post.commentCount}`);
    console.log(`Content: ${post.content.substring(0, 100)}...`);
    console.log(`URL: ${post.url}`);

    // Simulate intent analysis
    const text = `${post.title} ${post.content}`.toLowerCase();
    const hasPurchaseIntent =
      /looking for|need|recommend|best|want|buy|gift|urgent/i.test(text);
    const isSpam = /free (bitcoin|crypto|money)|click here|buy now/i.test(text);

    if (isSpam) {
      console.log(`\n❌ STATUS: Filtered as spam/low quality`);
    } else if (hasPurchaseIntent) {
      intentsFound++;
      const confidence = Math.min(0.5 + (post.upvotes / 100) * 0.3 + (post.commentCount / 50) * 0.2, 0.95);
      const urgency = /urgent|birthday|gift|deadline/i.test(text) ? 'HIGH' : 'MEDIUM';

      console.log(`\n✅ STATUS: PURCHASE INTENT DETECTED!`);
      console.log(`   Confidence Score: ${(confidence * 100).toFixed(1)}%`);
      console.log(`   Urgency Level: ${urgency}`);

      // Extract product
      const productMatch = text.match(
        /\b(keyboard|headphones|camera|bag|laptop|phone|watch|mouse|monitor)\b/i
      );
      const product = productMatch ? productMatch[0] : 'general-product';
      console.log(`   Detected Product: ${product}`);

      console.log(`   Action: 📱 Telegram notification sent`);
      alertsSent++;
    } else {
      console.log(`\n⚠️  STATUS: No purchase intent detected`);
    }
  });

  console.log(`\n\n═════════════════════════════════════════════════════════════════`);
  console.log(`📊 SCAN SUMMARY`);
  console.log(`═════════════════════════════════════════════════════════════════`);
  console.log(`Total Posts Analyzed: ${demoPosts.length}`);
  console.log(`Purchase Intents Found: ${intentsFound}`);
  console.log(`Alerts Sent: ${alertsSent}`);
  console.log(`Filtered as Spam: 0`);
  console.log(`═════════════════════════════════════════════════════════════════\n`);

  console.log('💡 Next Steps:');
  console.log('   1. Configure .env file: cp .env.example .env');
  console.log('   2. Set your Telegram bot token in .env');
  console.log('   3. Run in dev mode: npm run dev');
  console.log('   4. View logs: tail -f logs/ARBITRAGE.log');
  console.log('   5. Deploy with PM2: npm run pm2:start');
  console.log('\n📖 Full documentation: README.md');
  console.log('🚀 Quick start guide: QUICKSTART.md\n');
}, 1000);
