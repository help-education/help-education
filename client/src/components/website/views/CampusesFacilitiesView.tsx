
import React from 'react';
import { 
  MapPin, 
  Leaf, 
  Wifi, 
  Briefcase, 
  Coffee, 
  Book, 
  Activity, 
  Monitor, 
  Trophy, 
  Lightbulb, 
  Eye, 
  ArrowRight,
  Zap,
  Cpu
} from 'lucide-react';

interface CampusesFacilitiesViewProps {
  onNavigate?: (path: string[]) => void;
}

export const CampusesFacilitiesView: React.FC<CampusesFacilitiesViewProps> = ({ onNavigate }) => {
  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=1920" 
            alt="Campus Environment" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-emerald-600/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            World-Class Environment
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            校区与设施
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4">
            不仅仅是建筑，更是激发潜能、孕育创新的<br className="hidden md:block"/>
            <span className="font-bold text-emerald-400">现代化学习生态系统</span>。
          </p>
        </div>
      </div>

      {/* 2. Intro Text */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
         <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">两大核心校区，定义卓越体验</h2>
         <p className="text-slate-600 text-lg leading-relaxed">
            精英大学（HELP University）在吉隆坡拥有两大战略性校区：位于富人区的 <span className="text-help-red font-bold">Damansara Heights</span> 和融合绿色科技的 <span className="text-help-red font-bold">Subang Bestari</span>。每个校区都拥有独特的定位与一流的配套设施。
         </p>
      </div>

      {/* 3. Campuses Showcase */}
      <div className="max-w-7xl mx-auto px-4 mb-20">
         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Subang 2 Campus */}
            <div className="group">
               <div className="relative h-80 md:h-96 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Subang Bestari Campus"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                     <span className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                        Green Tech Campus
                     </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <h3 className="text-white font-serif font-bold text-3xl mb-2">Subang Bestari 校区</h3>
                     <p className="text-emerald-200 text-sm font-medium flex items-center">
                        <MapPin className="w-4 h-4 mr-1"/> 梳邦 (Subang 2)
                     </p>
                  </div>
               </div>
               <div className="px-4">
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                     作为精英大学的旗舰校区，这里以“花园中的大学”为设计理念，荣获马来西亚绿色建筑指数（GBI）认证。这是心理学、商业、IT 及预科课程的主要基地。
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Leaf className="w-4 h-4 mr-2"/> 太阳能与雨水回收
                     </div>
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Wifi className="w-4 h-4 mr-2"/> 5G 光纤覆盖
                     </div>
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Cpu className="w-4 h-4 mr-2"/> 科技创新中心
                     </div>
                  </div>
               </div>
            </div>

            {/* Damansara Campus */}
            <div className="group">
               <div className="relative h-80 md:h-96 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Damansara Campus"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                     <span className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                        City Campus
                     </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <h3 className="text-white font-serif font-bold text-3xl mb-2">Damansara Heights 校区</h3>
                     <p className="text-blue-200 text-sm font-medium flex items-center">
                        <MapPin className="w-4 h-4 mr-1"/> 吉隆坡 (KL City)
                     </p>
                  </div>
               </div>
               <div className="px-4">
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                     坐落于吉隆坡最富盛名的精英社区，紧邻各类跨国企业总部。这里主要包含 ELM 商学院研究生中心，拥有浓厚的商业氛围与极其便捷的城市交通网络 (MRT Semantan)。
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Briefcase className="w-4 h-4 mr-2"/> 商业核心区
                     </div>
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Coffee className="w-4 h-4 mr-2"/> 精品社交空间
                     </div>
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Zap className="w-4 h-4 mr-2"/> 4分钟步行至地铁
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>

      {/* 4. Facilities Grid */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">State-of-the-Art Facilities</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">顶尖设施配置</h2>
               <p className="text-slate-500 mt-4">不仅是学习场所，更是生活与成长的空间</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               {/* Library */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-indigo-500">
                  <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 transition-colors">
                     <Book className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">Curie 数字化图书馆</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     拥有海量的实体藏书与全球学术数据库访问权。提供静音学习区、小组讨论室及多媒体阅览室，满足不同学习场景需求。
                  </p>
               </div>

               {/* Science Labs */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-rose-500">
                  <div className="w-14 h-14 bg-rose-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-rose-600 transition-colors">
                     <Activity className="w-7 h-7 text-rose-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">尖端实验室</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     包括全马顶尖的心理学观察室（配有单向镜）、脑电图（EEG）实验室及现代化的物理与化学实验室，支持高水平科研活动。
                  </p>
               </div>

               {/* IT Labs */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-cyan-500">
                  <div className="w-14 h-14 bg-cyan-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-600 transition-colors">
                     <Monitor className="w-7 h-7 text-cyan-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">彭博终端实验室</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     FBEA 学院配备 **Bloomberg Terminals**，让商科学生实时接触全球金融数据。此外还有高性能编程工作站与网络安全实验室。
                  </p>
               </div>

               {/* Sports */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-orange-500">
                  <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors">
                     <Trophy className="w-7 h-7 text-orange-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">运动与休闲</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     设有设备齐全的健身房、多功能球场（篮球/羽毛球）及学生活动中心。我们鼓励学生在紧张的学习之余，保持健康的生活方式。
                  </p>
               </div>

               {/* Social Spaces */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-teal-500">
                  <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-600 transition-colors">
                     <Coffee className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">社交生活空间</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     "The Hive" 学习共享空间、宽敞的学生休息室 (Student Lounge) 及各类风味餐厅，为学生提供舒适的社交与休憩场所。
                  </p>
               </div>

               {/* Makerspace */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-purple-500">
                  <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                     <Lightbulb className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">创客与孵化中心</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     旨在激发学生创新思维的孵化空间，配备 3D 打印机与协作工具。定期举办创业工作坊，支持学生将创意转化为现实。
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Virtual Tour CTA */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="relative rounded-[3rem] overflow-hidden h-[400px] md:h-[500px] flex items-center justify-center text-center group">
            <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1598128558393-70ff21433be0?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Campus Life"/>
               <div className="absolute inset-0 bg-slate-900/70 group-hover:bg-slate-900/60 transition-colors"></div>
            </div>
            <div className="relative z-10 px-4 max-w-3xl">
               <Eye className="w-16 h-16 text-help-gold mx-auto mb-6 animate-pulse"/>
               <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">
                  身临其境，探索精英校园
               </h3>
               <p className="text-slate-300 text-lg mb-10">
                  无论您身在何处，都可以通过我们的 360° VR 全景技术，漫步于图书馆、实验室与林荫大道。
               </p>
               <button onClick={() => window.open('https://university.help.edu.my/virtual-tour/', '_blank')} className="bg-help-gold text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-white transition-all shadow-xl flex items-center mx-auto transform hover:scale-105">
                  开启 VR 全景漫游 <ArrowRight className="ml-2 w-5 h-5"/>
               </button>
               <p className="text-white/50 text-xs mt-6">跳转至英文官网虚拟导览页面</p>
            </div>
         </div>
      </div>
    </div>
  );
};
