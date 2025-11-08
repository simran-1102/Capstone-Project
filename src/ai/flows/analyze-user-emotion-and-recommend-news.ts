'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing user emotion based on their reading history
 * and recommending news articles accordingly. It exports the `analyzeUserEmotionAndRecommendNews` function,
 * the `EmotionRecommendationInput` type, and the `EmotionRecommendationOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {articles} from '@/lib/data';
import type {Article} from '@/lib/types';

// Mock function to simulate sentiment analysis
async function analyzeSentiment(text: string): Promise<number> {
  // This is a very basic mock. A real implementation would use a sentiment analysis service.
  const positiveWords = ['happy', 'good', 'great', 'positive', 'uplifting', 'motivational'];
  const negativeWords = ['sad', 'bad', 'terrible', 'negative', 'crisis', 'slowdown'];
  let score = 0;
  const words = text.toLowerCase().split(/\s+/);
  words.forEach(word => {
    if (positiveWords.includes(word)) score += 0.1;
    if (negativeWords.includes(word)) score -= 0.1;
  });
  return score;
}

// Mock function to simulate fetching news articles
async function getNewsArticles(query: string, categories?: string[]): Promise<Article[]> {
  let filteredArticles = articles;

  if (categories && categories.length > 0) {
    filteredArticles = filteredArticles.filter(article => categories.includes(article.category));
  }
  
  // Basic query matching
  const queryWords = query.toLowerCase().split(' ');
  if (query && !query.includes('general news')) {
     filteredArticles = filteredArticles.filter(article => 
        queryWords.some(word => article.title.toLowerCase().includes(word) || article.summary.toLowerCase().includes(word))
     );
  }
  
  // Shuffle articles to get a varied list each time
  const shuffledArticles = filteredArticles.sort(() => 0.5 - Math.random());
  
  return shuffledArticles.slice(0, 12);
}


const EmotionRecommendationInputSchema = z.object({
  readingHistory: z
    .array(z.string())
    .describe(
      'An array of news article titles or content representing the user\'s recent reading history.'
    ),
  categories: z
    .array(z.string())
    .optional()
    .describe('An optional list of news categories to filter recommendations.'),
  emotion: z
    .enum(['positive', 'neutral', 'negative'])
    .optional()
    .describe('An optional emotional state to override the analyzed emotion.'),
});
export type EmotionRecommendationInput = z.infer<typeof EmotionRecommendationInputSchema>;

const ArticleSchema = z.object({
    id: z.string(),
    topicId: z.string(),
    title: z.string(),
    content: z.string(),
    summary: z.string(),
    imageUrl: z.string(),
    imageHint: z.string(),
    source: z.object({
      name: z.string(),
      logoUrl: z.string(),
    }),
    bias: z.enum(['left', 'center', 'right']),
    credibilityScore: z.number(),
    category: z.string(),
    publishedAt: z.string(),
  });

const EmotionRecommendationOutputSchema = z.object({
  emotionalState: z
    .enum(['positive', 'neutral', 'negative'])
    .describe('The inferred emotional state of the user.'),
  recommendedArticles: z.array(ArticleSchema).describe('Recommended news articles.'),
});
export type EmotionRecommendationOutput = z.infer<typeof EmotionRecommendationOutputSchema>;

export async function analyzeUserEmotionAndRecommendNews(
  input: EmotionRecommendationInput
): Promise<EmotionRecommendationOutput> {
  return analyzeUserEmotionAndRecommendNewsFlow(input);
}

const analyzeUserEmotionAndRecommendNewsFlow = ai.defineFlow(
  {
    name: 'analyzeUserEmotionAndRecommendNewsFlow',
    inputSchema: EmotionRecommendationInputSchema,
    outputSchema: EmotionRecommendationOutputSchema,
  },
  async input => {
    const {
      readingHistory,
      categories,
      emotion
    } = input;

    let emotionalState: 'positive' | 'neutral' | 'negative';

    if (emotion) {
      emotionalState = emotion;
    } else {
      // Analyze user sentiment
      const sentimentScore = await analyzeSentiment(readingHistory.join(' '));

      // Infer emotional state based on sentiment score
      if (sentimentScore > 0.2) {
        emotionalState = 'positive';
      } else if (sentimentScore < -0.2) {
        emotionalState = 'negative';
      } else {
        emotionalState = 'neutral';
      }
    }
    
    // Get news articles, adjusting query based on emotional state
    let newsQuery = 'general news';
    if (emotionalState === 'negative') {
      // Recommend calming or positive news
      newsQuery = `positive news about ${categories?.join(' ')}`; //Bias towards positive news
    } else if (emotionalState === 'neutral') {
      //Recommend motivation or energetic news
      newsQuery = `motivational news about ${categories?.join(' ')}`;
    } else {
      // Limit highly negative news if user appears emotionally vulnerable
      newsQuery = categories?.join(' ') || 'general news';
    }

    const fetchedArticles = await getNewsArticles(newsQuery, categories);

    return {
      emotionalState: emotionalState,
      recommendedArticles: fetchedArticles,
    };
  }
);
