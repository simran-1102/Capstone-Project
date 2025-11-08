import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScoreBadge } from '@/components/ScoreBadge';
import type { Article } from '@/lib/types';
import { Badge } from './ui/badge';

interface ArticleCardProps {
  article: Article;
  priority?: boolean;
}

export function ArticleCard({ article, priority = false }: ArticleCardProps) {
  return (
    <Link href={`/article/${article.id}`} className="block group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in">
        <div className="relative w-full h-48">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            priority={priority}
            data-ai-hint={article.imageHint}
          />
        </div>
        <CardHeader>
          <Badge variant="secondary" className="w-fit mb-2 bg-accent/20 text-accent-foreground/80">{article.category}</Badge>
          <CardTitle className="text-lg leading-tight group-hover:text-primary">
            {article.title}
          </CardTitle>
          <CardDescription className="text-sm pt-2">
            {article.summary}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow"></CardContent>
        <CardFooter>
          <ScoreBadge
            bias={article.bias}
            credibilityScore={article.credibilityScore}
          />
        </CardFooter>
      </Card>
    </Link>
  );
}
