import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { trpc } from "@/lib/trpc";
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, ExternalLink } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

const categoryLabels: Record<string, { zh: string; color: string }> = {
  official: { zh: "官方动态", color: "bg-red-100 text-red-700" },
  academic: { zh: "学术资讯", color: "bg-blue-100 text-blue-700" },
  campus: { zh: "校园生活", color: "bg-green-100 text-green-700" },
  achievement: { zh: "成就荣誉", color: "bg-purple-100 text-purple-700" },
};

export default function NewsList() {
  const [, setLocation] = useLocation();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  const { data: news, isLoading, refetch } = trpc.news.adminList.useQuery({});
  const deleteMutation = trpc.news.delete.useMutation({
    onSuccess: () => {
      toast.success("新闻已删除");
      refetch();
      setDeleteId(null);
    },
    onError: (error) => {
      toast.error("删除失败: " + error.message);
    },
  });
  const togglePublishMutation = trpc.news.togglePublish.useMutation({
    onSuccess: (data) => {
      toast.success(data?.isPublished ? "已发布" : "已取消发布");
      refetch();
    },
    onError: (error) => {
      toast.error("操作失败: " + error.message);
    },
  });

  const handleDelete = (id: number) => {
    deleteMutation.mutate({ id });
  };

  const handleTogglePublish = (id: number) => {
    togglePublishMutation.mutate({ id });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">新闻管理</h1>
          <p className="text-slate-500 mt-1">管理网站新闻资讯内容</p>
        </div>
        <Button 
          onClick={() => setLocation('/admin/news/new')}
          className="bg-red-600 hover:bg-red-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          创建新闻
        </Button>
      </div>

      {/* News Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle>新闻列表</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
            </div>
          ) : news && news.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">封面</TableHead>
                  <TableHead>标题</TableHead>
                  <TableHead className="w-[100px]">分类</TableHead>
                  <TableHead className="w-[100px]">状态</TableHead>
                  <TableHead className="w-[120px]">发布日期</TableHead>
                  <TableHead className="w-[150px] text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {news.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-16 h-10 object-cover rounded"
                        />
                      ) : (
                        <div className="w-16 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-400 text-xs">
                          无图
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium text-slate-900 line-clamp-1">{item.title}</div>
                        {item.titleEn && (
                          <div className="text-xs text-slate-400 line-clamp-1">{item.titleEn}</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={categoryLabels[item.category]?.color}>
                        {categoryLabels[item.category]?.zh || item.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {item.isPublished ? (
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                          已发布
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                          草稿
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm">
                      {item.publishDate ? new Date(item.publishDate).toLocaleDateString('zh-CN') : '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {item.url && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => window.open(item.url!, '_blank')}
                          >
                            <ExternalLink className="h-4 w-4 text-slate-400" />
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleTogglePublish(item.id)}
                          disabled={togglePublishMutation.isPending}
                        >
                          {item.isPublished ? (
                            <EyeOff className="h-4 w-4 text-slate-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-green-600" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setLocation(`/admin/news/${item.id}`)}
                        >
                          <Pencil className="h-4 w-4 text-slate-400" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => setDeleteId(item.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-400" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 text-slate-500">
              暂无新闻，点击上方按钮创建第一篇新闻
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认删除</AlertDialogTitle>
            <AlertDialogDescription>
              此操作将永久删除该新闻，无法恢复。确定要继续吗？
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-red-600 hover:bg-red-700"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "删除"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
