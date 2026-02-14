import { useState } from 'react';
import { useLocation } from 'wouter';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function InitAdmin() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    name: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const createAdminMutation = trpc.auth.createAdmin.useMutation({
    onSuccess: () => {
      setSuccess(true);
      setTimeout(() => {
        setLocation('/login');
      }, 2000);
    },
    onError: (error) => {
      setError(error.message || '创建管理员失败');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.username || !formData.password || !formData.name) {
      setError('请填写所有必填字段');
      return;
    }

    if (formData.username.length < 3) {
      setError('用户名至少需要3个字符');
      return;
    }

    if (formData.password.length < 6) {
      setError('密码至少需要6个字符');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    createAdminMutation.mutate({
      username: formData.username,
      password: formData.password,
      name: formData.name,
      email: formData.email || undefined,
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">创建成功！</h2>
                <p className="text-slate-600">管理员账号已创建，正在跳转到登录页面...</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 px-4 py-8">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <img 
              src="/logo.png" 
              alt="HELP University" 
              className="h-16"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <CardTitle className="text-2xl font-bold">初始化管理员账号</CardTitle>
          <CardDescription>创建第一个管理员账号以开始使用CMS系统</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="username">
                用户名 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="admin"
                value={formData.username}
                onChange={(e) => handleChange('username', e.target.value)}
                disabled={createAdminMutation.isPending}
                required
              />
              <p className="text-xs text-slate-500">至少3个字符，用于登录系统</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">
                姓名 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="管理员"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                disabled={createAdminMutation.isPending}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">邮箱（可选）</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                disabled={createAdminMutation.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">
                密码 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="至少6个字符"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                disabled={createAdminMutation.isPending}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                确认密码 <span className="text-red-500">*</span>
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="再次输入密码"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                disabled={createAdminMutation.isPending}
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-help-red hover:bg-red-700"
              disabled={createAdminMutation.isPending}
            >
              {createAdminMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              创建管理员账号
            </Button>

            <div className="text-center text-xs text-slate-500 mt-4">
              <p>⚠️ 请妥善保管管理员账号信息</p>
              <p>创建后将自动跳转到登录页面</p>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
