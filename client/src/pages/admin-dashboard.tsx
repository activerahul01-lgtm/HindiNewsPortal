import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { 
  Newspaper, 
  Users, 
  Eye, 
  IndianRupee, 
  Plus, 
  Edit, 
  Trash2, 
  Save,
  BarChart3,
  FileText,
  Settings
} from "lucide-react";
import type { Article } from "@shared/schema";

interface AdminStats {
  totalArticles: number;
  totalSubscribers: number;
  todayViews: number;
  monthlyRevenue: number;
}

export default function AdminDashboard() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [articleForm, setArticleForm] = useState({
    title: "",
    content: "",
    excerpt: "",
    category: "",
    imageUrl: "",
    status: "draft" as "draft" | "published" | "archived",
    isPremium: false,
  });

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (!authLoading && (!isAuthenticated || user?.role !== 'admin')) {
      toast({
        title: "Unauthorized",
        description: "Admin access required. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, user, toast]);

  // Admin stats query
  const { data: stats, isLoading: statsLoading, error: statsError } = useQuery<AdminStats>({
    queryKey: ['/api/admin/stats'],
    retry: false,
  });

  // Articles query  
  const { data: articles = [], isLoading: articlesLoading, error: articlesError } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
    retry: false,
  });

  // Handle unauthorized errors
  useEffect(() => {
    const errors = [statsError, articlesError].filter(Boolean);
    errors.forEach(error => {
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
    });
  }, [statsError, articlesError, toast]);

  // Create article mutation
  const createArticleMutation = useMutation({
    mutationFn: async (articleData: typeof articleForm) => {
      const response = await apiRequest("POST", "/api/admin/articles", articleData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "सफलता",
        description: "आर्टिकल सफलतापूर्वक बनाया गया",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      resetForm();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "त्रुटि",
        description: "आर्टिकल बनाने में समस्या हुई",
        variant: "destructive",
      });
    },
  });

  // Update article mutation
  const updateArticleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<typeof articleForm> }) => {
      const response = await apiRequest("PUT", `/api/admin/articles/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "सफलता",
        description: "आर्टिकल सफलतापूर्वक अपडेट किया गया",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      setEditingArticle(null);
      resetForm();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "त्रुटि",
        description: "आर्टिकल अपडेट करने में समस्या हुई",
        variant: "destructive",
      });
    },
  });

  // Delete article mutation
  const deleteArticleMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/articles/${id}`);
    },
    onSuccess: () => {
      toast({
        title: "सफलता",
        description: "आर्टिकल सफलतापूर्वक डिलीट किया गया",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "त्रुटि",
        description: "आर्टिकल डिलीट करने में समस्या हुई",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setArticleForm({
      title: "",
      content: "",
      excerpt: "",
      category: "",
      imageUrl: "",
      status: "draft",
      isPremium: false,
    });
    setEditingArticle(null);
  };

  const handleEditArticle = (article: Article) => {
    setEditingArticle(article);
    setArticleForm({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt || "",
      category: article.category,
      imageUrl: article.imageUrl || "",
      status: article.status as "draft" | "published" | "archived",
      isPremium: article.isPremium,
    });
  };

  const handleSubmitArticle = () => {
    if (!articleForm.title || !articleForm.content || !articleForm.category) {
      toast({
        title: "त्रुटि",
        description: "कृपया सभी आवश्यक फील्ड भरें",
        variant: "destructive",
      });
      return;
    }

    if (editingArticle) {
      updateArticleMutation.mutate({ id: editingArticle.id, data: articleForm });
    } else {
      createArticleMutation.mutate(articleForm);
    }
  };

  const handleDeleteArticle = (id: string) => {
    if (confirm("क्या आप वाकई इस आर्टिकल को डिलीट करना चाहते हैं?")) {
      deleteArticleMutation.mutate(id);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      published: "default",
      draft: "secondary",
      archived: "destructive",
    };
    
    const labels: Record<string, string> = {
      published: "प्रकाशित",
      draft: "ड्राफ्ट", 
      archived: "संग्रहीत",
    };

    return (
      <Badge variant={variants[status]} data-testid={`badge-status-${status}`}>
        {labels[status] || status}
      </Badge>
    );
  };

  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-hindi">
      <div className="flex h-screen">
        {/* Sidebar */}
        <div className="w-64 bg-primary text-primary-foreground">
          <div className="p-6">
            <h2 className="text-xl font-bold" data-testid="text-admin-title">एडमिन डैशबोर्ड</h2>
          </div>
          <nav className="mt-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full text-left px-6 py-3 hover:bg-primary/80 transition-colors flex items-center ${
                activeTab === "overview" ? "bg-primary/80" : ""
              }`}
              data-testid="button-nav-overview"
            >
              <BarChart3 className="w-4 h-4 mr-3" />
              डैशबोर्ड
            </button>
            <button
              onClick={() => setActiveTab("articles")}
              className={`w-full text-left px-6 py-3 hover:bg-primary/80 transition-colors flex items-center ${
                activeTab === "articles" ? "bg-primary/80" : ""
              }`}
              data-testid="button-nav-articles"
            >
              <Newspaper className="w-4 h-4 mr-3" />
              आर्टिकल मैनेजमेंट
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`w-full text-left px-6 py-3 hover:bg-primary/80 transition-colors flex items-center ${
                activeTab === "users" ? "bg-primary/80" : ""
              }`}
              data-testid="button-nav-users"
            >
              <Users className="w-4 h-4 mr-3" />
              यूजर मैनेजमेंट
            </button>
            <a
              href="/api/logout"
              className="w-full text-left px-6 py-3 hover:bg-primary/80 transition-colors flex items-center"
              data-testid="link-logout"
            >
              <Settings className="w-4 h-4 mr-3" />
              लॉगआउट
            </a>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          <header className="bg-card shadow-sm border-b border-border p-6">
            <h1 className="text-2xl font-bold" data-testid="text-page-title">
              {activeTab === "overview" && "डैशबोर्ड ओवरव्यू"}
              {activeTab === "articles" && "आर्टिकल मैनेजमेंट"}
              {activeTab === "users" && "यूजर मैनेजमेंट"}
            </h1>
          </header>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">कुल आर्टिकल</p>
                          <p className="text-2xl font-bold" data-testid="text-stat-articles">
                            {statsLoading ? "..." : stats?.totalArticles || 0}
                          </p>
                        </div>
                        <Newspaper className="w-8 h-8 text-primary" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">कुल सब्सक्राइबर</p>
                          <p className="text-2xl font-bold" data-testid="text-stat-subscribers">
                            {statsLoading ? "..." : stats?.totalSubscribers || 0}
                          </p>
                        </div>
                        <Users className="w-8 h-8 text-green-600" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">आज के व्यूज</p>
                          <p className="text-2xl font-bold" data-testid="text-stat-views">
                            {statsLoading ? "..." : stats?.todayViews || 0}
                          </p>
                        </div>
                        <Eye className="w-8 h-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-muted-foreground text-sm">मासिक आय</p>
                          <p className="text-2xl font-bold" data-testid="text-stat-revenue">
                            {statsLoading ? "..." : `₹${stats?.monthlyRevenue || 0}`}
                          </p>
                        </div>
                        <IndianRupee className="w-8 h-8 text-accent" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Articles */}
                <Card>
                  <CardHeader>
                    <CardTitle>हाल के आर्टिकल्स</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {articlesLoading ? (
                      <div className="space-y-3">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="animate-pulse">
                            <div className="bg-muted h-4 w-3/4 rounded mb-2"></div>
                            <div className="bg-muted h-3 w-1/2 rounded"></div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {articles.slice(0, 5).map((article) => (
                          <div key={article.id} className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium" data-testid={`text-recent-article-${article.id}`}>
                                {article.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {article.category} • {new Date(article.createdAt).toLocaleDateString('hi-IN')}
                              </p>
                            </div>
                            {getStatusBadge(article.status)}
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Articles Tab */}
            {activeTab === "articles" && (
              <div className="space-y-6">
                {/* Article Form */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{editingArticle ? "आर्टिकल एडिट करें" : "नया आर्टिकल"}</span>
                      {editingArticle && (
                        <Button variant="outline" onClick={resetForm} data-testid="button-cancel-edit">
                          रद्द करें
                        </Button>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="title">शीर्षक *</Label>
                        <Input
                          id="title"
                          value={articleForm.title}
                          onChange={(e) => setArticleForm({ ...articleForm, title: e.target.value })}
                          placeholder="आर्टिकल का शीर्षक"
                          data-testid="input-article-title"
                        />
                      </div>
                      <div>
                        <Label htmlFor="category">श्रेणी *</Label>
                        <Select
                          value={articleForm.category}
                          onValueChange={(value) => setArticleForm({ ...articleForm, category: value })}
                        >
                          <SelectTrigger data-testid="select-article-category">
                            <SelectValue placeholder="श्रेणी चुनें" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="excerpt">सारांश</Label>
                      <Textarea
                        id="excerpt"
                        value={articleForm.excerpt}
                        onChange={(e) => setArticleForm({ ...articleForm, excerpt: e.target.value })}
                        placeholder="आर्टिकल का संक्षिप्त सारांश"
                        rows={2}
                        data-testid="textarea-article-excerpt"
                      />
                    </div>

                    <div>
                      <Label htmlFor="content">सामग्री *</Label>
                      <Textarea
                        id="content"
                        value={articleForm.content}
                        onChange={(e) => setArticleForm({ ...articleForm, content: e.target.value })}
                        placeholder="आर्टिकल की पूरी सामग्री"
                        rows={8}
                        data-testid="textarea-article-content"
                      />
                    </div>

                    <div>
                      <Label htmlFor="imageUrl">इमेज URL</Label>
                      <Input
                        id="imageUrl"
                        value={articleForm.imageUrl}
                        onChange={(e) => setArticleForm({ ...articleForm, imageUrl: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                        data-testid="input-article-image"
                      />
                    </div>

                    <div className="flex items-center space-x-6">
                      <div>
                        <Label htmlFor="status">स्थिति</Label>
                        <Select
                          value={articleForm.status}
                          onValueChange={(value) => setArticleForm({ ...articleForm, status: value as "draft" | "published" | "archived" })}
                        >
                          <SelectTrigger className="w-40" data-testid="select-article-status">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">ड्राफ्ट</SelectItem>
                            <SelectItem value="published">प्रकाशित</SelectItem>
                            <SelectItem value="archived">संग्रहीत</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id="isPremium"
                          checked={articleForm.isPremium}
                          onCheckedChange={(checked) => setArticleForm({ ...articleForm, isPremium: checked })}
                          data-testid="switch-article-premium"
                        />
                        <Label htmlFor="isPremium">प्रीमियम कंटेंट</Label>
                      </div>
                    </div>

                    <Button
                      onClick={handleSubmitArticle}
                      disabled={createArticleMutation.isPending || updateArticleMutation.isPending}
                      data-testid="button-save-article"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {editingArticle ? "अपडेट करें" : "सेव करें"}
                    </Button>
                  </CardContent>
                </Card>

                {/* Articles List */}
                <Card>
                  <CardHeader>
                    <CardTitle>सभी आर्टिकल्स</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {articlesLoading ? (
                      <div className="space-y-4">
                        {[...Array(5)].map((_, i) => (
                          <div key={i} className="animate-pulse">
                            <div className="bg-muted h-12 w-full rounded"></div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>शीर्षक</TableHead>
                            <TableHead>श्रेणी</TableHead>
                            <TableHead>स्थिति</TableHead>
                            <TableHead>दिनांक</TableHead>
                            <TableHead>कार्य</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {articles.map((article) => (
                            <TableRow key={article.id}>
                              <TableCell className="font-medium" data-testid={`cell-article-title-${article.id}`}>
                                {article.title}
                                {article.isPremium && (
                                  <Badge variant="secondary" size="sm" className="ml-2">
                                    प्रीमियम
                                  </Badge>
                                )}
                              </TableCell>
                              <TableCell data-testid={`cell-article-category-${article.id}`}>
                                {article.category}
                              </TableCell>
                              <TableCell>
                                {getStatusBadge(article.status)}
                              </TableCell>
                              <TableCell data-testid={`cell-article-date-${article.id}`}>
                                {new Date(article.createdAt).toLocaleDateString('hi-IN')}
                              </TableCell>
                              <TableCell>
                                <div className="flex space-x-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleEditArticle(article)}
                                    data-testid={`button-edit-article-${article.id}`}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleDeleteArticle(article.id)}
                                    disabled={deleteArticleMutation.isPending}
                                    data-testid={`button-delete-article-${article.id}`}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === "users" && (
              <Card>
                <CardHeader>
                  <CardTitle>यूजर मैनेजमेंट</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground" data-testid="text-users-placeholder">
                    यूजर मैनेजमेंट की सुविधा जल्द ही उपलब्ध होगी।
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
