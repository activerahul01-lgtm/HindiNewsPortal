import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Article } from "@shared/schema";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "मुख्य समाचार": "bg-destructive text-destructive-foreground",
      "राजनीति": "bg-blue-100 text-blue-800",
      "खेल": "bg-accent/20 text-accent-foreground",
      "मनोरंजन": "bg-pink-100 text-pink-800",
      "व्यापार": "bg-green-100 text-green-800",
      "तकनीक": "bg-purple-100 text-purple-800"
    };
    return colors[category] || "bg-muted text-muted-foreground";
  };

  const formatDate = (date: string | Date) => {
    const now = new Date();
    const articleDate = new Date(date);
    const diffInHours = Math.floor((now.getTime() - articleDate.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return "अभी-अभी";
    } else if (diffInHours < 24) {
      return `${diffInHours} घंटे पहले`;
    } else {
      return articleDate.toLocaleDateString('hi-IN');
    }
  };

  if (featured) {
    return (
      <Card className="overflow-hidden" data-testid={`card-featured-article-${article.id}`}>
        {article.imageUrl && (
          <img 
            src={article.imageUrl} 
            alt={article.title}
            className="w-full h-64 md:h-80 object-cover" 
          />
        )}
        <CardContent className="p-6">
          <div className="flex items-center space-x-4 mb-4">
            <Badge className={getCategoryColor(article.category)}>
              {article.category}
            </Badge>
            <span className="text-muted-foreground text-sm">
              {formatDate(article.publishedAt || article.createdAt)}
            </span>
            {article.isPremium && (
              <Badge variant="secondary">प्रीमियम</Badge>
            )}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3" data-testid={`text-article-title-${article.id}`}>
            {article.title}
          </h2>
          {article.excerpt && (
            <p className="text-muted-foreground mb-4" data-testid={`text-article-excerpt-${article.id}`}>
              {article.excerpt}
            </p>
          )}
          <Button 
            variant="link" 
            className="p-0 h-auto text-primary"
            data-testid={`button-read-more-${article.id}`}
          >
            पूरी खबर पढ़ें →
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-shadow"
      data-testid={`card-article-${article.id}`}
    >
      {article.imageUrl && (
        <img 
          src={article.imageUrl} 
          alt={article.title}
          className="w-full h-48 object-cover" 
        />
      )}
      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-3 flex-wrap gap-2">
          <Badge className={getCategoryColor(article.category)} size="sm">
            {article.category}
          </Badge>
          {article.isPremium && (
            <Badge variant="secondary" size="sm">
              प्रीमियम
            </Badge>
          )}
          <span className="text-muted-foreground text-xs ml-auto">
            {formatDate(article.publishedAt || article.createdAt)}
          </span>
        </div>
        <h3 className="font-bold mb-2 line-clamp-2" data-testid={`text-article-title-${article.id}`}>
          {article.title}
        </h3>
        {article.excerpt && (
          <p className="text-muted-foreground text-sm mb-3 line-clamp-3" data-testid={`text-article-excerpt-${article.id}`}>
            {article.excerpt}
          </p>
        )}
        <Button 
          variant="link" 
          size="sm" 
          className="p-0 h-auto text-primary"
          data-testid={`button-read-article-${article.id}`}
        >
          पढ़ें →
        </Button>
      </CardContent>
    </Card>
  );
}
