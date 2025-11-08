import { articles } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { ScoreBadge } from '@/components/ScoreBadge';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { VoicePlayer } from '@/components/VoicePlayer';
import { MultiViewComparison } from '@/components/MultiViewComparison';

interface ArticlePageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return articles.map(article => ({
    id: article.id,
  }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = articles.find(a => a.id === params.id);

  if (!article) {
    notFound();
  }
  
  const readingTime = Math.ceil(article.content.split(' ').length / 200);

  return (
    <article>
      <div className="container relative mx-auto max-w-4xl px-4 py-12">
        <div className="space-y-4 text-center">
            <Badge variant="secondary" className="w-fit bg-accent/20 text-accent-foreground/80">{article.category}</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
                {article.title}
            </h1>
            <div className="flex justify-center items-center space-x-4 text-muted-foreground">
                <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <time dateTime={article.publishedAt}>
                        {format(new Date(article.publishedAt), 'MMMM d, yyyy')}
                    </time>
                </div>
                <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>{readingTime} min read</span>
                </div>
            </div>
            <div className="flex justify-center pt-2">
                <ScoreBadge bias={article.bias} credibilityScore={article.credibilityScore} />
            </div>
        </div>

        <div className="relative w-full h-96 mt-12 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={article.imageHint}
          />
        </div>
        
        <div className="prose prose-lg dark:prose-invert mx-auto mt-12">
            <p className="lead text-xl text-muted-foreground">{article.summary}</p>
        </div>

        <div className="mt-8">
            <VoicePlayer text={`${article.title}. ${article.content}`} />
        </div>

        <div className="prose prose-lg dark:prose-invert mx-auto mt-8 max-w-none">
            <p>{article.content}</p>
        </div>
        
        <MultiViewComparison topicId={article.topicId} currentArticleId={article.id} />
      </div>
    </article>
  );
}
