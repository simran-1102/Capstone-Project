import { analyzeUserEmotionAndRecommendNews } from '@/ai/flows/analyze-user-emotion-and-recommend-news';
import { articles, user } from '@/lib/data';
import { ArticleCard } from '@/components/ArticleCard';
import type { Article } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { emotionalState, recommendedArticles } = await analyzeUserEmotionAndRecommendNews({
    readingHistory: user.readingHistory,
    categories: ['Politics', 'Environment', 'Health'],
  });

  const getEmotionMessage = () => {
    switch (emotionalState) {
      case 'positive':
        return "You seem to be in a positive mood! Here's some engaging content to keep the momentum going.";
      case 'negative':
        return "It looks like you might appreciate something more uplifting. Here are some calming and positive stories.";
      case 'neutral':
        return "Feeling neutral? Here are some motivational and interesting articles to spark your curiosity.";
    }
  };

  const filteredArticles = articles.filter(article =>
    recommendedArticles.includes(article.title)
  );
  
  // If AI recommendations are sparse, fill with other articles.
  const displayArticles = [...filteredArticles];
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayArticles.map((article, index) => (
          <ArticleCard key={article.id} article={article} priority={index < 3} />
        ))}
      </div>
    </div>
  );
}
