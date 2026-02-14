import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  ArrowRight, 
  Tag, 
  Search, 
  Clock, 
  ChevronRight,
  Filter,
  ArrowLeft,
  Share2,
  ExternalLink,
  BookOpen,
  Loader2
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { trpc } from '@/lib/trpc';

export interface NewsItem {
  id: number;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  date: string;
  category: 'official' | 'academic' | 'campus' | 'achievement';
  image: string;
  isFeatured?: boolean;
  url: string;
  contentZh: string;
  contentEn: string;
}

/**
 * Interface definition for NewsListView component props.
 */
interface NewsListViewProps {
  onNavigate?: (path: string[]) => void;
  currentPath?: string[];
}

export const NewsListView: React.FC<NewsListViewProps> = ({ onNavigate, currentPath = [] }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNewsId, setSelectedNewsId] = useState<number | null>(null);
  const { language } = useLanguage();

  // Fetch news from CMS API
  const { data: newsItems, isLoading, error } = trpc.news.list.useQuery({});
  
  // Transform API data to component format
  const newsData: NewsItem[] = (newsItems || []).map(item => ({
    id: item.id,
    title: item.title,
    titleEn: item.titleEn || item.title,
    summary: item.summary || '',
    summaryEn: item.summaryEn || item.summary || '',
    date: item.publishDate ? new Date(item.publishDate).toISOString().split('T')[0] : '',
    category: item.category as 'official' | 'academic' | 'campus' | 'achievement',
    image: item.image || '',
    isFeatured: item.isFeatured || false,
    url: item.url || '',
    contentZh: item.contentZh || '',
    contentEn: item.contentEn || '',
  }));

  // Record page view mutation
  const recordViewMutation = trpc.analytics.recordView.useMutation();

  // Sync selectedNewsId with currentPath[2]
  useEffect(() => {
    const idFromPath = currentPath[2];
    if (idFromPath) {
      const newsId = parseInt(idFromPath);
      setSelectedNewsId(newsId);
      window.scrollTo(0, 0);
      
      // Record page view for analytics
      recordViewMutation.mutate({
        contentType: 'news',
        contentId: newsId,
        userAgent: navigator.userAgent,
        referrer: document.referrer,
      });
    } else {
      setSelectedNewsId(null);
    }
  }, [currentPath]);

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'News & Happenings',
      title: '新闻与动态',
      subtitle: '探索精英大学的最新发展，了解师生风采，紧跟学术前沿。',
      search_ph: '搜索新闻关键词...',
      filter: '筛选:',
      f_all: '全部', f_off: '官方新闻', f_aca: '学术动态', f_cam: '校园生活', f_ach: '荣誉成就',
      read_time: '3 分钟阅读',
      view_detail: '查看详情',
      read_full: '阅读全文',
      no_res: '未找到相关新闻',
      clear: '清除筛选条件',
      load_more: '加载更多新闻',
      back: '返回列表',
      original: '在微信查看原文',
      related: '相关新闻推荐',
      loading: '加载中...',
      error: '加载失败，请稍后重试'
    },
    en: {
      badge: 'News & Happenings',
      title: 'News & Happenings',
      subtitle: 'Discover the latest developments, student achievements, and academic frontiers at HELP University.',
      search_ph: 'Search keywords...',
      filter: 'Filter:',
      f_all: 'All', f_off: 'Official', f_aca: 'Academic', f_cam: 'Campus Life', f_ach: 'Achievements',
      read_time: '3 min read',
      view_detail: 'View Details',
      read_full: 'Read Full Story',
      no_res: 'No news found',
      clear: 'Clear Filters',
      load_more: 'Load More',
      back: 'Back to List',
      original: 'View Original on WeChat',
      related: 'Related News',
      loading: 'Loading...',
      error: 'Failed to load, please try again'
    }
  }[language];

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'official': return t.f_off;
      case 'academic': return t.f_aca;
      case 'campus': return t.f_cam;
      case 'achievement': return t.f_ach;
      default: return 'General';
    }
  };

  const getCategoryColor = (cat: string) => {
    switch(cat) {
      case 'official': return 'bg-help-red text-white';
      case 'academic': return 'bg-blue-600 text-white';
      case 'campus': return 'bg-orange-500 text-white';
      case 'achievement': return 'bg-help-gold text-slate-900';
      default: return 'bg-slate-500 text-white';
    }
  };

  const filteredNews = newsData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const currentTitle = language === 'zh' ? item.title : item.titleEn;
    const currentSummary = language === 'zh' ? item.summary : item.summaryEn;
    const matchesSearch = currentTitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          currentSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const listNews = filteredNews;

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-help-red mx-auto mb-4" />
          <p className="text-slate-600">{t.loading}</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-red-600 mb-4">{t.error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-help-red text-white rounded-lg hover:bg-red-700"
          >
            {language === 'zh' ? '重试' : 'Retry'}
          </button>
        </div>
      </div>
    );
  }

  // 列表视图组件
  const NewsGridView = () => (
    <div className="animate-fade-in">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/home/Subang_Campus.webp" 
            alt="Campus" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/90" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <span className="inline-block px-4 py-1 bg-help-red/90 text-white text-xs font-semibold rounded-full mb-4 tracking-wider">
            {t.badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative flex-1 w-full md:max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder={t.search_ph}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-100 border-0 rounded-xl focus:ring-2 focus:ring-help-red/50 focus:bg-white transition-all"
              />
            </div>
            
            {/* Category Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full md:w-auto">
              <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
              {[
                { key: 'all', label: t.f_all },
                { key: 'official', label: t.f_off },
                { key: 'academic', label: t.f_aca },
                { key: 'campus', label: t.f_cam },
                { key: 'achievement', label: t.f_ach },
              ].map(cat => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    activeCategory === cat.key
                      ? 'bg-help-red text-white shadow-lg shadow-help-red/30'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. News Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {listNews.length === 0 ? (
          <div className="text-center py-20">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-xl text-slate-500 mb-4">{t.no_res}</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
              className="text-help-red hover:underline"
            >
              {t.clear}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {listNews.map((item, index) => (
              <article
                key={item.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border border-slate-100 hover:-translate-y-1"
                onClick={() => navigate(['news', 'news-list', String(item.id)])}
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt={language === 'zh' ? item.title : item.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className={`absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full ${getCategoryColor(item.category)}`}>
                    {getCategoryLabel(item.category)}
                  </span>
                  {item.isFeatured && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-help-gold text-slate-900 text-xs font-semibold rounded-full">
                      {language === 'zh' ? '精选' : 'Featured'}
                    </span>
                  )}
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {t.read_time}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-help-red transition-colors">
                    {language === 'zh' ? item.title : item.titleEn}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-2 mb-4">
                    {language === 'zh' ? item.summary : item.summaryEn}
                  </p>
                  <div className="flex items-center text-help-red font-semibold text-sm group-hover:gap-2 transition-all">
                    {t.view_detail}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // 详情视图组件
  const NewsDetailView = () => {
    const selectedNews = newsData.find(n => n.id === selectedNewsId);
    if (!selectedNews) return null;

    const relatedNews = newsData
      .filter(n => n.id !== selectedNewsId && n.category === selectedNews.category)
      .slice(0, 3);

    return (
      <div className="animate-fade-in">
        {/* Hero Image */}
        <div className="relative h-[400px] md:h-[500px]">
          <img
            src={selectedNews.image}
            alt={language === 'zh' ? selectedNews.title : selectedNews.titleEn}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
          
          {/* Back Button */}
          <button
            onClick={() => navigate(['news'])}
            className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.back}
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="max-w-4xl mx-auto">
              <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full mb-4 ${getCategoryColor(selectedNews.category)}`}>
                {getCategoryLabel(selectedNews.category)}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {language === 'zh' ? selectedNews.title : selectedNews.titleEn}
              </h1>
              <div className="flex items-center gap-4 text-white/80">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {selectedNews.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {t.read_time}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Summary */}
          <div className="bg-slate-50 rounded-2xl p-6 mb-8 border-l-4 border-help-red">
            <p className="text-lg text-slate-700 italic">
              {language === 'zh' ? selectedNews.summary : selectedNews.summaryEn}
            </p>
          </div>

          {/* Main Content */}
          <article className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-a:text-help-red">
            <div 
              dangerouslySetInnerHTML={{ 
                __html: language === 'zh' ? selectedNews.contentZh : selectedNews.contentEn 
              }} 
            />
          </article>

          {/* External Link */}
          {selectedNews.url && (
            <div className="mt-12 p-6 bg-gradient-to-r from-help-red to-red-600 rounded-2xl text-white">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h4 className="font-bold text-lg mb-1">{t.read_full}</h4>
                  <p className="text-white/80 text-sm">{t.original}</p>
                </div>
                <a
                  href={selectedNews.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white text-help-red font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  {language === 'zh' ? '查看原文' : 'View Original'}
                </a>
              </div>
            </div>
          )}

          {/* Share */}
          <div className="mt-8 flex items-center gap-4 pt-8 border-t border-slate-200">
            <span className="text-slate-500 text-sm">{language === 'zh' ? '分享:' : 'Share:'}</span>
            <button className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors">
              <Share2 className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        {/* Related News */}
        {relatedNews.length > 0 && (
          <div className="bg-slate-50 py-12">
            <div className="max-w-7xl mx-auto px-4">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">{t.related}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map(item => (
                  <article
                    key={item.id}
                    className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all cursor-pointer"
                    onClick={() => navigate(['news', 'news-list', String(item.id)])}
                  >
                    <img
                      src={item.image}
                      alt={language === 'zh' ? item.title : item.titleEn}
                      className="w-full h-40 object-cover"
                    />
                    <div className="p-4">
                      <h4 className="font-semibold text-slate-900 line-clamp-2 hover:text-help-red transition-colors">
                        {language === 'zh' ? item.title : item.titleEn}
                      </h4>
                      <p className="text-sm text-slate-500 mt-2">{item.date}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Render based on route
  return selectedNewsId ? <NewsDetailView /> : <NewsGridView />;
};

// Export newsData for backward compatibility with HomeView
export const newsData: NewsItem[] = [];
