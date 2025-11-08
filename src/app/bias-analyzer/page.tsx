'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { runBiasAnalysis } from '@/app/actions';
import { Loader2, Sparkles } from 'lucide-react';
import { type AnalyzeNewsBiasOutput } from '@/ai/flows/analyze-news-bias';
import { Separator } from '@/components/ui/separator';

const biasSchema = z.enum(['left', 'neutral', 'right']);

const formSchema = z.object({
  fact: z.string().min(20, 'Please provide a more detailed fact.'),
  source1Report: z.string().min(20, 'Please provide a more detailed report.'),
  source1Bias: biasSchema,
  source2Report: z.string().min(20, 'Please provide a more detailed report.'),
  source2Bias: biasSchema,
  source3Report: z.string().min(20, 'Please provide a more detailed report.'),
  source3Bias: biasSchema,
});

type FormValues = z.infer<typeof formSchema>;

export default function BiasAnalyzerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeNewsBiasOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fact: '',
      source1Report: '',
      source1Bias: 'left',
      source2Report: '',
      source2Bias: 'neutral',
      source3Report: '',
      source3Bias: 'right',
    },
  });

  async function onSubmit(data: FormValues) {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const result = await runBiasAnalysis(data);

    if ('error' in result) {
      setError(result.error);
    } else {
      setAnalysisResult(result);
    }

    setIsLoading(false);
  }

  const SourceInput = ({ id, biasLabel }: { id: 1 | 2 | 3, biasLabel: string }) => (
    <Card>
      <CardHeader>
        <CardTitle>Source {id}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={form.control}
          name={`source${id}Report`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Report Content</FormLabel>
              <FormControl>
                <Textarea placeholder={`Enter the report from the ${biasLabel.toLowerCase()}-leaning source...`} {...field} rows={6} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name={`source${id}Bias`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Assumed Bias</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a bias" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          AI Bias Analyzer
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Compare how different sources report on the same fact and let AI analyze the bias.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Core Fact</CardTitle>
              <CardDescription>Enter a simple, objective statement of fact that the reports are based on.</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="fact"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea placeholder="e.g., 'The unemployment rate dropped by 0.2% last month.'" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <SourceInput id={1} biasLabel="Left" />
            <SourceInput id={2} biasLabel="Neutral" />
            <SourceInput id={3} biasLabel="Right" />
          </div>

          <div className="text-center">
            <Button type="submit" disabled={isLoading} size="lg">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Analyze Bias
            </Button>
          </div>
        </form>
      </Form>

      {error && (
        <Card className="mt-8 border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">Analysis Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{error}</p>
          </CardContent>
        </Card>
      )}

      {analysisResult && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Analysis Results</CardTitle>
            <CardDescription>
              Overall detected bias: <span className="font-bold">{analysisResult.overallBias}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold">Source 1 Explanation</h3>
              <p className="text-muted-foreground">{analysisResult.source1BiasExplanation}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold">Source 2 Explanation</h3>
              <p className="text-muted-foreground">{analysisResult.source2BiasExplanation}</p>
            </div>
            <Separator />
            <div>
              <h3 className="font-semibold">Source 3 Explanation</h3>
              <p className="text-muted-foreground">{analysisResult.source3BiasExplanation}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
