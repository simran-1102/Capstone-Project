import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-news-bias.ts';
import '@/ai/flows/analyze-user-emotion-and-recommend-news.ts';
import '@/ai/flows/score-news-bias-and-credibility.ts';