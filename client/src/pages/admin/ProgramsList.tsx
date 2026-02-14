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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Plus, Pencil, Trash2, ToggleLeft, ToggleRight, Loader2 } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";
import { toast } from "sonner";

const facultyLabels: Record<string, { zh: string; color: string }> = {
  business: { zh: "商业、经济与会计学院", color: "bg-blue-100 text-blue-700" },
  computing: { zh: "计算与数字技术学院", color: "bg-green-100 text-green-700" },
  psychology: { zh: "行为科学学院 (心理学)", color: "bg-pink-100 text-pink-700" },
  communication: { zh: "传播、媒体与创意产业学院", color: "bg-orange-100 text-orange-700" },
  education: { zh: "教育与语言学院", color: "bg-amber-100 text-amber-700" },
  hospitality: { zh: "酒店与旅游学院", color: "bg-cyan-100 text-cyan-700" },
  criminology: { zh: "犯罪与犯罪学研究所", color: "bg-red-100 text-red-700" },
  elm: { zh: "研究生院 (ELM)", color: "bg-purple-100 text-purple-700" },
  apelq: { zh: "APEL.Q 认证中心", color: "bg-indigo-100 text-indigo-700" },
};

export default function ProgramsList() {
  const [, setLocation] = useLocation();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"undergraduate" | "postgraduate">("undergraduate");
  
  const { data: programs, isLoading, refetch } = trpc.programs.adminList.useQuery({});
  const deleteMutation = trpc.programs.delete.useMutation({
    onSuccess: () => {
      toast.success("课程已删除");
      refetch();
      setDeleteId(null);
    },
    onError: (error) => {
      toast.error("删除失败: " + error.message);
    },
  });
  const toggleEnableMutation = trpc.programs.toggleEnabled.useMutation({
    onSuccess: (data: { isEnabled: boolean | null } | null) => {
      toast.success(data?.isEnabled ? "已启用" : "已禁用");
      refetch();
    },
    onError: (error: { message: string }) => {
      toast.error("操作失败: " + error.message);
    },
  });

  const handleDelete = (id: number) => {
    deleteMutation.mutate({ id });
  };

  const handleToggleEnable = (id: number) => {
    toggleEnableMutation.mutate({ id });
  };

  const undergraduatePrograms = programs?.filter(p => p.programType === 'undergraduate') || [];
  const postgraduatePrograms = programs?.filter(p => p.programType === 'postgraduate') || [];

  const renderProgramsTable = (programsList: typeof programs) => {
    if (!programsList || programsList.length === 0) {
      return (
        <div className="text-center py-12 text-slate-500">
          暂无课程，点击上方按钮添加新课程
        </div>
      );
    }

    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>课程名称</TableHead>
            <TableHead className="w-[120px]">学院</TableHead>
            <TableHead className="w-[200px]">标签</TableHead>
            <TableHead className="w-[100px]">状态</TableHead>
            <TableHead className="w-[120px] text-right">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {programsList.map((item) => {
            const tags = item.tags ? JSON.parse(item.tags) : [];
            return (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="space-y-1">
                    <div className="font-medium text-slate-900">{item.name}</div>
                    {item.nameEn && (
                      <div className="text-xs text-slate-400">{item.nameEn}</div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className={facultyLabels[item.faculty]?.color}>
                    {facultyLabels[item.faculty]?.zh || item.faculty}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {tags.slice(0, 2).map((tag: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  {item.isEnabled ? (
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                      已启用
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-slate-100 text-slate-600">
                      已禁用
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleToggleEnable(item.id)}
                      disabled={toggleEnableMutation.isPending}
                      title={item.isEnabled ? "禁用链接" : "启用链接"}
                    >
                      {item.isEnabled ? (
                        <ToggleRight className="h-4 w-4 text-green-600" />
                      ) : (
                        <ToggleLeft className="h-4 w-4 text-slate-400" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setLocation(`/admin/programs/${item.id}`)}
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
            );
          })}
        </TableBody>
      </Table>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">学位课程管理</h1>
          <p className="text-slate-500 mt-1">管理本科和硕博学位课程，控制链接跳转状态</p>
        </div>
        <Button 
          onClick={() => setLocation('/admin/programs/new')}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          添加课程
        </Button>
      </div>

      {/* Programs Table */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle>课程列表</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
            </div>
          ) : (
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)}>
              <TabsList className="mb-4">
                <TabsTrigger value="undergraduate">
                  本科课程 ({undergraduatePrograms.length})
                </TabsTrigger>
                <TabsTrigger value="postgraduate">
                  硕博课程 ({postgraduatePrograms.length})
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="undergraduate">
                {renderProgramsTable(undergraduatePrograms)}
              </TabsContent>
              
              <TabsContent value="postgraduate">
                {renderProgramsTable(postgraduatePrograms)}
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认删除</AlertDialogTitle>
            <AlertDialogDescription>
              此操作将永久删除该课程，无法恢复。确定要继续吗？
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
