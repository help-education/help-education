import { useState } from 'react';
import { trpc } from '@/lib/trpc';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Upload, Loader2, Check } from 'lucide-react';
import { toast } from 'sonner';
// Storage operations are handled by the backend API

interface MediaLibraryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (url: string) => void;
}

export function MediaLibraryDialog({ open, onOpenChange, onSelect }: MediaLibraryDialogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFolder, setActiveFolder] = useState<string>('all');
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const { data: mediaList, isLoading, refetch } = trpc.media.list.useQuery({
    folder: activeFolder === 'all' ? undefined : activeFolder,
  });

  const uploadMutation = trpc.media.upload.useMutation({
    onSuccess: () => {
      toast.success('图片上传成功');
      refetch();
    },
    onError: (error) => {
      toast.error(`上传失败: ${error.message}`);
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('请选择图片文件');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('图片大小不能超过5MB');
      return;
    }

    setUploading(true);
    try {
      const buffer = await file.arrayBuffer();
      const uint8Array = new Uint8Array(buffer);
      const base64Data = btoa(String.fromCharCode.apply(null, Array.from(uint8Array)));

      await uploadMutation.mutateAsync({
        filename: file.name,
        contentType: file.type,
        base64Data,
        folder: activeFolder === 'all' ? 'general' : activeFolder,
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('上传失败，请重试');
    } finally {
      setUploading(false);
    }
  };

  const handleSelectImage = () => {
    if (selectedImageUrl) {
      onSelect(selectedImageUrl);
      onOpenChange(false);
      setSelectedImageUrl(null);
    }
  };

  const folders = [
    { value: 'all', label: '全部' },
    { value: 'general', label: '通用' },
    { value: 'news', label: '新闻' },
    { value: 'programs', label: '课程' },
    { value: 'campus', label: '校园' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>选择图片</DialogTitle>
          <DialogDescription>
            从媒体库中选择图片，或上传新图片
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden flex flex-col gap-4">
          {/* Search and Upload */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="搜索图片..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline" disabled={uploading} asChild>
              <label className="cursor-pointer">
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    上传中...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    上传图片
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUpload}
                  disabled={uploading}
                />
              </label>
            </Button>
          </div>

          {/* Folder Tabs */}
          <Tabs value={activeFolder} onValueChange={setActiveFolder}>
            <TabsList>
              {folders.map((folder) => (
                <TabsTrigger key={folder.value} value={folder.value}>
                  {folder.label}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value={activeFolder} className="mt-4 overflow-y-auto max-h-[400px]">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                </div>
              ) : mediaList && mediaList.length > 0 ? (
                <div className="grid grid-cols-4 gap-4">
                  {mediaList.map((media) => (
                    <div
                      key={media.id}
                      className={`relative group cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImageUrl === media.url
                          ? 'border-primary ring-2 ring-primary'
                          : 'border-transparent hover:border-primary/50'
                      }`}
                      onClick={() => setSelectedImageUrl(media.url)}
                    >
                      <div className="aspect-square bg-muted">
                        <img
                          src={media.url}
                          alt={media.filename}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {selectedImageUrl === media.url && (
                        <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                            <Check className="w-5 h-5" />
                          </div>
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity truncate">
                        {media.filename}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p>暂无图片</p>
                  <p className="text-sm mt-2">点击上传按钮添加图片</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button onClick={handleSelectImage} disabled={!selectedImageUrl}>
            选择图片
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
