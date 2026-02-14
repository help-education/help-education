
import React, { useState } from 'react';
import { 
  BookOpen, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  Target,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface ProjectPlanViewProps {
  onNavigate?: (path: string[]) => void;
}

export const ProjectPlanView: React.FC<ProjectPlanViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'prep' | 'bridge'>('prep');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Elite Empowerment Programs',
      title: '精英赋能助学预备计划',
      subtitle: <>针对不同阶段的学习需求，提供定制化的支持方案。<br className="hidden md:block"/>从短期适应到长期衔接，全程助力学业成功。</>,
      tab_prep: '学业预备班 (1周)',
      tab_bridge: '专升本衔接 (3月)',
      
      // Prep
      p1_badge: '项目一',
      p1_title: '学业预备班计划',
      p1_desc: '提前一周，领先四年。国际新生的“软着陆”首选。',
      hl_title: '课程特色',
      hl_1_t: '系统语言培训', hl_1_d: '通过科学分级的课程设计，快速激活英语应用能力，敢于开口。',
      hl_2_t: '学术技能培养', hl_2_d: '提前适应马来西亚大学教学模式 (Presentation/Assignment)，掌握课堂表达技巧。',
      hl_3_t: '文化沉浸体验', hl_3_d: '安排 1 次国际美食鉴赏与本土文化生活体验，结识新朋友。',
      hl_4_t: '个性化成长支持', hl_4_d: '配备专属导师，提供课后学业支持与生活指导，解决入学焦虑。',
      info_title: '安排与须知',
      info_target: '目标学员', info_target_d: '即将入学的国际新生 (本科/硕士/博士)',
      info_dur: '学习时长', info_dur_d: '1 周 (6天)',
      info_den: '课程密度', info_den_d: '每周 15 小时集中培训 + 1 次体验活动',
      info_loc: '授课地点', info_loc_d: 'Subang 教学中心 / Damansara 教学中心',
      info_time: '开课时间', info_time_d: '大学正式开学前一周 (或特殊定制)',
      inc_title: '费用包含',
      inc_1: '课程培训费', inc_2: '教材资料费', inc_3: '实践活动交通与门票', inc_4: '一站式支持服务',
      cta_limited: '名额有限',
      cta_note: '建议在收到录取通知书后立即预约。',
      cta_btn: '立即预约报名',

      // Bridge
      p3_badge: '项目三',
      p3_title: '专科升本衔接班计划',
      p3_desc: '补齐学术短板，强化英语与专业能力，自信迈入本科。',
      goal_title: '核心培养目标',
      goal_a_t: '学术能力提升', goal_a_d: '强化英语与学术写作，为学位学习打下坚实基础，避免入学后跟不上进度。',
      goal_b_t: '专业能力发展', goal_b_d: '通过实践课程提升跨文化交流能力与就业竞争力。',
      goal_c_t: 'MUET 备考指导', goal_c_d: '针对马来西亚大学英语考试 (MUET) 进行个性化备考指导。',
      detail_title: '详细安排',
      detail_time: '课程时间', detail_time_d: '每周五至周六',
      detail_hour: '课时', detail_hour_d: '5 小时核心课程 / 周',
      detail_act: '活动', detail_act_d: '每月 1 次实践活动',
      detail_ben: '福利', detail_ben_d: '每月国际美食鉴赏',
      cta_apply: '申请报名'
    },
    en: {
      badge: 'Elite Empowerment Programs',
      title: 'Study Prep Plan',
      subtitle: <>Customized support solutions for different learning stages.<br className="hidden md:block"/>From short-term adaptation to long-term bridging, we ensure academic success.</>,
      tab_prep: '1-Week Prep Class',
      tab_bridge: '3-Month Bridge Course',

      // Prep
      p1_badge: 'Project 1',
      p1_title: 'Academic Prep Class',
      p1_desc: 'One week ahead, four years ahead. The "Soft Landing" choice for international freshers.',
      hl_title: 'Highlights',
      hl_1_t: 'Systematic Language Training', hl_1_d: 'Scientifically graded curriculum to activate English skills quickly.',
      hl_2_t: 'Academic Skills', hl_2_d: 'Adapt to Malaysian university teaching modes (Presentation/Assignment) early.',
      hl_3_t: 'Cultural Immersion', hl_3_d: '1 International food tasting & local culture experience to make new friends.',
      hl_4_t: 'Personalized Support', hl_4_d: 'Dedicated mentors for after-class academic support & life guidance.',
      info_title: 'Schedule & Info',
      info_target: 'Target Audience', info_target_d: 'Incoming International Freshers (UG/PG/PhD)',
      info_dur: 'Duration', info_dur_d: '1 Week (6 Days)',
      info_den: 'Intensity', info_den_d: '15 hours training + 1 activity',
      info_loc: 'Location', info_loc_d: 'Subang / Damansara Teaching Centre',
      info_time: 'Start Date', info_time_d: '1 week before semester starts (or customized)',
      inc_title: 'Fees Include',
      inc_1: 'Tuition Fee', inc_2: 'Materials', inc_3: 'Activity Transport & Tickets', inc_4: 'One-stop Support',
      cta_limited: 'Limited Seats',
      cta_note: 'Recommended to book immediately after receiving Offer Letter.',
      cta_btn: 'Book Now',

      // Bridge
      p3_badge: 'Project 3',
      p3_title: 'Diploma-to-Degree Bridge',
      p3_desc: 'Bridge academic gaps, strengthen English & professional skills, enter degree with confidence.',
      goal_title: 'Core Objectives',
      goal_a_t: 'Academic Enhancement', goal_a_d: 'Strengthen English & academic writing. Build a solid foundation.',
      goal_b_t: 'Professional Development', goal_b_d: 'Enhance cross-cultural communication & employability through practical courses.',
      goal_c_t: 'MUET Prep', goal_c_d: 'Personalized guidance for MUET exam preparation.',
      detail_title: 'Details',
      detail_time: 'Schedule', detail_time_d: 'Fri - Sat',
      detail_hour: 'Hours', detail_hour_d: '5 hours core classes / week',
      detail_act: 'Activity', detail_act_d: '1 Practical Activity / Month',
      detail_ben: 'Benefits', detail_ben_d: 'Monthly International Food Tasting',
      cta_apply: 'Apply Now'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-help-red/20 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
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

      {/* 2. Tab Navigation (Sticky) */}
      <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto scrollbar-hide py-4 gap-3 md:justify-center">
            <button
                onClick={() => setActiveTab('prep')}
                className={`flex items-center px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  activeTab === 'prep'
                    ? `bg-red-50 text-red-600 border-red-600 shadow-md scale-105`
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-4 h-4 mr-2"/>
                {t.tab_prep}
            </button>
            <button
                onClick={() => setActiveTab('bridge')}
                className={`flex items-center px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 border ${
                  activeTab === 'bridge'
                    ? `bg-emerald-50 text-emerald-600 border-emerald-600 shadow-md scale-105`
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <TrendingUp className="w-4 h-4 mr-2"/>
                {t.tab_bridge}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Content Area */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        
        {/* === PROJECT 1: PREP CLASS (1 WEEK) === */}
        {activeTab === 'prep' && (
          <div className="animate-fade-in space-y-12">
            {/* Header Card */}
            <div className="bg-gradient-to-br from-red-50 to-white border border-red-100 p-8 rounded-3xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full blur-3xl -mr-10 -mt-10"></div>
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                       <span className="bg-help-red text-white text-xs font-bold px-2 py-1 rounded">{t.p1_badge}</span>
                       <h2 className="text-2xl md:text-3xl font-bold text-help-dark">{t.p1_title}</h2>
                    </div>
                    <p className="text-slate-600 text-lg">{t.p1_desc}</p>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {/* Left Column: Details */}
               <div className="md:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                     <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center">
                        <Target className="w-5 h-5 mr-2 text-help-red"/> {t.hl_title}
                     </h3>
                     <div className="grid sm:grid-cols-2 gap-6">
                        <div className="flex items-start">
                           <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-help-red mr-3 flex-shrink-0 font-bold">1</div>
                           <div>
                              <h4 className="font-bold text-slate-800 text-sm">{t.hl_1_t}</h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.hl_1_d}</p>
                           </div>
                        </div>
                        <div className="flex items-start">
                           <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-help-red mr-3 flex-shrink-0 font-bold">2</div>
                           <div>
                              <h4 className="font-bold text-slate-800 text-sm">{t.hl_2_t}</h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.hl_2_d}</p>
                           </div>
                        </div>
                        <div className="flex items-start">
                           <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-help-red mr-3 flex-shrink-0 font-bold">3</div>
                           <div>
                              <h4 className="font-bold text-slate-800 text-sm">{t.hl_3_t}</h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.hl_3_d}</p>
                           </div>
                        </div>
                        <div className="flex items-start">
                           <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-help-red mr-3 flex-shrink-0 font-bold">4</div>
                           <div>
                              <h4 className="font-bold text-slate-800 text-sm">{t.hl_4_t}</h4>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{t.hl_4_d}</p>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                     <h3 className="font-bold text-lg text-slate-900 mb-6 flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-help-red"/> {t.info_title}
                     </h3>
                     <ul className="space-y-4 text-sm text-slate-600">
                        <li className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="font-bold text-slate-700">{t.info_target}</span>
                           <span>{t.info_target_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="font-bold text-slate-700">{t.info_dur}</span>
                           <span>{t.info_dur_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="font-bold text-slate-700">{t.info_den}</span>
                           <span>{t.info_den_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="font-bold text-slate-700">{t.info_loc}</span>
                           <span>{t.info_loc_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-50 pb-2">
                           <span className="font-bold text-slate-700">{t.info_time}</span>
                           <span>{t.info_time_d}</span>
                        </li>
                     </ul>
                  </div>
               </div>

               {/* Right Column: CTA & Summary */}
               <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                     <h4 className="font-bold text-slate-800 mb-4">{t.inc_title}</h4>
                     <ul className="space-y-3 text-xs text-slate-600">
                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2"/> {t.inc_1}</li>
                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2"/> {t.inc_2}</li>
                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2"/> {t.inc_3}</li>
                        <li className="flex items-center"><CheckCircle className="w-4 h-4 text-green-500 mr-2"/> {t.inc_4}</li>
                     </ul>
                  </div>
                  <div className="bg-red-700 text-white p-6 rounded-2xl shadow-lg text-center">
                     <h4 className="font-bold text-lg mb-2">{t.cta_limited}</h4>
                     <p className="text-xs text-white/90 mb-6">{t.cta_note}</p>
                     <button onClick={() => navigate(['contact'])} className="w-full bg-white text-red-700 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                        {t.cta_btn}
                     </button>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* === PROJECT 3: BRIDGE (3 MONTHS) === */}
        {activeTab === 'bridge' && (
          <div className="animate-fade-in space-y-12">
            <div className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 p-8 rounded-3xl">
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                       <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded">{t.p3_badge}</span>
                       <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{t.p3_title}</h2>
                    </div>
                    <p className="text-slate-600 text-lg">{t.p3_desc}</p>
                  </div>
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                  <h3 className="font-bold text-lg text-slate-900 mb-6">{t.goal_title}</h3>
                  <div className="space-y-6">
                     <div className="flex items-start">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 mr-4 flex-shrink-0 font-bold">A</div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t.goal_a_t}</h4>
                           <p className="text-sm text-slate-600 mt-1">{t.goal_a_d}</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 mr-4 flex-shrink-0 font-bold">B</div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t.goal_b_t}</h4>
                           <p className="text-sm text-slate-600 mt-1">{t.goal_b_d}</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 mr-4 flex-shrink-0 font-bold">C</div>
                        <div>
                           <h4 className="font-bold text-slate-800">{t.goal_c_t}</h4>
                           <p className="text-sm text-slate-600 mt-1">{t.goal_c_d}</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200 flex flex-col justify-between">
                  <div>
                     <h3 className="font-bold text-lg text-slate-900 mb-6">{t.detail_title}</h3>
                     <ul className="space-y-4 text-sm text-slate-600">
                        <li className="flex justify-between border-b border-slate-200 pb-2">
                           <span className="font-bold">{t.detail_time}</span>
                           <span>{t.detail_time_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-200 pb-2">
                           <span className="font-bold">{t.detail_hour}</span>
                           <span>{t.detail_hour_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-200 pb-2">
                           <span className="font-bold">{t.detail_act}</span>
                           <span>{t.detail_act_d}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-200 pb-2">
                           <span className="font-bold">{t.detail_ben}</span>
                           <span>{t.detail_ben_d}</span>
                        </li>
                     </ul>
                  </div>
                  <button onClick={() => navigate(['contact'])} className="mt-8 w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">
                     {t.cta_apply}
                  </button>
               </div>
            </div>
         </div>
        )}

      </div>
    </div>
  );
};
