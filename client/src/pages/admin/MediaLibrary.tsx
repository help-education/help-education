import React, { useState, useRef } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  Copy, 
  Edit, 
  FolderOpen,
  Search,
  Loader2,
  X,
  Check
} from 'lucide-react';

interface MediaItem {
  id: number;
  filename: string;
  originalName: string | null;
  mimeType: string | null;
  size: number | null;
  url: string;
  fileKey: string;
  folder: string | null;
  alt: string | null;
  description: string | null;
  width: number | null;
  height: number | null;
  createdAt: Date;
}

export default function MediaLibrary() {
  const [activeFolder, setActiveFolder] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({ alt: '', description: '', folder: '' });
  const [uploadForm, setUploadForm] = useState({ folder: 'general', alt: '', description: '' });
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const utils = trpc.useUtils();
  
  const { data: mediaList, isLoading } = trpc.media.list.useQuery({
    folder: activeFolder === 'all' ? undefined : activeFolder,
    limit: 100,
  });

  const uploadMutation = trpc.media.upload.useMutation({
    onSuccess: () => {
      toast.success('图片上传成功');
      utils.media.list.invalidate();
      setUploadDialogOpen(false);
      setUploadFiles([]);
    },
    onError: (error) => {
      toast.error('上传失败: ' + error.message);
    },
  });

  const updateMutation = trpc.media.update.useMutation({
    onSuccess: () => {
      toast.success('更新成功');
      utils.media.list.invalidate();
      setEditDialogOpen(false);
    },
    onError: (error) => {
      toast.error('更新失败: ' + error.message);
    },
  });

  const deleteMutation = trpc.media.delete.useMutation({
    onSuccess: () => {
      toast.success('删除成功');
      utils.media.list.invalidate();
      setSelectedMedia(null);
    },
    onError: (error) => {
      toast.error('删除失败: ' + error.message);
    },
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadFiles(files);
    if (files.length > 0) {
      setUploadDialogOpen(true);
    }
  };

  const handleUpload = async () => {
    for (const file of uploadFiles) {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        await uploadMutation.mutateAsync({
          filename: file.name,
          contentType: file.type,
          base64Data: base64,
          folder: uploadForm.folder,
          alt: uploadForm.alt,
          description: uploadForm.description,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (media: MediaItem) => {
    setSelectedMedia(media);
    setEditForm({
      alt: media.alt || '',
      description: media.description || '',
      folder: media.folder || 'general',
    });
    setEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedMedia) return;
    updateMutation.mutate({
      id: selectedMedia.id,
      data: editForm,
    });
  };

  const handleDelete = (media: MediaItem) => {
    if (confirm('确定要删除这个图片吗？')) {
      deleteMutation.mutate({ id: media.id });
    }
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('URL已复制到剪贴板');
  };

  const formatFileSize = (bytes: number | null) => {
    if (!bytes) return '-';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const folders = [
    { id: 'all', label: '全部', labelEn: 'All' },
    { id: 'general', label: '通用', labelEn: 'General' },
    { id: 'news', label: '新闻', labelEn: 'News' },
    { id: 'programs', label: '课程', labelEn: 'Programs' },
    { id: 'campus', label: '校园', labelEn: 'Campus' },
  ];

  const filteredMedia = mediaList?.filter(item => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      item.filename.toLowerCase().includes(query) ||
      item.originalName?.toLowerCase().includes(query) ||
      item.alt?.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">媒体库</h1>
          <p className="text-slate-500">管理网站图片和媒体资源</p>
        </div>
        <div className="flex gap-3">
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
          />
          <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4 mr-2" />
            上传图片
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-4 items-center">
        <Tabs value={activeFolder} onValueChange={setActiveFolder} className="flex-1">
          <TabsList>
            {folders.map(folder => (
              <TabsTrigger key={folder.id} value={folder.id}>
                <FolderOpen className="w-4 h-4 mr-1" />
                {folder.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            placeholder="搜索图片..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Media Grid */}
      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : filteredMedia?.length === 0 ? (
        <Card>
          <CardContent className="py-20 text-center">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">暂无图片</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              上传第一张图片
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia?.map((media) => (
            <Card 
              key={media.id} 
              className={`group cursor-pointer hover:shadow-lg transition-all overflow-hidden ${
                selectedMedia?.id === media.id ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setSelectedMedia(media)}
            >
              <div className="aspect-square relative bg-slate-100">
                <img
                  src={media.url}
                  alt={media.alt || media.filename}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => { e.stopPropagation(); handleCopyUrl(media.url); }}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={(e) => { e.stopPropagation(); handleEdit(media); }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={(e) => { e.stopPropagation(); handleDelete(media); }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-2">
                <p className="text-xs text-slate-600 truncate">{media.originalName || media.filename}</p>
                <p className="text-xs text-slate-400">{formatFileSize(media.size)}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Selected Media Preview */}
      {selectedMedia && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg">图片详情</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-6">
              <div className="w-48 h-48 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.alt || selectedMedia.filename}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <Label className="text-slate-500">文件名</Label>
                  <p className="font-medium">{selectedMedia.originalName || selectedMedia.filename}</p>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-slate-500">大小</Label>
                    <p>{formatFileSize(selectedMedia.size)}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">类型</Label>
                    <p>{selectedMedia.mimeType || '-'}</p>
                  </div>
                  <div>
                    <Label className="text-slate-500">文件夹</Label>
                    <p>{selectedMedia.folder || 'general'}</p>
                  </div>
                </div>
                <div>
                  <Label className="text-slate-500">URL</Label>
                  <div className="flex gap-2 mt-1">
                    <Input value={selectedMedia.url} readOnly className="text-xs" />
                    <Button variant="outline" size="sm" onClick={() => handleCopyUrl(selectedMedia.url)}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                {selectedMedia.alt && (
                  <div>
                    <Label className="text-slate-500">Alt 文本</Label>
                    <p>{selectedMedia.alt}</p>
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" onClick={() => handleEdit(selectedMedia)}>
                    <Edit className="w-4 h-4 mr-2" />
                    编辑
                  </Button>
                  <Button variant="destructive" onClick={() => handleDelete(selectedMedia)}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    删除
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>上传图片</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>选择的文件</Label>
              <div className="mt-2 space-y-2">
                {uploadFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded">
                    <ImageIcon className="w-4 h-4 text-slate-400" />
                    <span className="text-sm flex-1 truncate">{file.name}</span>
                    <span className="text-xs text-slate-400">{formatFileSize(file.size)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Label>文件夹</Label>
              <select
                value={uploadForm.folder}
                onChange={(e) => setUploadForm({ ...uploadForm, folder: e.target.value })}
                className="w-full mt-1 p-2 border rounded-md"
              >
                <option value="general">通用</option>
                <option value="news">新闻</option>
                <option value="programs">课程</option>
                <option value="campus">校园</option>
              </select>
            </div>
            <div>
              <Label>Alt 文本 (可选)</Label>
              <Input
                value={uploadForm.alt}
                onChange={(e) => setUploadForm({ ...uploadForm, alt: e.target.value })}
                placeholder="图片描述文字"
              />
            </div>
            <div>
              <Label>描述 (可选)</Label>
              <Textarea
                value={uploadForm.description}
                onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                placeholder="详细描述"
                rows={2}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleUpload} disabled={uploadMutation.isPending}>
              {uploadMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  上传中...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  上传
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑图片信息</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>文件夹</Label>
              <select
                value={editForm.folder}
                onChange={(e) => setEditForm({ ...editForm, folder: e.target.value })}
                className="w-full mt-1 p-2 border rounded-md"
              >
                <option value="general">通用</option>
                <option value="news">新闻</option>
                <option value="programs">课程</option>
                <option value="campus">校园</option>
              </select>
            </div>
            <div>
              <Label>Alt 文本</Label>
              <Input
                value={editForm.alt}
                onChange={(e) => setEditForm({ ...editForm, alt: e.target.value })}
                placeholder="图片描述文字"
              />
            </div>
            <div>
              <Label>描述</Label>
              <Textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                placeholder="详细描述"
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              取消
            </Button>
            <Button onClick={handleSaveEdit} disabled={updateMutation.isPending}>
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  保存中...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  保存
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
