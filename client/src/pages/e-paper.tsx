import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Calendar, Download, Eye, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import type { Epaper } from "@shared/schema";

export default function EPaper() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedEpaper, setSelectedEpaper] = useState<Epaper | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to login to access e-paper. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  // Check subscription status
  useEffect(() => {
    if (!authLoading && isAuthenticated && user?.subscriptionStatus !== 'active') {
      toast({
        title: "Subscription Required",
        description: "Active subscription required to access e-paper.",
        variant: "destructive",
      });
    }
  }, [user, authLoading, isAuthenticated, toast]);

  const { data: epapers = [], isLoading, error } = useQuery<Epaper[]>({
    queryKey: ['/api/epapers'],
    retry: false,
  });

  const { data: latestEpaper, isLoading: latestLoading } = useQuery<Epaper>({
    queryKey: ['/api/epapers/latest'],
    retry: false,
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

  const handleViewEpaper = (epaper: Epaper) => {
    if (user?.subscriptionStatus !== 'active') {
      toast({
        title: "सब्सक्रिप्शन आवश्यक",
        description: "ई-पेपर देखने के लिए सक्रिय सब्सक्रिप्शन की आवश्यकता है।",
        variant: "destructive",
      });
      return;
    }
    setSelectedEpaper(epaper);
    setCurrentPage(1);
  };

  const handleDownloadPdf = async (epaper: Epaper) => {
    if (user?.subscriptionStatus !== 'active') {
      toast({
        title: "सब्सक्रिप्शन आवश्यक",
        description: "PDF डाउनलोड करने के लिए सक्रिय सब्सक्रिप्शन की आवश्यकता है।",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(`/api/epapers/${epaper.id}/pdf`, {
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error('Failed to get PDF URL');
      }
      
      const data = await response.json();
      window.open(data.pdfUrl, '_blank');
    } catch (error) {
      toast({
        title: "त्रुटि",
        description: "PDF डाउनलोड करने में समस्या हुई।",
        variant: "destructive",
      });
    }
  };

  const nextPage = () => {
    if (selectedEpaper && currentPage < selectedEpaper.pageCount) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const zoomIn = () => {
    setZoomLevel(Math.min(zoomLevel + 25, 200));
  };

  const zoomOut = () => {
    setZoomLevel(Math.max(zoomLevel - 25, 50));
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect via useEffect
  }

  return (
    <div className="min-h-screen bg-background font-hindi">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" data-testid="text-epaper-title">ई-पेपर</h1>
            <p className="text-muted-foreground">डिजिटल अखबार पढ़ें</p>
          </div>
          
          {user?.subscriptionStatus !== 'active' && (
            <Link href="/subscribe">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-subscribe-now">
                अभी सब्सक्राइब करें
              </Button>
            </Link>
          )}
        </div>

        {user?.subscriptionStatus !== 'active' ? (
          /* Subscription Required Message */
          <Card className="border-accent">
            <CardContent className="p-8 text-center">
              <div className="max-w-md mx-auto">
                <div className="text-4xl mb-4">🔒</div>
                <h2 className="text-xl font-bold mb-4" data-testid="text-subscription-required">सब्सक्रिप्शन आवश्यक</h2>
                <p className="text-muted-foreground mb-6">
                  ई-पेपर पढ़ने के लिए आपको सक्रिय सब्सक्रिप्शन की आवश्यकता है। 
                  हमारे प्रीमियम प्लान के साथ सभी ई-पेपर और विशेष सामग्री का आनंद लें।
                </p>
                <Link href="/subscribe">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90" data-testid="button-get-subscription">
                    सब्सक्रिप्शन प्राप्त करें
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : selectedEpaper ? (
          /* E-paper Viewer */
          <div className="space-y-6">
            {/* Viewer Header */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Button 
                      variant="outline" 
                      onClick={() => setSelectedEpaper(null)}
                      data-testid="button-back-to-list"
                    >
                      ← वापस जाएं
                    </Button>
                    <div>
                      <h2 className="font-bold" data-testid={`text-epaper-title-${selectedEpaper.id}`}>
                        {selectedEpaper.title}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {new Date(selectedEpaper.date).toLocaleDateString('hi-IN')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-muted-foreground" data-testid="text-page-info">
                      पेज {currentPage} of {selectedEpaper.pageCount}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleDownloadPdf(selectedEpaper)}
                      data-testid="button-download-pdf"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Viewer Controls */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={prevPage}
                      disabled={currentPage === 1}
                      data-testid="button-prev-page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={nextPage}
                      disabled={currentPage === selectedEpaper.pageCount}
                      data-testid="button-next-page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={zoomOut}
                      disabled={zoomLevel === 50}
                      data-testid="button-zoom-out"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </Button>
                    <span className="text-sm px-3 py-1 bg-muted rounded" data-testid="text-zoom-level">
                      {zoomLevel}%
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={zoomIn}
                      disabled={zoomLevel === 200}
                      data-testid="button-zoom-in"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* E-paper Display */}
            <Card>
              <CardContent className="p-8">
                <div className="text-center">
                  <div 
                    className="inline-block border rounded-lg shadow-lg bg-white"
                    style={{ transform: `scale(${zoomLevel / 100})` }}
                  >
                    <img
                      src={selectedEpaper.thumbnailUrl || `https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=1000&page=${currentPage}`}
                      alt={`${selectedEpaper.title} - Page ${currentPage}`}
                      className="max-w-full h-auto"
                      data-testid={`img-epaper-page-${currentPage}`}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* E-paper List */
          <div className="space-y-8">
            {/* Latest E-paper */}
            {latestEpaper && (
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold">आज का ई-पेपर</h2>
                    <Badge>नवीनतम</Badge>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <img
                        src={latestEpaper.thumbnailUrl || "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500"}
                        alt={latestEpaper.title}
                        className="w-full rounded-lg shadow-md"
                      />
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold mb-2" data-testid={`text-latest-epaper-title-${latestEpaper.id}`}>
                          {latestEpaper.title}
                        </h3>
                        <p className="text-muted-foreground flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(latestEpaper.date).toLocaleDateString('hi-IN')}
                        </p>
                        <p className="text-muted-foreground">
                          {latestEpaper.pageCount} पृष्ठ
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Button 
                          onClick={() => handleViewEpaper(latestEpaper)}
                          className="w-full"
                          data-testid={`button-view-latest-epaper-${latestEpaper.id}`}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          पढ़ें
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => handleDownloadPdf(latestEpaper)}
                          className="w-full"
                          data-testid={`button-download-latest-epaper-${latestEpaper.id}`}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          PDF डाउनलोड करें
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* All E-papers */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-xl font-bold mb-6">सभी ई-पेपर</h2>
                
                {isLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-muted h-48 rounded-lg mb-3"></div>
                        <div className="bg-muted h-4 w-3/4 rounded mb-2"></div>
                        <div className="bg-muted h-3 w-1/2 rounded"></div>
                      </div>
                    ))}
                  </div>
                ) : epapers.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-4xl mb-4">📰</div>
                    <h3 className="text-lg font-semibold mb-2">कोई ई-पेपर उपलब्ध नहीं</h3>
                    <p className="text-muted-foreground">अभी तक कोई ई-पेपर प्रकाशित नहीं किया गया है।</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {epapers.map((epaper) => (
                      <Card key={epaper.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="aspect-[3/4] relative">
                          <img
                            src={epaper.thumbnailUrl || "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=400"}
                            alt={epaper.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-bold mb-2" data-testid={`text-epaper-title-${epaper.id}`}>
                            {epaper.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-3 flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(epaper.date).toLocaleDateString('hi-IN')}
                          </p>
                          <p className="text-xs text-muted-foreground mb-4">
                            {epaper.pageCount} पृष्ठ
                          </p>
                          <div className="space-y-2">
                            <Button 
                              size="sm" 
                              onClick={() => handleViewEpaper(epaper)}
                              className="w-full"
                              data-testid={`button-view-epaper-${epaper.id}`}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              पढ़ें
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              onClick={() => handleDownloadPdf(epaper)}
                              className="w-full"
                              data-testid={`button-download-epaper-${epaper.id}`}
                            >
                              <Download className="w-4 h-4 mr-2" />
                              PDF
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
