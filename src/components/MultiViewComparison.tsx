import { articles } from '@/lib/data';
import type { Article } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { ScoreBadge } from './ScoreBadge';
import Image from 'next/image';
import Link from 'next/link';

interface MultiViewComparisonProps {
  topicId: string;
  currentArticleId: string;
}

export function MultiViewComparison({ topicId, currentArticleId }: MultiViewComparisonProps) {
  const relatedArticles = articles.filter(
    (a) => a.topicId === topicId
  );

  const leftArticle = relatedArticles.find(a => a.bias === 'left');
  const centerArticle = relatedArticles.find(a => a.bias === 'center');
  const rightArticle = relatedArticles.find(a => a.bias === 'right');

  const ViewCard = ({ article }: { article?: Article }) => {
    if (!article) return null;

    const isCurrent = article.id === currentArticleId;

    return (
      <Link href={`/article/${article.id}`} className="block">
        <Card className={`h-full transition-all duration-300 hover:shadow-lg ${isCurrent ? 'border-primary ring-2 ring-primary' : 'hover:-translate-y-1'}`}>
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
                <div className="relative h-6 w-6">
                 {/*  <Image src={article.source.logoUrl} alt={article.source.name} fill className="object-contain" /> */}
                </div>
                <span className="font-semibold">{article.source.name}</span>
            </div>
            <ScoreBadge bias={article.bias} credibilityScore={article.credibilityScore} />
            <CardTitle className="text-base pt-2">{article.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-xs">{article.summary}</CardDescription>
          </CardContent>
        </Card>
      </Link>
    );
  };
  
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4 font-headline">
        Multi-View Comparison
      </h2>
      <p className="mb-6 text-muted-foreground">
        See how this story is covered from different perspectives.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ViewCard article={leftArticle} />
        <ViewCard article={centerArticle} />
        <ViewCard article={rightArticle} />
      </div>
    </div>
  );
}
