'use server';

import {
  analyzeNewsBias,
  type AnalyzeNewsBiasInput,
  type AnalyzeNewsBiasOutput,
} from '@/ai/flows/analyze-news-bias';
import { z } from 'zod';

const biasSchema = z.enum(['left', 'neutral', 'right']);

const formSchema = z.object({
  fact: z.string().min(10, 'Fact must be at least 10 characters.'),
  source1Report: z.string().min(10, 'Report 1 must be at least 10 characters.'),
  source1Bias: biasSchema,
  source2Report: z.string().min(10, 'Report 2 must be at least 10 characters.'),
  source2Bias: biasSchema,
  source3Report: z.string().min(10, 'Report 3 must be at least 10 characters.'),
  source3Bias: biasSchema,
});

export async function runBiasAnalysis(
  data: z.infer<typeof formSchema>
): Promise<AnalyzeNewsBiasOutput | { error: string }> {
  const validatedFields = formSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      error: 'Invalid form data.',
    };
  }

  try {
    const result = await analyzeNewsBias(validatedFields.data);
    return result;
  } catch (error) {
    console.error('Error running bias analysis:', error);
    return {
      error: 'An unexpected error occurred while analyzing bias.',
    };
  }
}
