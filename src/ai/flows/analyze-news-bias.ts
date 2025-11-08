'use server';

/**
 * @fileOverview A news bias analysis AI agent.
 *
 * - analyzeNewsBias - A function that handles the news bias analysis process.
 * - AnalyzeNewsBiasInput - The input type for the analyzeNewsBias function.
 * - AnalyzeNewsBiasOutput - The return type for the analyzeNewsBias function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeNewsBiasInputSchema = z.object({
  fact: z.string().describe('The fact to analyze for bias.'),
  source1Report: z.string().describe('The first source report of the fact.'),
  source1Bias: z.string().describe('The bias of the first source (left, neutral, right).'),
  source2Report: z.string().describe('The second source report of the fact.'),
  source2Bias: z.string().describe('The bias of the second source (left, neutral, right).'),
  source3Report: z.string().describe('The third source report of the fact.'),
  source3Bias: z.string().describe('The bias of the third source (left, neutral, right).'),
});
export type AnalyzeNewsBiasInput = z.infer<typeof AnalyzeNewsBiasInputSchema>;

const AnalyzeNewsBiasOutputSchema = z.object({
  overallBias: z.string().describe('The overall bias detected in the reports (left, neutral, right).'),
  source1BiasExplanation: z.string().describe('Explanation of the bias in the first source report.'),
  source2BiasExplanation: z.string().describe('Explanation of the bias in the second source report.'),
  source3BiasExplanation: z.string().describe('Explanation of the bias in the third source report.'),
});
export type AnalyzeNewsBiasOutput = z.infer<typeof AnalyzeNewsBiasOutputSchema>;

export async function analyzeNewsBias(input: AnalyzeNewsBiasInput): Promise<AnalyzeNewsBiasOutput> {
  return analyzeNewsBiasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewsBiasPrompt',
  input: {schema: AnalyzeNewsBiasInputSchema},
  output: {schema: AnalyzeNewsBiasOutputSchema},
  prompt: `You are an AI tool that assists in determining bias in news reports.

You will be given a fact and three different reports of that fact from different sources.
Each source has a known bias (left, neutral, or right).

Your task is to analyze the reports and determine the overall bias, and explain the bias in each source's report.

Fact: {{{fact}}}

Source 1 Report (Bias: {{{source1Bias}}}):
{{{source1Report}}}

Source 2 Report (Bias: {{{source2Bias}}}):
{{{source2Report}}}

Source 3 Report (Bias: {{{source3Bias}}}):
{{{source3Report}}}

Overall Bias:`,
});

const analyzeNewsBiasFlow = ai.defineFlow(
  {
    name: 'analyzeNewsBiasFlow',
    inputSchema: AnalyzeNewsBiasInputSchema,
    outputSchema: AnalyzeNewsBiasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
