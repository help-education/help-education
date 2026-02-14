import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { ArrowLeft, Save, Loader2, Plus, X, Upload, Image as ImageIcon, Library } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { MediaLibraryDialog } from "@/components/MediaLibraryDialog";
import { RichTextEditor } from "@/components/RichTextEditor";

const programTypes = [
  { value: "undergraduate", label: "本科" },
  { value: "postgraduate", label: "硕博" },
];

const subTypes = [
  { value: "degree", label: "学位课程 (Degree)" },
  { value: "diploma", label: "文凭课程 (Diploma)" },
  { value: "master", label: "硕士 (Master)" },
  { value: "phd", label: "博士 (PhD)" },
  { value: "research", label: "研究型 (Research)" },
];

const faculties = [
  { value: "business", label: "商业、经济与会计学院" },
  { value: "computing", label: "计算与数字技术学院" },
  { value: "psychology", label: "行为科学学院 (心理学)" },
  { value: "communication", label: "传播、媒体与创意产业学院" },
  { value: "education", label: "教育与语言学院" },
  { value: "hospitality", label: "酒店与旅游学院" },
  { value: "criminology", label: "犯罪与犯罪学研究所" },
  { value: "elm", label: "研究生院 (ELM)" },
  { value: "apelq", label: "APEL.Q 认证中心" },
];

