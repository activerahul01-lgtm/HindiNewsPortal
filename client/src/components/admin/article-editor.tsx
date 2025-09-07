import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Save, X, Eye, Edit } from "lucide-react";
import type { Article, InsertArticle } from "@shared/schema";

interface ArticleEditorProps {
  article?: Article;
  onSave: (articleData: Omit<InsertArticle, 'authorId'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ArticleEditor({ 
  article, 
  onSave, 
  onCancel, 
  isLoading = false 
}: ArticleEditorProps) {
  const [formData, setFormData] = useState({
    title: article?.title || "",
    content: article?.content || "",
    excerpt: article?.excerpt || "",
    category: article?.category || "",
    imageUrl: article?.imageUrl || "",
    status: (article?.status as "draft" | "published" | "archived") || "draft",
    isPremium: article?.isPremium || false,
  });

  const [previewMode, setPreviewMode] = useState(false);

  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.content || !formData.category) {
      return;
    }

    onSave(formData);
  };

  const handleChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Editor Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold" data-testid="text-article-editor-title">
          {article ? 'आर्टिकल एडिट करें' : 'नया आर्टिकल'}
        </h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPreviewMode(!previewMode)}
            data-testid="button-toggle-preview"
          >
            {previewMode ? <Edit className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
            {previewMode ? 'एडिट करें' : 'प्रीव्यू'}
          </Button>
          <Button
            variant="outline"
            onClick={onCancel}
            data-testid="button-cancel-edit"
          >
            <X className="w-4 h-4 mr-2" />
            रद्द करें
          </Button>
        </div>
      </div>

      {previewMode ? (
        /* Preview Mode */
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Badge className={getStatusColor(formData.status)}>
                  {formData.status === 'published' ? 'प्रकाशित' : 
                   formData.status === 'draft' ? 'ड्राफ्ट' : 'संग्रहीत'}
                </Badge>
                <span className="text-muted-foreground">{formData.category}</span>
                {formData.isPremium && (
                  <Badge variant="secondary">प्रीमियम</Badge>
                )}
              </div>
              
              <h1 className="text-3xl font-bold" data-testid="text-preview-title">
                {formData.title || 'शीर्षक'}
              </h1>
              
              {formData.imageUrl && (
                <img
                  src={formData.imageUrl}
                  alt="Article preview"
                  className="w-full h-64 object-cover rounded-lg"
                  data-testid="img-preview-image"
                />
              )}
              
              {formData.excerpt && (
                <p className="text-lg text-muted-foreground" data-testid="text-preview-excerpt">
                  {formData.excerpt}
                </p>
              )}
              
              <div className="prose max-w-none" data-testid="text-preview-content">
                {formData.content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        /* Edit Mode */
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>बेसिक जानकारी</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title">शीर्षक *</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="आर्टिकल का शीर्षक"
                    required
                    data-testid="input-article-title"
                  />
                </div>
                <div>
                  <Label htmlFor="category">श्रेणी *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange('category', value)}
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
                <Label htmlFor="imageUrl">इमेज URL</Label>
                <Input
                  id="imageUrl"
                  value={formData.imageUrl}
                  onChange={(e) => handleChange('imageUrl', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  data-testid="input-article-image"
                />
              </div>

              <div>
                <Label htmlFor="excerpt">सारांश</Label>
                <Textarea
                  id="excerpt"
                  value={formData.excerpt}
                  onChange={(e) => handleChange('excerpt', e.target.value)}
                  placeholder="आर्टिकल का संक्षिप्त सारांश (वैकल्पिक)"
                  rows={2}
                  data-testid="textarea-article-excerpt"
                />
              </div>
            </CardContent>
          </Card>

          {/* Content */}
          <Card>
            <CardHeader>
              <CardTitle>सामग्री *</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={formData.content}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="आर्टिकल की पूरी सामग्री यहां लिखें..."
                rows={12}
                required
                data-testid="textarea-article-content"
              />
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle>सेटिंग्स</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-6">
                <div>
                  <Label htmlFor="status">स्थिति</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => handleChange('status', value)}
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
                    checked={formData.isPremium}
                    onCheckedChange={(checked) => handleChange('isPremium', checked)}
                    data-testid="switch-article-premium"
                  />
                  <Label htmlFor="isPremium">प्रीमियम कंटेंट</Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={isLoading}
              data-testid="button-cancel-article"
            >
              रद्द करें
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !formData.title || !formData.content || !formData.category}
              data-testid="button-save-article"
            >
              {isLoading ? (
                <div className="animate-spin w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full" />
              ) : (
                <Save className="w-4 h-4 mr-2" />
              )}
              {article ? 'अपडेट करें' : 'सेव करें'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
