
import React from 'react';
import { 
  Zap, 
  MapPin, 
  Coffee, 
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface IntensiveClassViewProps {
  onNavigate?: (path: string[]) => void;
}

export const IntensiveClassView: React.FC<IntensiveClassViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Elite Empowerment Programs',
      title: '密集速成班计划',
      subtitle: <>21天高强度沉浸式体验。<br/>突破语言瓶颈，深度融入大马文化。</>,
      overview: '课程概览',
      overview_desc: '短期高效提升，适合假期游学或入学前强化。',
      hl_title: '课程亮点',
      hl_1_t: '高强度语言训练', hl_1_d: '每日 4 小时密集课程，重点突破听说瓶颈。适合假期短期提升的学生。',
      hl_2_t: '真实场景应用', hl_2_d: <>走出课堂，办理当地行政事务，参观交流。包含<strong>锡器制作</strong>、<strong>高尔夫体验</strong>（费用自理）等高端活动。</>,
      hl_3_t: '文化深度体验', hl_3_d: <>每期包含 <strong>2 次异国风情全套餐饮体验</strong>，深入了解当地多元文化。</>,
      param_title: '课程参数',
      p_dur: '学习时长', p_dur_d: '21 天 (每期)',
      p_time: '时间安排', p_time_d: '周一至周六，每日 4 小时',
      p_loc: '授课地点', p_loc_d: '梳邦 (Subang) 教学中心',
      p_inc: '费用包含', p_inc_d: '课程、教材、指定餐饮与活动',
      cta_btn: '咨询开课日期'
    },
    en: {
      badge: 'Elite Empowerment Programs',
      title: 'Intensive English Class',
      subtitle: <>21 Days High-Intensity Immersive Experience.<br/>Break through language barriers and dive deep into Malaysian culture.</>,
      overview: 'Overview',
      overview_desc: 'Short-term high-efficiency improvement, suitable for holiday study tours or pre-enrollment reinforcement.',
      hl_title: 'Course Highlights',
      hl_1_t: 'High-Intensity Training', hl_1_d: '4 hours of intensive classes daily, focusing on breaking through listening and speaking bottlenecks.',
      hl_2_t: 'Real-World Application', hl_2_d: <>Step out of the classroom, handle local administrative tasks. Includes <strong>Pewter Smithing</strong>, <strong>Golf Experience</strong> (self-paid) and other premium activities.</>,
      hl_3_t: 'Cultural Immersion', hl_3_d: <>Each session includes <strong>2 full exotic dining experiences</strong> to deeply understand local multiculturalism.</>,
      param_title: 'Course Parameters',
      p_dur: 'Duration', p_dur_d: '21 Days (Per Intake)',
      p_time: 'Schedule', p_time_d: 'Mon - Sat, 4 hours daily',
      p_loc: 'Location', p_loc_d: 'Subang Teaching Centre',
      p_inc: 'Inclusions', p_inc_d: 'Classes, Materials, Selected Meals & Activities',
      cta_btn: 'Check Intake Dates'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 border border-white/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
            {t.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="space-y-12">
            <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 p-8 rounded-3xl relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{t.overview}</h2>
                    <p className="text-slate-600 text-lg">{t.overview_desc}</p>
                  </div>
                  {/* Price Removed */}
               </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 h-full">
                  <h3 className="font-bold text-lg text-slate-900 mb-6 text-blue-800">{t.hl_title}</h3>
                  <div className="space-y-6">
                     <div>
                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center"><Zap className="w-4 h-4 mr-2 text-blue-500"/> {t.hl_1_t}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{t.hl_1_d}</p>
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center"><MapPin className="w-4 h-4 mr-2 text-blue-500"/> {t.hl_2_t}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                           {t.hl_2_d}
                        </p>
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center"><Coffee className="w-4 h-4 mr-2 text-blue-500"/> {t.hl_3_t}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{t.hl_3_d}</p>
                     </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                     <h3 className="font-bold text-lg text-slate-900 mb-6">{t.param_title}</h3>
                     <ul className="space-y-4 text-sm text-slate-600">
                        <li className="flex justify-between">
                           <span className="font-bold">{t.p_dur}</span>
                           <span>{t.p_dur_d}</span>
                        </li>
                        <li className="flex justify-between">
                           <span className="font-bold">{t.p_time}</span>
                           <span>{t.p_time_d}</span>
                        </li>
                        <li className="flex justify-between">
                           <span className="font-bold">{t.p_loc}</span>
                           <span>{t.p_loc_d}</span>
                        </li>
                        <li className="flex justify-between">
                           <span className="font-bold">{t.p_inc}</span>
                           <span>{t.p_inc_d}</span>
                        </li>
                     </ul>
                  </div>
                  <button onClick={() => navigate(['contact'])} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg flex items-center justify-center">
                     {t.cta_btn} <ArrowRight className="ml-2 w-5 h-5"/>
                  </button>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};
