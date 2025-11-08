'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { analyzeUserEmotionAndRecommendNews } from '@/ai/flows/analyze-user-emotion-and-recommend-news';
import { articles, user as mockUser } from '@/lib/data';
import { ArticleCard } from '@/components/ArticleCard';
import type { Article } from '@/lib/types';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type EmotionalState = 'positive' | 'neutral' | 'negative';
type Recommendation = {
  emotionalState: EmotionalState;
  recommendedArticles: string[];
};

export default function Home() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionalState | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    async function getRecommendations() {
      if (isUserLoading || !user) return;

      setIsLoading(true);
      
      // This is a placeholder for fetching actual user reading history from Firestore.
      const readingHistory = mockUser.readingHistory;

      const result = await analyzeUserEmotionAndRecommendNews({
        readingHistory: readingHistory,
        categories: ['Politics', 'Environment', 'Health'],
      });
      
      // If user hasn't manually selected an emotion, use the one from AI
      if (!selectedEmotion) {
        setSelectedEmotion(result.emotionalState);
      }
      setRecommendation(result);
      setIsLoading(false);
    }

    getRecommendations();
  }, [user, isUserLoading]);

  const handleEmotionChange = async (emotion: EmotionalState) => {
    setSelectedEmotion(emotion);
    setIsLoading(true);

    // This is a placeholder for fetching actual user reading history from Firestore.
    const readingHistory = mockUser.readingHistory;
    
    // Create a new input for the flow based on the selected emotion.
    const result = await analyzeUserEmotionAndRecommendNews({
        readingHistory: readingHistory,
        categories: ['Politics', 'Environment', 'Health'],
    });

    // We will use the new emotion, but keep the article recommendations from the AI
    setRecommendation({
      emotionalState: emotion,
      recommendedArticles: result.recommendedArticles,
    });
    
    setIsLoading(false);
  };

  const getEmotionMessage = () => {
    if (!selectedEmotion) return "Curating your personalized news feed...";
    
    switch (selectedEmotion) {
      case 'positive':
        return "You seem to be in a positive mood! Here's some engaging content to keep the momentum going.";
      case 'negative':
        return "It looks like you might appreciate something more uplifting. Here are some calming and positive stories.";
      case 'neutral':
        return "Feeling neutral? Here are some motivational and interesting articles to spark your curiosity.";
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-4rem)]">
        <Loader2 className="h-10 w-10 animate-spin" />
      </div>
    );
  }
  
  const displayArticles: Article[] = recommendation 
    ? articles.filter(article => recommendation.recommendedArticles.includes(article.title))
    : [];

  // If AI recommendations are sparse, fill with other articles.
  if(displayArticles.length < 6) {
    const additionalArticles = articles.filter(a => !displayArticles.find(da => da.id === a.id)).slice(0, 6 - displayArticles.length);
    displayArticles.push(...additionalArticles);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
          Your Personalized Feed
        </h1>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          {getEmotionMessage()}
        </p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="flex items-center space-x-2">
          <Label htmlFor="emotion-select">Adjust your mood:</Label>
          <Select
            value={selectedEmotion || ''}
            onValueChange={(value: EmotionalState) => handleEmotionChange(value)}
            disabled={isLoading}
          >
            <SelectTrigger id="emotion-select" className="w-[180px]">
              <SelectValue placeholder="Change feeling" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="positive">Positive</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="negative">Negative</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-10 w-10 animate-spin" />
        </div>
      ): (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} priority={index < 3} />
          ))}
        </div>
      )}
    </div>
  );
}
