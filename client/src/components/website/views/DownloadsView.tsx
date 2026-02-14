
import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  Search, 
  Calendar, 
  CreditCard, 
  Book, 
  Filter,
  ArrowRight,
  Eye
} from 'lucide-react';

interface DownloadsViewProps {
  onNavigate?: (path: string[]) => void;
}

interface DocItem {
  id: string;
  title: string;
  category: 'brochure' | 'form' | 'fee';
  size: string;
  format: string;
  year: string;
  description: string;
  coverColor: string; // Tailwind class for visual distinction
}

export const DownloadsView: React.FC<DownloadsViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'brochure' | 'form' | 'fee'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [bgImage, setBgImage] = useState('https://i0.wp.com/university.help.edu.my/wp-content/uploads/2023/07/Facility-Library-1.jpg');

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const documents: DocItem[] = [
    // Forms
    {
      id: 'f1',
      title: '国际学生入学申请表',
      category: 'form',
      size: '1.2 MB',
      format: 'PDF',
      year: '2024',
      description: 'International Student Application Form (包含住宿申请栏)',
      coverColor: 'bg-slate-700'
    },
    {
      id: 'f2',
      title: '健康声明表 (Health Declaration)',
      category: 'form',
      size: '0.5 MB',
      format: 'PDF',
      year: '2024',
      description: 'EMGS 签证申请必备文件，需如实填写。',
      coverColor: 'bg-slate-600'
    },
    {
      id: 'f3',
      title: '住宿申请表 (独立版)',
      category: 'form',
      size: '0.8 MB',
      format: 'PDF',
      year: '2024',
      description: '适用于仅申请校内宿舍的学生。',
      coverColor: 'bg-slate-600'
    },
    
    // Fees
    {
      id: 'fee1',
      title: '2024 国际生学费总览',
      category: 'fee',
      size: '2.5 MB',
      format: 'PDF',
      year: '2024',
      description: '包含本科、硕士及预科课程的最新费用明细。',
      coverColor: 'bg-emerald-600'
    },
    {
      id: 'fee2',
      title: '2024/2025 学术校历',
      category: 'fee',
      size: '1.0 MB',
      format: 'PDF',
      year: '2024-25',
      description: 'Academic Calendar - 含开学日、考试周及公共假期。',
      coverColor: 'bg-emerald-700'
    },

    // Brochures - Undergraduate
    {
      id: 'b1',
      title: '商业、经济与会计学院手册',
      category: 'brochure',
      size: '4.5 MB',
      format: 'PDF',
      year: '2024',
      description: 'Faculty of Business, Economics & Accounting',
      coverColor: 'bg-help-red'
    },
    {
      id: 'b2',
      title: '行为科学 (心理学) 学院手册',
      category: 'brochure',
      size: '3.8 MB',
      format: 'PDF',
      year: '2024',
      description: 'Faculty of Behavioral Sciences',
      coverColor: 'bg-teal-600'
    },
    {
      id: 'b3',
      title: '计算与数字技术学院手册',
      category: 'brochure',
      size: '4.0 MB',
      format: 'PDF',
      year: '2024',
      description: 'Faculty of Computing & Digital Technology',
      coverColor: 'bg-blue-600'
    },
    {
      id: 'b4',
      title: '传播与媒体学院手册',
      category: 'brochure',
      size: '5.2 MB',
      format: 'PDF',
      year: '2024',
      description: 'Faculty of Communication & Creative Industries',
      coverColor: 'bg-orange-500'
    },
    {
      id: 'b5',
      title: '教育与语言学院手册',
      category: 'brochure',
      size: '3.5 MB',
      format: 'PDF',
      year: '2024',
      description: 'Faculty of Education & Languages',
      coverColor: 'bg-amber-500'
    },
    
    // Brochures - Postgrad
    {
      id: 'b6',
      title: 'ELM 研究生院手册',
      category: 'brochure',
      size: '6.0 MB',
      format: 'PDF',
      year: '2024',
      description: 'ELM Graduate School (MBA, Master, DBA, PhD)',
      coverColor: 'bg-slate-800'
    },
    {
      id: 'b7',
      title: '精英大学预科中心手册',
      category: 'brochure',
      size: '3.0 MB',
      format: 'PDF',
      year: '2024',
      description: 'HELP Matriculation Centre (Foundation)',
      coverColor: 'bg-teal-500'
    },
  ];

  const filteredDocs = documents.filter(doc => {
    const matchesCategory = activeTab === 'all' || doc.category === activeTab;
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Resource Center" 
            className="w-full h-full object-cover opacity-50"
            onError={() => setBgImage('https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=1920')}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-white/10 border border-white/20 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
            Resources Center
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            资料下载中心
          </h1>
          <p className="text-slate-300 text-lg mb-10 max-w-2xl mx-auto">
            获取最新的官方课程手册、申请表格及学费清单。所有文件均为 PDF 格式，方便您随时查阅。
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <input 
              type="text" 
              placeholder="搜索文件，例如：心理学、学费、申请表..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-full bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-help-gold/50 shadow-xl transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"/>
          </div>
        </div>
      </div>

      {/* 2. Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-20 relative z-20">
        
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${activeTab === 'all' ? 'bg-help-red text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            全部文件
          </button>
          <button
            onClick={() => setActiveTab('brochure')}
            className={`flex items-center px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${activeTab === 'brochure' ? 'bg-help-red text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <Book className="w-4 h-4 mr-2"/> 学院手册
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`flex items-center px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${activeTab === 'form' ? 'bg-help-red text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <FileText className="w-4 h-4 mr-2"/> 申请表格
          </button>
          <button
            onClick={() => setActiveTab('fee')}
            className={`flex items-center px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${activeTab === 'fee' ? 'bg-help-red text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
          >
            <CreditCard className="w-4 h-4 mr-2"/> 费用与校历
          </button>
        </div>

        {/* Documents Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
               <div className="p-6 flex items-start gap-4">
                  {/* Icon Representation */}
                  <div className={`w-16 h-20 flex-shrink-0 ${doc.coverColor} rounded-lg shadow-md flex flex-col items-center justify-center text-white relative overflow-hidden group-hover:scale-105 transition-transform`}>
                     <div className="absolute top-0 right-0 border-t-[10px] border-r-[10px] border-t-white/20 border-r-transparent"></div>
                     <span className="text-[10px] font-bold opacity-80 mt-1">{doc.format}</span>
                     <FileText className="w-6 h-6 my-1"/>
                     <span className="text-[10px] font-bold opacity-80">{doc.size}</span>
                  </div>
                  
                  <div>
                     <h3 className="font-bold text-slate-900 leading-tight mb-2 group-hover:text-help-red transition-colors">
                        {doc.title}
                     </h3>
                     <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {doc.description}
                     </p>
                  </div>
               </div>
               
               <div className="mt-auto px-6 pb-6 pt-2 flex items-center justify-between">
                  <div className="flex items-center text-xs text-slate-400 font-medium bg-slate-50 px-2 py-1 rounded">
                     <Calendar className="w-3 h-3 mr-1"/> {doc.year}版
                  </div>
                  <button className="flex items-center text-sm font-bold text-slate-700 hover:text-help-red transition-colors">
                     <Download className="w-4 h-4 mr-1"/> 下载
                  </button>
               </div>
            </div>
          ))}
        </div>

        {filteredDocs.length === 0 && (
           <div className="text-center py-20">
              <p className="text-slate-500">未找到相关文件，请尝试更换关键词。</p>
           </div>
        )}
      </div>

      {/* 3. Need Help CTA */}
      <div className="max-w-4xl mx-auto px-4 py-24">
         <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">找不到您需要的文件？</h2>
            <p className="text-slate-600 mb-8 max-w-lg mx-auto">
               部分特定课程的详细资料可能未公开发布。请联系我们的招生团队，我们将通过邮件发送给您。
            </p>
            <button 
               onClick={() => navigate(['contact'])}
               className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-help-red hover:text-help-red transition-all"
            >
               联系招生处索取
            </button>
         </div>
      </div>
    </div>
  );
};
