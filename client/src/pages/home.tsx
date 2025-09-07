import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ArticleCard from "@/components/article-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Article } from "@shared/schema";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const { toast } = useToast();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { data: articles = [], isLoading, error } = useQuery<Article[]>({
    queryKey: ['/api/articles', selectedCategory],
    retry: false,
  });

  const { data: premiumArticles = [], isLoading: premiumLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles/premium', selectedCategory],
    retry: false,
    enabled: user?.subscriptionStatus === 'active',
  });

  // Handle unauthorized errors
  useEffect(() => {
    if (error && isUnauthorizedError(error as Error)) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [error, toast]);

  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  const allArticles = [...articles, ...(user?.subscriptionStatus === 'active' ? premiumArticles : [])];

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />

      {/* Breaking News */}
      <div className="bg-destructive text-destructive-foreground py-2">
        <div className="container mx-auto px-4">
          <div className="flex items-center">
            <span className="bg-destructive-foreground text-destructive px-3 py-1 rounded font-bold mr-4 breaking-news">
              तत्काल
            </span>
            <div className="overflow-hidden">
              <div className="animate-pulse">
                <span>राजधानी में आज भारी वर्षा की संभावना, मौसम विभाग ने जारी की चेतावनी...</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main News Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Button
                variant={selectedCategory === "" ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory("")}
                data-testid="button-category-all"
              >
                सभी
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`button-category-${category}`}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Subscription Status */}
            {user?.subscriptionStatus !== 'active' && (
              <Card className="border-accent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-accent-foreground">प्रीमियम कंटेंट के लिए सब्सक्राइब करें</h3>
                      <p className="text-sm text-muted-foreground">विशेष लेख, ई-पेपर और अधिक सुविधाओं का आनंद लें</p>
                    </div>
                    <Link href="/subscribe">
                      <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-subscribe-premium">
                        सब्सक्राइब करें
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {(isLoading || premiumLoading) ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="animate-pulse">
                      <div className="bg-muted h-48 w-full"></div>
                      <div className="p-6 space-y-3">
                        <div className="bg-muted h-4 w-1/4 rounded"></div>
                        <div className="bg-muted h-6 w-3/4 rounded"></div>
                        <div className="bg-muted h-4 w-full rounded"></div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : allArticles.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <h3 className="text-xl font-semibold mb-2">कोई समाचार उपलब्ध नहीं</h3>
                  <p className="text-muted-foreground">
                    {selectedCategory 
                      ? `${selectedCategory} श्रेणी में कोई समाचार नहीं मिला।` 
                      : "वर्तमान में कोई समाचार उपलब्ध नहीं है।"
                    }
                  </p>
                  {selectedCategory && (
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedCategory("")}
                      className="mt-4"
                      data-testid="button-show-all-articles"
                    >
                      सभी समाचार देखें
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Hero Article */}
                {allArticles[0] && (
                  <ArticleCard article={allArticles[0]} featured={true} />
                )}

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {allArticles.slice(1).map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </>
            )}

            {/* E-Paper Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold" data-testid="text-epaper-section-title">आज का ई-पेपर</h2>
                  {user?.subscriptionStatus === 'active' ? (
                    <Link href="/e-paper">
                      <Button data-testid="button-view-epaper">ई-पेपर देखें</Button>
                    </Link>
                  ) : (
                    <Link href="/subscribe">
                      <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-subscribe-epaper">
                        सब्सक्राइब करें
                      </Button>
                    </Link>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map((page) => (
                    <div key={page} className="text-center">
                      <img 
                        src={`https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400`}
                        alt={`E-Paper Page ${page}`}
                        className="w-full rounded-lg shadow-md mb-2" 
                      />
                      <p className="text-sm text-muted-foreground" data-testid={`text-epaper-page-${page}`}>पृष्ठ {page}</p>
                    </div>
                  ))}
                </div>
                {user?.subscriptionStatus !== 'active' && (
                  <div className="mt-6 p-4 bg-muted rounded-lg">
                    <p className="text-center text-muted-foreground" data-testid="text-epaper-subscription-required">
                      🔒 पूरा ई-पेपर पढ़ने के लिए सब्सक्रिप्शन की आवश्यकता है
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* User Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  {user?.profileImageUrl && (
                    <img 
                      src={user.profileImageUrl} 
                      alt="Profile" 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold" data-testid="text-user-name">
                      {user?.firstName && user?.lastName 
                        ? `${user.firstName} ${user.lastName}`
                        : user?.email || 'उपयोगकर्ता'
                      }
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid="text-subscription-status">
                      {user?.subscriptionStatus === 'active' 
                        ? `${user.subscriptionPlan || 'सक्रिय'} सदस्य`
                        : 'मुफ्त सदस्य'
                      }
                    </p>
                  </div>
                </div>
                
                {user?.role === 'admin' && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm" className="w-full mb-2" data-testid="button-admin-dashboard">
                      एडमिन डैशबोर्ड
                    </Button>
                  </Link>
                )}
                
                {user?.subscriptionStatus !== 'active' && (
                  <Link href="/subscribe">
                    <Button size="sm" className="w-full" data-testid="button-upgrade-subscription">
                      सब्सक्रिप्शन अपग्रेड करें
                    </Button>
                  </Link>
                )}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4" data-testid="text-quick-links-title">त्वरित लिंक</h3>
                <div className="space-y-3">
                  <Link href="/e-paper">
                    <button className="flex items-center w-full text-left text-muted-foreground hover:text-primary transition-colors" data-testid="link-today-paper">
                      📰 आज का अखबार
                    </button>
                  </Link>
                  <button className="flex items-center w-full text-left text-muted-foreground hover:text-primary transition-colors" data-testid="link-live-news">
                    📺 लाइव न्यूज
                  </button>
                  <button className="flex items-center w-full text-left text-muted-foreground hover:text-primary transition-colors" data-testid="link-photo-gallery">
                    📷 फोटो गैलरी
                  </button>
                  <button className="flex items-center w-full text-left text-muted-foreground hover:text-primary transition-colors" data-testid="link-podcast">
                    🎙️ पॉडकास्ट
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* Weather Widget */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4" data-testid="text-weather-widget-title">मौसम की जानकारी</h3>
                <div className="text-center">
                  <div className="text-4xl mb-2">☀️</div>
                  <p className="text-2xl font-bold" data-testid="text-weather-temperature">18°C</p>
                  <p className="text-muted-foreground" data-testid="text-weather-city">नई दिल्ली</p>
                  <p className="text-sm text-muted-foreground mt-2" data-testid="text-weather-condition">धूप खिली हुई</p>
                </div>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4" data-testid="text-trending-title">ट्रेंडिंग</h3>
                <div className="space-y-3">
                  {["संसदीय बहस", "आर्थिक सुधार", "क्रिकेट विश्व कप", "बॉलीवुड समाचार"].map((topic, index) => (
                    <div key={topic} className="flex items-start space-x-3">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </span>
                      <button className="text-sm hover:text-primary transition-colors text-left" data-testid={`link-trending-topic-${index + 1}`}>
                        {topic}
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
