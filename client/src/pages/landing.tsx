import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ThermometerSun, Eye, Users, TrendingUp, Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";
import type { Article } from "@shared/schema";

export default function Landing() {
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const { data: articles = [], isLoading } = useQuery<Article[]>({
    queryKey: ['/api/articles', selectedCategory],
  });

  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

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

  return (
    <div className="min-h-screen bg-background font-hindi">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="flex justify-between items-center py-2 border-b border-primary-foreground/20 text-sm">
            <div className="flex items-center space-x-4">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                आज: गुरुवार, 14 दिसंबर 2023
              </span>
              <span className="flex items-center">
                <ThermometerSun className="w-4 h-4 mr-1" />
                नई दिल्ली: 18°C
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLogin}
                className="text-primary-foreground hover:text-accent"
                data-testid="button-login"
              >
                लॉगिन
              </Button>
              <Button 
                size="sm" 
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={handleLogin}
                data-testid="button-subscribe-header"
              >
                सब्सक्राइब करें
              </Button>
            </div>
          </div>
          
          {/* Main Header */}
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <img 
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
                alt="News Logo" 
                className="w-12 h-12 rounded-full object-cover" 
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-site-title">घर तक एक्सप्रेस न्यूज</h1>
                <p className="text-sm text-primary-foreground/80 font-english" data-testid="text-company-name">AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === selectedCategory ? "" : category)}
                  className={`hover:text-accent transition-colors ${
                    selectedCategory === category ? "text-accent" : ""
                  }`}
                  data-testid={`link-category-${category}`}
                >
                  {category}
                </button>
              ))}
              <button className="hover:text-accent transition-colors" data-testid="link-epaper">
                ई-पेपर
              </button>
            </nav>
          </div>
        </div>
      </header>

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
            {isLoading ? (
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
            ) : articles.length === 0 ? (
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
                      data-testid="button-show-all"
                    >
                      सभी समाचार देखें
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Hero Article */}
                {articles[0] && (
                  <Card className="overflow-hidden" data-testid={`card-hero-article-${articles[0].id}`}>
                    {articles[0].imageUrl && (
                      <img 
                        src={articles[0].imageUrl} 
                        alt={articles[0].title}
                        className="w-full h-64 md:h-80 object-cover" 
                      />
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <Badge className={getCategoryColor(articles[0].category)}>
                          {articles[0].category}
                        </Badge>
                        <span className="text-muted-foreground text-sm">
                          {new Date(articles[0].publishedAt || articles[0].createdAt).toLocaleDateString('hi-IN')}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold mb-3" data-testid={`text-title-${articles[0].id}`}>
                        {articles[0].title}
                      </h2>
                      {articles[0].excerpt && (
                        <p className="text-muted-foreground mb-4" data-testid={`text-excerpt-${articles[0].id}`}>
                          {articles[0].excerpt}
                        </p>
                      )}
                      {articles[0].isPremium && (
                        <Badge variant="secondary" className="mb-4">
                          प्रीमियम कंटेंट
                        </Badge>
                      )}
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-primary"
                        onClick={handleLogin}
                        data-testid={`button-read-more-${articles[0].id}`}
                      >
                        पूरी खबर पढ़ें →
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {articles.slice(1).map((article) => (
                    <Card 
                      key={article.id} 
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
                        <div className="flex items-center space-x-2 mb-3">
                          <Badge className={getCategoryColor(article.category)} size="sm">
                            {article.category}
                          </Badge>
                          <span className="text-muted-foreground text-xs">
                            {new Date(article.publishedAt || article.createdAt).toLocaleDateString('hi-IN')}
                          </span>
                        </div>
                        <h3 className="font-bold mb-2" data-testid={`text-title-${article.id}`}>
                          {article.title}
                        </h3>
                        {article.excerpt && (
                          <p className="text-muted-foreground text-sm mb-3" data-testid={`text-excerpt-${article.id}`}>
                            {article.excerpt}
                          </p>
                        )}
                        {article.isPremium && (
                          <Badge variant="secondary" size="sm" className="mb-3">
                            प्रीमियम
                          </Badge>
                        )}
                        <Button 
                          variant="link" 
                          size="sm" 
                          className="p-0 h-auto text-primary"
                          onClick={handleLogin}
                          data-testid={`button-read-${article.id}`}
                        >
                          पढ़ें
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {/* E-Paper Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold" data-testid="text-epaper-title">आज का ई-पेपर</h2>
                  <Button 
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={handleLogin}
                    data-testid="button-subscribe-epaper"
                  >
                    सब्सक्राइब करें
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map((page) => (
                    <div key={page} className="text-center">
                      <img 
                        src={`https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400`}
                        alt={`E-Paper Page ${page}`}
                        className="w-full rounded-lg shadow-md mb-2" 
                      />
                      <p className="text-sm text-muted-foreground" data-testid={`text-page-${page}`}>पृष्ठ {page}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <p className="text-center text-muted-foreground" data-testid="text-subscription-required">
                    🔒 पूरा ई-पेपर पढ़ने के लिए सब्सक्रिप्शन की आवश्यकता है
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Quick Links */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4" data-testid="text-quick-links">त्वरित लिंक</h3>
                <div className="space-y-3">
                  <button className="flex items-center w-full text-left text-muted-foreground hover:text-primary transition-colors" data-testid="link-today-paper">
                    📰 आज का अखबार
                  </button>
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
                <h3 className="font-bold mb-4" data-testid="text-weather-title">मौसम की जानकारी</h3>
                <div className="text-center">
                  <div className="text-4xl mb-2">☀️</div>
                  <p className="text-2xl font-bold" data-testid="text-temperature">18°C</p>
                  <p className="text-muted-foreground" data-testid="text-city">नई दिल्ली</p>
                  <p className="text-sm text-muted-foreground mt-2" data-testid="text-weather-desc">धूप खिली हुई</p>
                </div>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-4" data-testid="text-trending">ट्रेंडिंग</h3>
                <div className="space-y-3">
                  {["संसदीय बहस", "आर्थिक सुधार", "क्रिकेट विश्व कप", "बॉलीवुड समाचार"].map((topic, index) => (
                    <div key={topic} className="flex items-start space-x-3">
                      <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </span>
                      <button className="text-sm hover:text-primary transition-colors text-left" data-testid={`link-trending-${index + 1}`}>
                        {topic}
                      </button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Advertisement Space */}
            <Card>
              <CardContent className="p-6 text-center">
                <p className="text-muted-foreground text-sm mb-2">विज्ञापन</p>
                <div className="bg-muted h-40 rounded flex items-center justify-center">
                  <span className="text-muted-foreground">300 x 250</span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4" data-testid="text-footer-title">घर तक एक्सप्रेस न्यूज</h3>
              <p className="text-primary-foreground/80 text-sm mb-4 font-english" data-testid="text-footer-company">AN NEXT MEDIA NETWORK PRIVATE LIMITED</p>
              <p className="text-primary-foreground/80 text-sm" data-testid="text-footer-tagline">भारत का विश्वसनीय समाचार स्रोत</p>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">श्रेणियां</h4>
              <div className="space-y-2 text-sm">
                {categories.slice(0, 4).map((category) => (
                  <button key={category} className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid={`link-footer-${category}`}>
                    {category}
                  </button>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">सेवाएं</h4>
              <div className="space-y-2 text-sm">
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-epaper">ई-पेपर</button>
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-subscription">सब्सक्रिप्शन</button>
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-mobile-app">मोबाइल ऐप</button>
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-newsletter">न्यूजलेटर</button>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-4">संपर्क</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <p className="flex items-center" data-testid="text-phone">
                  <Phone className="w-4 h-4 mr-2" />+91 11 2345 6789
                </p>
                <p className="flex items-center" data-testid="text-email">
                  <Mail className="w-4 h-4 mr-2" />info@ghartak.news
                </p>
                <div className="flex space-x-4 mt-4">
                  <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="link-facebook">
                    <Facebook className="w-5 h-5" />
                  </button>
                  <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="link-twitter">
                    <Twitter className="w-5 h-5" />
                  </button>
                  <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="link-youtube">
                    <Youtube className="w-5 h-5" />
                  </button>
                  <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="link-instagram">
                    <Instagram className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
            <p data-testid="text-copyright">&copy; 2023 AN NEXT MEDIA NETWORK PRIVATE LIMITED. सभी अधिकार सुरक्षित।</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
