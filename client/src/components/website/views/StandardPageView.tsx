
import React from 'react';
import { PageNode } from '../../types';
import { ChevronRight, ArrowRight } from 'lucide-react';

interface StandardPageViewProps {
  currentNode: PageNode;
  parentNode?: PageNode;
  siblings?: PageNode[];
  onNavigate: (path: string[]) => void;
  rootPath: string; // e.g., 'about'
}

export const StandardPageView: React.FC<StandardPageViewProps> = ({ 
  currentNode, 
  parentNode, 
  siblings, 
  onNavigate,
  rootPath 
}) => {
  const content = currentNode.content || { title: currentNode.label, body: null };
  const bannerUrl = content.image && !content.image.includes('picsum.photos') 
    ? content.image 
    : "https://images.unsplash.com/photo-1525921429624-479b6a26d84d?auto=format&fit=crop&q=80&w=1920";

  // 移动端兼容性背景样式
  const bannerStyle = {
    backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 1) 0%, rgba(15, 23, 42, 0.4) 50%, rgba(15, 23, 42, 0.2) 100%), url('${bannerUrl}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  return (
    <div className="animate-fade-in min-h-screen bg-white">
      {/* 修复后的 Hero Banner */}
      <div 
        style={bannerStyle}
        className="relative h-[320px] md:h-[450px] flex items-center overflow-hidden bg-slate-950"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
          <div className="flex items-center space-x-2 text-[10px] md:text-sm text-slate-300 mb-6 bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
             <span className="hover:text-help-gold cursor-pointer transition-colors" onClick={() => onNavigate(['home'])}>首页</span>
             <ChevronRight className="w-3.5 h-3.5" />
             {parentNode && (
               <>
                 <span className="hover:text-help-gold cursor-pointer transition-colors" onClick={() => onNavigate([parentNode.id])}>{parentNode.label}</span>
                 <ChevronRight className="w-3.5 h-3.5" />
               </>
             )}
             <span className="text-help-gold font-bold">{currentNode.label}</span>
          </div>
          <h1 className="text-3xl md:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="mt-4 md:mt-6 text-base md:text-xl text-slate-200 max-w-3xl font-light leading-relaxed">{content.subtitle}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16">
          
          {/* Sidebar Navigation */}
          <aside className="lg:w-1/4 flex-shrink-0">
             <div className="sticky top-28">
                <div className="mb-6 md:mb-8">
                  <h3 className="text-lg md:text-xl font-bold text-help-dark flex items-center">
                    <span className="w-1.5 h-6 bg-help-red mr-4"></span>
                    {parentNode?.label || currentNode.label}
                  </h3>
                </div>
                <nav className="space-y-1">
                  {siblings?.map(sibling => (
                    <button
                      key={sibling.id}
                      onClick={() => onNavigate([rootPath, sibling.id])}
                      className={`w-full flex items-center justify-between px-5 py-3 md:px-6 md:py-4 text-xs md:text-sm font-bold rounded-xl transition-all duration-300 group ${
                        sibling.id === currentNode.id
                          ? 'bg-help-red text-white shadow-xl shadow-help-red/20'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-help-red'
                      }`}
                    >
                      <span>{sibling.label}</span>
                      <ArrowRight className={`w-4 h-4 transition-transform ${sibling.id === currentNode.id ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                    </button>
                  ))}
                </nav>

                {/* Quick Contact Card */}
                <div className="mt-10 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 w-16 h-16 bg-help-gold/5 rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform"></div>
                   <h4 className="font-bold text-help-dark text-base md:text-lg mb-2 relative z-10">需要帮助?</h4>
                   <p className="text-xs md:text-sm text-slate-500 mb-6 relative z-10 leading-relaxed">我们的专业招生导师团队将为您提供针对性的背景评估与咨询服务。</p>
                   <button 
                     onClick={() => onNavigate(['contact'])}
                     className="w-full py-3 bg-white border-2 border-slate-200 text-help-dark rounded-xl text-xs md:text-sm font-black hover:border-help-red hover:text-help-red transition-all shadow-sm active:scale-95 relative z-10">
                     立即联系我们
                   </button>
                </div>
             </div>
          </aside>

          {/* Main Content Area */}
          <main className="lg:w-3/4">
             <div className="prose prose-slate prose-base md:prose-lg max-w-none 
                prose-headings:font-serif prose-headings:text-help-dark prose-headings:font-bold
                prose-p:text-slate-600 prose-p:leading-relaxed
                prose-strong:text-help-dark prose-strong:font-bold
                prose-li:text-slate-600
                prose-img:rounded-2xl prose-img:shadow-xl
                prose-a:text-help-red prose-a:font-bold hover:prose-a:text-help-gold transition-colors">
                {content.body}
             </div>
          </main>
        </div>
      </div>
    </div>
  );
};
