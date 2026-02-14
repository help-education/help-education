import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Newspaper, GraduationCap, Eye, FileEdit, Loader2, TrendingUp, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: newsCount, isLoading: newsLoading } = trpc.news.count.useQuery();
  const { data: programs, isLoading: programsLoading } = trpc.programs.adminList.useQuery({});
  const { data: analytics, isLoading: analyticsLoading } = trpc.analytics.getSummary.useQuery();
  const { data: newsList } = trpc.news.list.useQuery({});

  const undergraduateCount = programs?.filter(p => p.programType === 'undergraduate').length || 0;
  const postgraduateCount = programs?.filter(p => p.programType === 'postgraduate').length || 0;
  const enabledCount = programs?.filter(p => p.isEnabled).length || 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">仪表盘</h1>
        <p className="text-slate-500 mt-1">HELP Education 内容管理系统概览</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/news')}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">新闻总数</CardTitle>
            <Newspaper className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            {newsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <>
                <div className="text-3xl font-bold text-slate-900">{newsCount?.total || 0}</div>
                <p className="text-xs text-slate-500 mt-1">
                  已发布 {newsCount?.published || 0} · 草稿 {newsCount?.draft || 0}
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/programs')}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">本科课程</CardTitle>
            <GraduationCap className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            {programsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <>
                <div className="text-3xl font-bold text-slate-900">{undergraduateCount}</div>
                <p className="text-xs text-slate-500 mt-1">本科学位课程</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setLocation('/admin/programs')}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">硕博课程</CardTitle>
            <GraduationCap className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            {programsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <>
                <div className="text-3xl font-bold text-slate-900">{postgraduateCount}</div>
                <p className="text-xs text-slate-500 mt-1">硕士与博士课程</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">已启用课程</CardTitle>
            <Eye className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            {programsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <>
                <div className="text-3xl font-bold text-slate-900">{enabledCount}</div>
                <p className="text-xs text-slate-500 mt-1">可点击跳转的课程</p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Analytics Section */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              网站访问统计
            </CardTitle>
            <CardDescription>新闻和课程的浏览量数据</CardDescription>
          </CardHeader>
          <CardContent>
            {analyticsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="text-sm text-slate-600">新闻总浏览量</p>
                    <p className="text-2xl font-bold text-red-600">{analytics?.totalNewsViews || 0}</p>
                  </div>
                  <Newspaper className="h-8 w-8 text-red-300" />
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div>
                    <p className="text-sm text-slate-600">课程总浏览量</p>
                    <p className="text-2xl font-bold text-blue-600">{analytics?.totalProgramViews || 0}</p>
                  </div>
                  <GraduationCap className="h-8 w-8 text-blue-300" />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              热门内容
            </CardTitle>
            <CardDescription>浏览量最高的新闻和课程</CardDescription>
          </CardHeader>
          <CardContent>
            {analyticsLoading ? (
              <Loader2 className="h-6 w-6 animate-spin text-slate-400" />
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-2">热门新闻 Top 3</p>
                  <div className="space-y-2">
                    {analytics?.topNews.slice(0, 3).map((item, index) => {
                      const newsItem = newsList?.find(n => n.id === item.contentId);
                      return (
                        <div key={item.contentId} className="flex items-center justify-between p-2 bg-slate-50 rounded text-sm">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <span className="font-bold text-slate-400">#{index + 1}</span>
                            <span className="text-slate-700 truncate">{newsItem?.title || `新闻 #${item.contentId}`}</span>
                          </div>
                          <span className="text-red-600 font-semibold ml-2">{item.viewCount} 次</span>
                        </div>
                      );
                    })}
                    {(!analytics?.topNews || analytics.topNews.length === 0) && (
                      <p className="text-sm text-slate-400 text-center py-2">暂无数据</p>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-700 mb-2">热门课程 Top 3</p>
                  <div className="space-y-2">
                    {analytics?.topPrograms.slice(0, 3).map((item, index) => {
                      const programItem = programs?.find(p => p.id === item.contentId);
                      return (
                        <div key={item.contentId} className="flex items-center justify-between p-2 bg-slate-50 rounded text-sm">
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <span className="font-bold text-slate-400">#{index + 1}</span>
                            <span className="text-slate-700 truncate">{programItem?.name || `课程 #${item.contentId}`}</span>
                          </div>
                          <span className="text-blue-600 font-semibold ml-2">{item.viewCount} 次</span>
                        </div>
                      );
                    })}
                    {(!analytics?.topPrograms || analytics.topPrograms.length === 0) && (
                      <p className="text-sm text-slate-400 text-center py-2">暂无数据</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Newspaper className="h-5 w-5 text-red-600" />
              新闻资讯管理
            </CardTitle>
            <CardDescription>管理网站的新闻动态，支持中英文双语内容</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button 
                onClick={() => setLocation('/admin/news')}
                className="w-full text-left px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between group"
              >
                <span className="text-slate-700">查看所有新闻</span>
                <span className="text-slate-400 group-hover:text-slate-600">→</span>
              </button>
              <button 
                onClick={() => setLocation('/admin/news/new')}
                className="w-full text-left px-4 py-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors flex items-center justify-between group"
              >
                <span className="text-red-700">创建新文章</span>
                <FileEdit className="h-4 w-4 text-red-400 group-hover:text-red-600" />
              </button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-blue-600" />
              学位课程管理
            </CardTitle>
            <CardDescription>管理本科和硕博学位课程，控制链接跳转状态</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button 
                onClick={() => setLocation('/admin/programs')}
                className="w-full text-left px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between group"
              >
                <span className="text-slate-700">查看所有课程</span>
                <span className="text-slate-400 group-hover:text-slate-600">→</span>
              </button>
              <button 
                onClick={() => setLocation('/admin/programs/new')}
                className="w-full text-left px-4 py-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors flex items-center justify-between group"
              >
                <span className="text-blue-700">添加新课程</span>
                <FileEdit className="h-4 w-4 text-blue-400 group-hover:text-blue-600" />
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
