/**
 * Multi-language translations for notifications
 * 支持多语言的通知消息翻译
 */

export type Language = 'en' | 'zh';

interface Translations {
  // Alert messages
  alertTitle: string;
  productLabel: string;
  confidenceLabel: string;
  urgencyLabel: string;
  subredditLabel: string;
  upvotesLabel: string;
  commentsLabel: string;
  titleLabel: string;
  keywordsLabel: string;
  linkLabel: string;

  // Urgency levels
  urgencyLow: string;
  urgencyMedium: string;
  urgencyHigh: string;

  // Summary messages
  summaryTitle: string;
  scanCompleted: string;
  totalIntents: string;
  highUrgency: string;
  topOpportunities: string;

  // Error messages
  errorTitle: string;
  contextLabel: string;
  errorLabel: string;
}

const translations: Record<Language, Translations> = {
  en: {
    alertTitle: '🚀 High Purchase Intent Detected!',
    productLabel: 'Product',
    confidenceLabel: 'Confidence',
    urgencyLabel: 'Urgency',
    subredditLabel: 'Subreddit',
    upvotesLabel: 'Upvotes',
    commentsLabel: 'Comments',
    titleLabel: 'Title',
    keywordsLabel: 'Keywords',
    linkLabel: 'Link',

    urgencyLow: 'LOW',
    urgencyMedium: 'MEDIUM',
    urgencyHigh: 'HIGH',

    summaryTitle: '📊 Arbitrage Bot Summary',
    scanCompleted: 'Scan completed',
    totalIntents: 'Total Intents',
    highUrgency: 'High Urgency',
    topOpportunities: 'Top Opportunities',

    errorTitle: '⚠️ Arbitrage Bot Error',
    contextLabel: 'Context',
    errorLabel: 'Error',
  },

  zh: {
    alertTitle: '🚀 发现高购买意向！',
    productLabel: '产品',
    confidenceLabel: '置信度',
    urgencyLabel: '紧急度',
    subredditLabel: '来源',
    upvotesLabel: '点赞',
    commentsLabel: '评论',
    titleLabel: '标题',
    keywordsLabel: '关键词',
    linkLabel: '链接',

    urgencyLow: '低',
    urgencyMedium: '中',
    urgencyHigh: '高',

    summaryTitle: '📊 套利机器人总结',
    scanCompleted: '扫描完成',
    totalIntents: '总意图数',
    highUrgency: '高紧急度',
    topOpportunities: '最佳机会',

    errorTitle: '⚠️ 套利机器人错误',
    contextLabel: '上下文',
    errorLabel: '错误',
  },
};

/**
 * Get translation by key and language
 * 根据语言获取翻译文本
 */
export function t(language: Language): Translations {
  return translations[language] || translations.en;
}

/**
 * Translate urgency level
 * 翻译紧急度级别
 */
export function translateUrgency(urgency: 'low' | 'medium' | 'high', language: Language): string {
  const translations_map = {
    low: { en: 'LOW', zh: '低' },
    medium: { en: 'MEDIUM', zh: '中' },
    high: { en: 'HIGH', zh: '高' },
  };
  return translations_map[urgency][language];
}