export default function ProgramEdit() {
  const [, setLocation] = useLocation();
  const params = useParams<{ id: string }>();
  const isNew = !params.id || params.id === 'new';
  const programId = isNew ? null : parseInt(params.id || '0');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    programType: "undergraduate" as "undergraduate" | "postgraduate",
    subType: "degree",
    faculty: "business",
    name: "",
    nameEn: "",
    description: "",
    descriptionEn: "",
    tags: [] as string[],
    tagsEn: [] as string[],
    // Detailed content
    contentZh: "",
    contentEn: "",
    // Program details
    duration: "",
    durationEn: "",
    credits: undefined as number | undefined,
    intakeMonths: "",
    tuitionFee: "",
    tuitionFeeEn: "",
    requirements: "",
    requirementsEn: "",
    careerProspects: "",
    careerProspectsEn: "",
    coverImage: "",
    // Control
    isEnabled: false,
    hasContent: false,
    sortOrder: 0,
  });

  const [newTag, setNewTag] = useState("");
  const [newTagEn, setNewTagEn] = useState("");
  const [uploading, setUploading] = useState(false);
  const [mediaLibraryOpen, setMediaLibraryOpen] = useState(false);

  // Fetch existing program if editing
  const { data: existingProgram, isLoading: loadingProgram } = trpc.programs.get.useQuery(
    { id: programId! },
    { enabled: !!programId }
  );

  // Upload mutation
  const uploadMutation = trpc.upload.image.useMutation();

  // Mutations
  const createMutation = trpc.programs.create.useMutation({
    onSuccess: () => {
      toast.success("课程创建成功");
      setLocation('/admin/programs');
    },
    onError: (error) => {
      toast.error("创建失败: " + error.message);
    },
  });

  const updateMutation = trpc.programs.update.useMutation({
    onSuccess: () => {
      toast.success("课程更新成功");
      setLocation('/admin/programs');
    },
    onError: (error) => {
      toast.error("更新失败: " + error.message);
    },
  });

  // Load existing data
  useEffect(() => {
    if (existingProgram) {
      setFormData({
        programType: existingProgram.programType as "undergraduate" | "postgraduate",
        subType: existingProgram.subType || "degree",
        faculty: existingProgram.faculty,
        name: existingProgram.name || "",
        nameEn: existingProgram.nameEn || "",
        description: existingProgram.description || "",
        descriptionEn: existingProgram.descriptionEn || "",
        tags: existingProgram.tags ? JSON.parse(existingProgram.tags) : [],
        tagsEn: existingProgram.tagsEn ? JSON.parse(existingProgram.tagsEn) : [],
        contentZh: existingProgram.contentZh || "",
        contentEn: existingProgram.contentEn || "",
        duration: existingProgram.duration || "",
        durationEn: existingProgram.durationEn || "",
        credits: existingProgram.credits || undefined,
        intakeMonths: existingProgram.intakeMonths || "",
        tuitionFee: existingProgram.tuitionFee || "",
        tuitionFeeEn: existingProgram.tuitionFeeEn || "",
        requirements: existingProgram.requirements || "",
        requirementsEn: existingProgram.requirementsEn || "",
        careerProspects: existingProgram.careerProspects || "",
        careerProspectsEn: existingProgram.careerProspectsEn || "",
        coverImage: existingProgram.coverImage || "",
        isEnabled: existingProgram.isEnabled || false,
        hasContent: existingProgram.hasContent || false,
        sortOrder: existingProgram.sortOrder || 0,
      });
    }
  }, [existingProgram]);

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
    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await uploadMutation.mutateAsync({
          filename: file.name,
          contentType: file.type,
          base64Data: base64,
        });
        setFormData(prev => ({ ...prev, coverImage: result.url }));
        toast.success("图片上传成功");
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error("图片上传失败");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name) {
      toast.error("请填写课程名称");
      return;
    }

    // Check if has content
    const hasDetailedContent = formData.contentZh || formData.contentEn || 
                               formData.requirements || formData.requirementsEn ||
                               formData.careerProspects || formData.careerProspectsEn;

    const submitData = {
      ...formData,
      tags: JSON.stringify(formData.tags),
      tagsEn: JSON.stringify(formData.tagsEn),
      hasContent: hasDetailedContent ? true : formData.hasContent,
      credits: formData.credits || undefined,
    };

    if (isNew) {
      createMutation.mutate(submitData);
    } else {
      updateMutation.mutate({ id: programId!, data: submitData });
    }
  };

  const addTag = (isEn: boolean) => {
    const tag = isEn ? newTagEn.trim() : newTag.trim();
    if (!tag) return;
    
    if (isEn) {
      if (!formData.tagsEn.includes(tag)) {
        setFormData(prev => ({ ...prev, tagsEn: [...prev.tagsEn, tag] }));
      }
      setNewTagEn("");
    } else {
      if (!formData.tags.includes(tag)) {
        setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
      }
      setNewTag("");
    }
  };

  const removeTag = (tag: string, isEn: boolean) => {
    if (isEn) {
      setFormData(prev => ({ ...prev, tagsEn: prev.tagsEn.filter(t => t !== tag) }));
    } else {
      setFormData(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  if (!isNew && loadingProgram) {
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
          onClick={() => setLocation('/admin/programs')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {isNew ? "添加课程" : "编辑课程"}
          </h1>
          <p className="text-slate-500 mt-1">
            {isNew ? "添加新的学位课程" : "修改课程信息和详细内容"}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>基本信息</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="zh" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="zh">中文</TabsTrigger>
                    <TabsTrigger value="en">English</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="zh" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">课程名称 *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="例如：商业学士 (会计)"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">课程简介</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="输入课程简短描述"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>标签</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {formData.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-md text-sm"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag, false)}
                              className="hover:text-red-500"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          placeholder="添加标签"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addTag(false);
                            }
                          }}
                        />
                        <Button type="button" variant="outline" onClick={() => addTag(false)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="en" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="nameEn">Program Name (English)</Label>
                      <Input
                        id="nameEn"
                        value={formData.nameEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, nameEn: e.target.value }))}
                        placeholder="e.g., Bachelor of Business (Accounting)"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="descriptionEn">Description (English)</Label>
                      <Textarea
                        id="descriptionEn"
                        value={formData.descriptionEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, descriptionEn: e.target.value }))}
                        placeholder="Enter program description in English"
                        rows={3}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tags (English)</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {formData.tagsEn.map((tag, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-md text-sm"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag, true)}
                              className="hover:text-red-500"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Input
                          value={newTagEn}
                          onChange={(e) => setNewTagEn(e.target.value)}
                          placeholder="Add tag"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addTag(true);
                            }
                          }}
                        />
                        <Button type="button" variant="outline" onClick={() => addTag(true)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Program Details Card */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>课程详情</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="zh" className="w-full">
                  <TabsList className="mb-4">
                    <TabsTrigger value="zh">中文</TabsTrigger>
                    <TabsTrigger value="en">English</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="zh" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="duration">学制</Label>
                        <Input
                          id="duration"
                          value={formData.duration}
                          onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                          placeholder="例如：3年"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="credits">学分</Label>
                        <Input
                          id="credits"
                          type="number"
                          value={formData.credits || ''}
                          onChange={(e) => setFormData(prev => ({ ...prev, credits: e.target.value ? parseInt(e.target.value) : undefined }))}
                          placeholder="例如：120"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="intakeMonths">入学时间</Label>
                        <Input
                          id="intakeMonths"
                          value={formData.intakeMonths}
                          onChange={(e) => setFormData(prev => ({ ...prev, intakeMonths: e.target.value }))}
                          placeholder="例如：1月, 5月, 9月"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tuitionFee">学费</Label>
                        <Input
                          id="tuitionFee"
                          value={formData.tuitionFee}
                          onChange={(e) => setFormData(prev => ({ ...prev, tuitionFee: e.target.value }))}
                          placeholder="例如：RM 45,000/年"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contentZh">详细内容 (支持富文本格式)</Label>
                      <RichTextEditor
                        value={formData.contentZh}
                        onChange={(val: string) => setFormData(prev => ({ ...prev, contentZh: val }))}
                        placeholder="输入课程详细介绍"
                        height="300px"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requirements">入学要求</Label>
                      <Textarea
                        id="requirements"
                        value={formData.requirements}
                        onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                        placeholder="输入入学要求，支持HTML格式"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="careerProspects">就业前景</Label>
                      <Textarea
                        id="careerProspects"
                        value={formData.careerProspects}
                        onChange={(e) => setFormData(prev => ({ ...prev, careerProspects: e.target.value }))}
                        placeholder="输入就业前景，支持HTML格式"
                        rows={4}
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="en" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="durationEn">Duration</Label>
                        <Input
                          id="durationEn"
                          value={formData.durationEn}
                          onChange={(e) => setFormData(prev => ({ ...prev, durationEn: e.target.value }))}
                          placeholder="e.g., 3 years"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="tuitionFeeEn">Tuition Fee</Label>
                        <Input
                          id="tuitionFeeEn"
                          value={formData.tuitionFeeEn}
                          onChange={(e) => setFormData(prev => ({ ...prev, tuitionFeeEn: e.target.value }))}
                          placeholder="e.g., RM 45,000/year"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contentEn">Detailed Content (Rich Text Format)</Label>
                      <RichTextEditor
                        value={formData.contentEn}
                        onChange={(val: string) => setFormData(prev => ({ ...prev, contentEn: val }))}
                        placeholder="Enter detailed program description"
                        height="300px"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="requirementsEn">Entry Requirements</Label>
                      <Textarea
                        id="requirementsEn"
                        value={formData.requirementsEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, requirementsEn: e.target.value }))}
                        placeholder="Enter entry requirements, HTML supported"
                        rows={4}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="careerProspectsEn">Career Prospects</Label>
                      <Textarea
                        id="careerProspectsEn"
                        value={formData.careerProspectsEn}
                        onChange={(e) => setFormData(prev => ({ ...prev, careerProspectsEn: e.target.value }))}
                        placeholder="Enter career prospects, HTML supported"
                        rows={4}
                      />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Settings Card */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>设置</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>课程类型</Label>
                  <Select
                    value={formData.programType}
                    onValueChange={(value: "undergraduate" | "postgraduate") => 
                      setFormData(prev => ({ ...prev, programType: value }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {programTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>课程子类型</Label>
                  <Select
                    value={formData.subType}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, subType: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subTypes.map(st => (
                        <SelectItem key={st.value} value={st.value}>
                          {st.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>所属学院</Label>
                  <Select
                    value={formData.faculty}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, faculty: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {faculties.map(faculty => (
                        <SelectItem key={faculty.value} value={faculty.value}>
                          {faculty.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sortOrder">排序顺序</Label>
                  <Input
                    id="sortOrder"
                    type="number"
                    value={formData.sortOrder}
                    onChange={(e) => setFormData(prev => ({ ...prev, sortOrder: parseInt(e.target.value) || 0 }))}
                  />
                </div>

                <div className="flex items-center justify-between py-2">
                  <div>
                    <Label>启用链接</Label>
                    <p className="text-xs text-slate-500">允许用户点击查看详情</p>
                  </div>
                  <Switch
                    checked={formData.isEnabled}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isEnabled: checked }))}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Cover Image Card */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle>封面图片</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                
                {formData.coverImage ? (
                  <div className="relative">
                    <img
                      src={formData.coverImage}
                      alt="Cover"
                      className="w-full h-40 object-cover rounded-lg"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2"
                      onClick={() => setFormData(prev => ({ ...prev, coverImage: "" }))}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 rounded-lg p-8 text-center cursor-pointer hover:border-slate-300 transition-colors"
                  >
                    {uploading ? (
                      <Loader2 className="h-8 w-8 animate-spin mx-auto text-slate-400" />
                    ) : (
                      <>
                        <ImageIcon className="h-8 w-8 mx-auto text-slate-400 mb-2" />
                        <p className="text-sm text-slate-500">点击上传封面图片</p>
                      </>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setMediaLibraryOpen(true)}
                    className="flex-1"
                  >
                    <Library className="h-4 w-4 mr-2" />
                    从媒体库选择
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="coverImageUrl">或输入图片URL</Label>
                  <Input
                    id="coverImageUrl"
                    value={formData.coverImage}
                    onChange={(e) => setFormData(prev => ({ ...prev, coverImage: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <Button
              type="submit"
              className="w-full bg-red-700 text-white hover:bg-red-800"
              disabled={isPending}
            >
              {isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              {isNew ? "创建课程" : "保存更改"}
            </Button>
          </div>
        </div>
      </form>

      <MediaLibraryDialog
        open={mediaLibraryOpen}
        onOpenChange={setMediaLibraryOpen}
        onSelect={(imageUrl) => {
          setFormData(prev => ({ ...prev, coverImage: imageUrl }));
          setMediaLibraryOpen(false);
          toast.success("已选择图片");
        }}
      />
    </div>
  );
}
