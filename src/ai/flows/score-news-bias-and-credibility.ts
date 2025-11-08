'use server';

/**
 * @fileOverview This file defines a Genkit flow for scoring news articles based on bias and credibility.
 *
 * - scoreNewsBiasAndCredibility - The main function to score a news article.
 * - ScoreNewsBiasAndCredibilityInput - The input type for the scoreNewsBiasAndCredibility function.
 * - ScoreNewsBiasAndCredibilityOutput - The output type for the scoreNewsBiasAndCredibility function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ScoreNewsBiasAndCredibilityInputSchema = z.object({
  articleTitle: z.string().describe('The title of the news article.'),
  articleContent: z.string().describe('The content of the news article.'),
  publisherReliability: z.number().describe('A score (0-1) representing the reliability of the publisher.'),
  sentimentExtremism: z.number().describe('A score representing the extremism of the sentiment expressed in the article.'),
  crossSourceVerificationCount: z.number().describe('The number of sources that have verified the information in the article.'),
});
export type ScoreNewsBiasAndCredibilityInput = z.infer<typeof ScoreNewsBiasAndCredibilityInputSchema>;

const ScoreNewsBiasAndCredibilityOutputSchema = z.object({
  biasScore: z.enum(['left', 'neutral', 'right']).describe('The bias score of the article.'),
  credibilityScore: z.number().describe('A score between 0 and 100 representing the credibility of the article.'),
});
export type ScoreNewsBiasAndCredibilityOutput = z.infer<typeof ScoreNewsBiasAndCredibilityOutputSchema>;

export async function scoreNewsBiasAndCredibility(
  input: ScoreNewsBiasAndCredibilityInput
): Promise<ScoreNewsBiasAndCredibilityOutput> {
  return scoreNewsBiasAndCredibilityFlow(input);
}

const scoreNewsBiasAndCredibilityPrompt = ai.definePrompt({
  name: 'scoreNewsBiasAndCredibilityPrompt',
  input: {schema: ScoreNewsBiasAndCredibilityInputSchema},
  output: {schema: ScoreNewsBiasAndCredibilityOutputSchema},
  prompt: `You are an AI expert in evaluating news articles for bias and credibility.

  Analyze the following news article based on the provided information and scores.

  Article Title: {{{articleTitle}}}
  Article Content: {{{articleContent}}}
  Publisher Reliability: {{{publisherReliability}}}
  Sentiment Extremism: {{{sentimentExtremism}}}
  Cross-Source Verification Count: {{{crossSourceVerificationCount}}}

  Determine the bias score (left, neutral, or right) and a credibility score (0-100) for the article.

  Return the scores in JSON format.
  Ensure the credibility score reflects publisher reliability, sentiment, and verification.
  A higher publisher reliability and cross-source verification count should increase the credibility score.
  High sentiment extremism should decrease the credibility score and shift the bias away from neutral.
`,
});

const scoreNewsBiasAndCredibilityFlow = ai.defineFlow(
  {
    name: 'scoreNewsBiasAndCredibilityFlow',
    inputSchema: ScoreNewsBiasAndCredibilityInputSchema,
    outputSchema: ScoreNewsBiasAndCredibilityOutputSchema,
  },
  async input => {
    const {output} = await scoreNewsBiasAndCredibilityPrompt(input);
    return output!;
  }
);
