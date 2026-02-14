import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RichTextEditor } from "@/components/RichTextEditor";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { ArrowLeft, Save, Loader2, Upload, Image as ImageIcon, FolderOpen } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { useState, useEffect, useRef } from "react";
import { MediaLibraryDialog } from "@/components/MediaLibraryDialog";
import { toast } from "sonner";

const categories = [
  { value: "official", label: "官方动态" },
  { value: "academic", label: "学术资讯" },
  { value: "campus", label: "校园生活" },
  { value: "achievement", label: "成就荣誉" },
];

export default function NewsEdit() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const isNew = !params.id || params.id === 'new';
  const newsId = isNew ? null : parseInt(params.id || '0');

  const [formData, setFormData] = useState({
    title: "",
    titleEn: "",
    summary: "",
    summaryEn: "",
    contentZh: "",
    contentEn: "",
    category: "official" as "official" | "academic" | "campus" | "achievement",
    image: "",
    url: "",
    isFeatured: false,
    isPublished: false,
    publishDate: new Date().toISOString().split('T')[0],
    // SEO fields
    metaTitle: "",
    metaTitleEn: "",
    metaDescription: "",
    metaDescriptionEn: "",
    metaKeywords: "",
    metaKeywordsEn: "",
  });

  const [uploading, setUploading] = useState(false);
  const [showMediaLibrary, setShowMediaLibrary] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch existing news if editing
  const { data: existingNews, isLoading: loadingNews } = trpc.news.get.useQuery(
    { id: newsId! },
    { enabled: !!newsId }
  );

  // Mutations
  const createMutation = trpc.news.create.useMutation({
    onSuccess: () => {
      toast.success("新闻创建成功");
      setLocation('/admin/news');
    },
    onError: (error) => {
      toast.error("创建失败: " + error.message);
    },
  });

  const updateMutation = trpc.news.update.useMutation({
    onSuccess: () => {
      toast.success("新闻更新成功");
      setLocation('/admin/news');
    },
    onError: (error) => {
      toast.error("更新失败: " + error.message);
    },
  });

  const uploadMutation = trpc.upload.image.useMutation({
    onSuccess: (data) => {
      setFormData(prev => ({ ...prev, image: data.url }));
      toast.success("图片上传成功");
      setUploading(false);
    },
    onError: (error) => {
      toast.error("上传失败: " + error.message);
      setUploading(false);
    },
  });

  // Load existing data
  useEffect(() => {
    if (existingNews) {
      setFormData({
        title: existingNews.title || "",
        titleEn: existingNews.titleEn || "",
        summary: existingNews.summary || "",
        summaryEn: existingNews.summaryEn || "",
        contentZh: existingNews.contentZh || "",
        contentEn: existingNews.contentEn || "",
        category: existingNews.category as any,
        image: existingNews.image || "",
        url: existingNews.url || "",
        isFeatured: existingNews.isFeatured || false,
        isPublished: existingNews.isPublished || false,
        publishDate: existingNews.publishDate 
          ? new Date(existingNews.publishDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
        // SEO fields
        metaTitle: (existingNews as any).metaTitle || "",
        metaTitleEn: (existingNews as any).metaTitleEn || "",
        metaDescription: (existingNews as any).metaDescription || "",
        metaDescriptionEn: (existingNews as any).metaDescriptionEn || "",
        metaKeywords: (existingNews as any).metaKeywords || "",
        metaKeywordsEn: (existingNews as any).metaKeywordsEn || "",
      });
    }
  }, [existingNews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title) {
      toast.error("请填写中文标题");
      return;
    }

    const submitData = {
      ...formData,
      publishDate: formData.publishDate,
    };

    if (isNew) {
      createMutation.mutate(submitData);
    } else {
      updateMutation.mutate({ id: newsId!, data: submitData });
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("请选择图片文件");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("图片大小不能超过5MB");
      return;
    }

    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(',')[1];
      uploadMutation.mutate({
        filename: file.name,
        contentType: file.type,
        base64Data: base64,
      });
    };
    reader.readAsDataURL(file);
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (!isNew && loadingNews) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setLocation('/admin/news')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {isNew ? "创建新闻" : "编辑新闻"}
          </h1>
          <p className="text-slate-500 mt-1">
            {isNew ? "填写新闻内容，支持中英文双语" : "修改新闻内容"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>新闻内容</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="zh" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="zh">中文</TabsTrigger>
                    <TabsTrigger value="en">English</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="zh" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">标题 *</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="输入新闻标题"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="summary">摘要</Label>
                      <Textarea
                        id="summary"
                        value={formData.summary}
                        onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
                        placeholder="输入新闻摘要（显示在列表页）"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>正文内容 (支持富文本格式)</Label>
                      <RichTextEditor
                        value={formData.contentZh}
                        onChange={(val: string) => setFormData(prev => ({ ...prev, contentZh: val }))}
                        placeholder="输入新闻正文内容"
                        height="400px"
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="en" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="titleEn">Title (English)</Label>
                      <Input
                        id="titleEn"
                        value={formData.titleEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, titleEn: e.target.value }))}
                        placeholder="Enter news title in English"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="summaryEn">Summary (English)</Label>
                      <Textarea
                        id="summaryEn"
                        value={formData.summaryEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, summaryEn: e.target.value }))}
                        placeholder="Enter news summary in English"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Content (Markdown supported)</Label>
                      <RichTextEditor
                        value={formData.contentEn}
                        onChange={(val: string) => setFormData(prev => ({ ...prev, contentEn: val }))}
                        placeholder="Enter news content in English"
                        height="400px"
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish Settings */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>发布设置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="isPublished">发布状态</Label>
                  <Switch
                    id="isPublished"
                    checked={formData.isPublished}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isPublished: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="isFeatured">置顶推荐</Label>
                  <Switch
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFeatured: checked }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="publishDate">发布日期</Label>
                  <Input
                    id="publishDate"
                    type="date"
                    value={formData.publishDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, publishDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">分类</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, category: value as any }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择分类" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Cover Image */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>封面图片</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {formData.image ? (
                  <div className="relative">
                    <img
                      src={formData.image}
                      alt="Cover"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="absolute bottom-2 right-2"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      更换图片
                    </Button>
                  </div>
                ) : (
                  <div
                    className="w-full h-40 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-slate-300 transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {uploading ? (
                      <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
                    ) : (
                      <>
                        <ImageIcon className="h-8 w-8 text-slate-400 mb-2" />
                        <span className="text-sm text-slate-500">点击上传图片</span>
                      </>
                    )}
                  </div>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">或输入图片URL</Label>
                  <div className="flex gap-2">
                    <Input
                      id="imageUrl"
                      value={formData.image}
                      onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                      placeholder="https://..."
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() => setShowMediaLibrary(true)}
                      title="从媒体库选择"
                    >
                      <FolderOpen className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* External Link */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>外部链接</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="url">原文链接</Label>
                  <Input
                    id="url"
                    value={formData.url}
                    onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                    placeholder="微信公众号文章链接等"
                  />
                  <p className="text-xs text-slate-500">
                    如有外部原文链接，可在此填写
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* SEO Settings */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>SEO设置</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="zh" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="zh">中文</TabsTrigger>
                    <TabsTrigger value="en">English</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="zh" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="metaTitle">SEO标题</Label>
                      <Input
                        id="metaTitle"
                        value={formData.metaTitle}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaTitle: e.target.value }))}
                        placeholder="默认使用文章标题"
                      />
                      <p className="text-xs text-slate-500">用于搜索引擎结果页面标题</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metaDescription">SEO描述</Label>
                      <Textarea
                        id="metaDescription"
                        value={formData.metaDescription}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaDescription: e.target.value }))}
                        placeholder="默认使用文章摘要"
                        rows={3}
                      />
                      <p className="text-xs text-slate-500">用于搜索引擎结果页面描述</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metaKeywords">关键词</Label>
                      <Input
                        id="metaKeywords"
                        value={formData.metaKeywords}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaKeywords: e.target.value }))}
                        placeholder="用逗号分隔，如：精英大学,马来西亚,留学"
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="en" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="metaTitleEn">SEO Title</Label>
                      <Input
                        id="metaTitleEn"
                        value={formData.metaTitleEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaTitleEn: e.target.value }))}
                        placeholder="Defaults to article title"
                      />
                      <p className="text-xs text-slate-500">Used for search engine result page title</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metaDescriptionEn">SEO Description</Label>
                      <Textarea
                        id="metaDescriptionEn"
                        value={formData.metaDescriptionEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaDescriptionEn: e.target.value }))}
                        placeholder="Defaults to article summary"
                        rows={3}
                      />
                      <p className="text-xs text-slate-500">Used for search engine result page description</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metaKeywordsEn">Keywords</Label>
                      <Input
                        id="metaKeywordsEn"
                        value={formData.metaKeywordsEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, metaKeywordsEn: e.target.value }))}
                        placeholder="Comma-separated, e.g.: HELP University, Malaysia, Study Abroad"
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700"
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {isNew ? "创建新闻" : "保存修改"}
            </Button>
          </div>
        </div>
      </form>
      
      <MediaLibraryDialog
        open={showMediaLibrary}
        onOpenChange={setShowMediaLibrary}
        onSelect={(url) => setFormData(prev => ({ ...prev, image: url }))}
      />
    </div>
  );
}
