import React, { useState } from 'react';
import { 
  Globe, 
  Plane, 
  TrendingDown, 
  Award, 
  BookOpen, 
  ArrowRight, 
  CheckCircle, 
  MapPin, 
  Landmark, 
  Compass, 
  DollarSign, 
  FileCheck
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface TransferPathwayViewProps {
  onNavigate?: (path: string[]) => void;
}

export const TransferPathwayView: React.FC<TransferPathwayViewProps> = ({ onNavigate }) => {
  const [activeRegion, setActiveRegion] = useState<'uk' | 'aus' | 'others'>('uk');
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/internal/australia.webp');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Global Credit Transfer Pathway',
      title: '名校跳板精英计划',
      subtitle: <>在马来西亚起跑，在世界顶尖名校冲线。<br/>以 <span className="text-white font-bold">1/3 的费用</span>，获取英美澳加 <span className="text-white font-bold">QS百强名校</span> 学位。</>,
      btn_assess: '免费评估转学分',
      btn_model: '了解 1+2 / 2+1 模式',
      why_title: '为什么选择“曲线救国”？',
      why_desc: '直接申请英澳等国名校竞争激烈且费用高昂。通过精英大学的学分转移课程，您可以更稳健、更经济地达成目标。',
      why_1_t: '节省巨额费用', why_1_d: '前1-2年在马来西亚就读，学费与生活费仅为英澳等国的 1/3。整体留学成本可降低 40% - 60%。',
      why_2_t: '相同名校学位', why_2_d: '最终学位证书由海外合作大学颁发（如澳洲昆士兰大学），与该校全程就读学生所获证书完全一致，无任何区别。',
      why_3_t: '平稳过渡适应', why_3_d: '在国内周边国家（马来西亚）先适应全英文教学模式与西方教育体系，再前往更远的欧美国家，降低留学“休克”风险。',
      map_badge: 'Flexible Pathways',
      map_title: '您的升学路线图',
      mod_1_2: '1+2 模式',
      mod_1_2_time: '1年 马来西亚 + 2年 海外',
      mod_1_2_d: '适合人群：希望尽快体验欧美留学生活，家庭预算相对充足，或者目标院校只接受大一学分转移的学生。',
      mod_2_1: '2+1 模式',
      mod_2_1_time: '2年 马来西亚 + 1年 海外',
      mod_2_1_d: '适合人群：追求极致性价比，希望在出国前打下更扎实学术基础，或通过 2 年成绩冲刺更好学校的学生。',
      note: '* 具体模式取决于专业及目标大学的学分认可政策。通常采用学分转移模式 (ADP)。',
      partner_title: '全球百强名校合作伙伴',
      partner_uk: '英国 (UK)',
      partner_aus: '澳大利亚 (Australia)',
      partner_other: '其他地区',
      cost_title: '留学费用对比 (3年本科学位)',
      cost_a_t: '全程海外 (3年)',
      cost_a_p: '~ RMB 120万+',
      cost_b_t: '精英大学 2+1 模式',
      cost_b_p: '~ RMB 60万',
      cost_b_save: '省下 ~50%',
      cost_total: '预估总花费',
      cost_label_my: '两年 精英大学',
      cost_label_os: '一年 海外',
      cost_note: '* 费用仅供参考，包含学费与基本生活费。具体视汇率、国家及个人消费习惯原则上视。',
      support_title: '全程护航，直至入学',
      support_desc: '精英大学设有专门的学分转移辅导中心 (University Placement Centre)。我们不仅提供名单，更提供从入学第一天开始的战略规划。',
      sup_list: ['一对一选校与选课指导', '协助审核申请文书 (PS/CV)', '海外大学招生官到校面试', '签证与住宿申请协助'],
      case_title: '成功案例库',
      cta_btn: '预约升学顾问'
    },
    en: {
      badge: 'Global Credit Transfer Pathway',
      title: 'Global University Transfer Pathway',
      subtitle: <>Start in Malaysia, finish at world-class universities.<br/>Earn a <span className="text-white font-bold">QS Top 100 Degree</span> at <span className="text-white font-bold">1/3 of the cost</span>.</>,
      btn_assess: 'Free Assessment',
      btn_model: 'Explore 1+2 / 2+1 Models',
      why_title: 'Why Choose This Pathway?',
      why_desc: 'Direct application to top UK/Aus unis is competitive and costly. HELP\'s credit transfer program offers a steady and economical route.',
      why_1_t: 'Huge Cost Savings', why_1_d: 'Study 1-2 years in Malaysia with 1/3 the cost of UK/Aus. Reduce total study abroad expenses by 40% - 60%.',
      why_2_t: 'Same Top Degree', why_2_d: 'The final degree is awarded by the partner university (e.g., UQ), identical to students who studied there for the full duration.',
      why_3_t: 'Smooth Transition', why_3_d: 'Adapt to English instruction and Western education in Malaysia first, reducing culture shock before moving to further Western countries.',
      map_badge: 'Flexible Pathways',
      map_title: 'Your Progression Roadmap',
      mod_1_2: '1+2 Model',
      mod_1_2_time: '1 Year Malaysia + 2 Years Overseas',
      mod_1_2_d: 'Ideal for: Students wanting earlier overseas exposure, with sufficient budget, or targeting unis accepting Year 1 transfer only.',
      mod_2_1: '2+1 Model',
      mod_2_1_time: '2 Years Malaysia + 1 Year Overseas',
      mod_2_1_d: 'Ideal for: Maximum cost efficiency, building a solid academic foundation locally, or boosting grades for better uni offers.',
      note: '* Specific models depend on the major and partner university policies. Usually via ADP (American Degree Program) or Credit Transfer.',
      partner_title: 'Global Top 100 Partners',
      partner_uk: 'United Kingdom (UK)',
      partner_aus: 'Australia',
      partner_other: 'Others',
      cost_title: 'Cost Comparison (3-Year Degree)',
      cost_a_t: 'Full Overseas (3 Years)',
      cost_a_p: 'Est. Total ~ RMB 1.2M+',
      cost_b_t: 'HELP 2+1 Model',
      cost_b_p: 'Est. Total ~ RMB 600k',
      cost_b_save: 'Save ~50%',
      cost_total: 'Total Est.',
      cost_label_my: '2 Yrs HELP',
      cost_label_os: '1 Yr Overseas',
      cost_note: '* Fees are estimates including tuition and basic living costs. Subject to exchange rates and lifestyle.',
      support_title: 'Full Support Until Enrollment',
      support_desc: 'HELP has a dedicated University Placement Centre (SPC). We provide strategic planning from day one, not just a list of universities.',
      sup_list: ['1-on-1 University Selection', 'Application Essay (PS/CV) Review', 'On-campus Interviews by Uni Reps', 'Visa & Accommodation Assistance'],
      case_title: 'Success Stories',
      cta_btn: 'Book Consultation'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Global Ambition */}
      <div className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Global Education Start" 
            className="w-full h-full object-cover opacity-60"
            onError={() => setBgImage('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920')}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/shattered-island.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-indigo-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-indigo-100 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-indigo-500 pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-indigo-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-indigo-600 transition-all shadow-xl shadow-indigo-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_assess} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('models')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_model}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Value Proposition (Why Transfer) */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.why_title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
               {t.why_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 text-green-600 shadow-sm group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <TrendingDown className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.why_1_t}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.why_1_d}
               </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 text-indigo-600 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Landmark className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.why_2_t}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.why_2_d}
               </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 text-amber-500 shadow-sm group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <Compass className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.why_3_t}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.why_3_d}
               </p>
            </div>
         </div>
      </div>

      {/* 3. Transfer Models (Visual) */}
      <div id="models" className="bg-indigo-950 text-white py-24 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
               <span className="text-indigo-400 font-bold tracking-widest text-xs uppercase mb-2 block">{t.map_badge}</span>
               <h2 className="text-3xl md:text-5xl font-serif font-bold">{t.map_title}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
               {/* 1+2 Model */}
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-8">
                     <div className="bg-indigo-50 text-white font-bold px-4 py-1 rounded-full text-sm">{t.mod_1_2}</div>
                     <Plane className="text-indigo-300 w-6 h-6"/>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                     <div className="flex-1 bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                        <div className="text-2xl font-bold text-white mb-1">{language === 'zh' ? '1年' : '1 Yr'}</div>
                        <div className="text-xs text-slate-400">{language === 'zh' ? '马来西亚（精英大学）' : 'Malaysia (HELP)'}</div>
                     </div>
                     <ArrowRight className="text-indigo-400 w-6 h-6"/>
                     <div className="flex-[2] bg-indigo-600 rounded-xl p-4 text-center shadow-lg shadow-indigo-900/50">
                        <div className="text-2xl font-bold text-white mb-1">{language === 'zh' ? '2年' : '2 Yrs'}</div>
                        <div className="text-xs text-indigo-200">{language === 'zh' ? '英澳百强高校' : 'UK/Aus (Partner)'}</div>
                     </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{t.mod_1_2_time}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                     {t.mod_1_2_d}
                  </p>
               </div>

               {/* 2+1 Model */}
               <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:bg-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-8">
                     <div className="bg-emerald-50 text-white font-bold px-4 py-1 rounded-full text-sm">{t.mod_2_1}</div>
                     <Plane className="text-emerald-300 w-6 h-6"/>
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                     <div className="flex-[2] bg-slate-800 rounded-xl p-4 text-center border border-slate-700">
                        <div className="text-2xl font-bold text-white mb-1">{language === 'zh' ? '2年' : '2 Yrs'}</div>
                        <div className="text-xs text-slate-400">{language === 'zh' ? '马来西亚（精英大学）' : 'Malaysia (HELP)'}</div>
                     </div>
                     <ArrowRight className="text-emerald-400 w-6 h-6"/>
                     <div className="flex-1 bg-emerald-600 rounded-xl p-4 text-center shadow-lg shadow-emerald-900/50">
                        <div className="text-2xl font-bold text-white mb-1">{language === 'zh' ? '1年' : '1 Yr'}</div>
                        <div className="text-xs text-emerald-100">{language === 'zh' ? '英澳百强高校' : 'UK/Aus (Partner)'}</div>
                     </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{t.mod_2_1_time}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                     {t.mod_2_1_d}
                  </p>
               </div>
            </div>
            
            <div className="mt-12 text-center">
               <p className="text-sm text-slate-400 italic">{t.note}</p>
            </div>
         </div>
      </div>

      {/* 4. Partner Universities */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.partner_title}</h2>
            <div className="flex justify-center gap-2 flex-wrap">
               <button 
                  onClick={() => setActiveRegion('uk')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeRegion === 'uk' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-600'}`}
               >
                  {t.partner_uk}
               </button>
               <button 
                  onClick={() => setActiveRegion('aus')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeRegion === 'aus' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-600'}`}
               >
                  {t.partner_aus}
               </button>
               <button 
                  onClick={() => setActiveRegion('others')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${activeRegion === 'others' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-600'}`}
               >
                  {t.partner_other}
               </button>
            </div>
         </div>

         <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 min-h-[300px]">
            {activeRegion === 'uk' && (
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
                  {[
                     { name: '布里斯托大学\n(University of Bristol)', ranking: language === 'zh' ? 'QS世界前60' : 'QS Top 60' },
                     { name: '利兹大学\n(University of Leeds)', ranking: language === 'zh' ? 'QS世界前80' : 'QS Top 80' },
                     { name: '谢菲尔德大学\n(University of Sheffield)', ranking: language === 'zh' ? '罗素大学集团成员' : 'Russell Group' },
                     { name: '卡迪夫大学\n(Cardiff University)', ranking: language === 'zh' ? '罗素大学集团成员' : 'Russell Group' },
                     { name: '利物浦大学\n(University of Liverpool)', ranking: language === 'zh' ? '罗素大学集团成员' : 'Russell Group' },
                     { name: '萨塞克斯大学\n(University of Sussex)', ranking: language === 'zh' ? '发展学专业全球第1' : 'Development Studies #1' },
                     { name: '贝尔法斯特女王大学\n(Queen’s University Belfast)', ranking: language === 'zh' ? '罗素大学集团成员' : 'Russell Group' },
                     { name: '埃塞克斯大学\n(University of Essex)', ranking: language === 'zh' ? '顶尖社会科学' : 'Social Science Top' }
                  ].map((uni, i) => (
                     <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-blue-800 font-bold text-xs">UK</div>
                        <h4 className="font-bold text-slate-900 mb-1 text-sm whitespace-pre-line">{uni.name}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded inline-block mt-2">{uni.ranking}</span>
                     </div>
                  ))}
               </div>
            )}

            {activeRegion === 'aus' && (
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
                  {[
                     { name: '昆士兰大学\n(The University of Queensland)', ranking: language === 'zh' ? '澳洲八大 (QS世界前50)' : 'Go8 (QS Top 50)' },
                     { name: '墨尔本大学\n(The University of Melbourne)', ranking: language === 'zh' ? '澳洲八大 (澳洲排名第1)' : 'Go8 (No.1 in Aus)' },
                     { name: '新南威尔士大学\n(UNSW Sydney)', ranking: language === 'zh' ? '澳洲八大 (QS世界前50)' : 'Go8 (QS Top 50)' },
                     { name: '澳洲国立大学\n(Australian National University)', ranking: language === 'zh' ? '澳洲八大成员' : 'Go8' },
                     { name: '麦考瑞大学\n(Macquarie University)', ranking: language === 'zh' ? '全球前1%名校' : 'Top 1% Worldwide' },
                     { name: '悉尼科技大学\n(UTS)', ranking: language === 'zh' ? '顶尖年轻大学' : 'Top Young Uni' },
                     { name: '格里菲斯大学\n(Griffith University)', ranking: language === 'zh' ? '旅游管理全澳前5' : 'Tourism Top 5' },
                     { name: '南澳大学\n(University of South Australia)', ranking: language === 'zh' ? '顶尖商学院认证' : 'Business Top Tier' }
                  ].map((uni, i) => (
                     <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-amber-100 rounded-full mx-auto mb-4 flex items-center justify-center text-amber-800 font-bold text-xs">AUS</div>
                        <h4 className="font-bold text-slate-900 mb-1 text-sm whitespace-pre-line">{uni.name}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded inline-block mt-2">{uni.ranking}</span>
                     </div>
                  ))}
               </div>
            )}

            {activeRegion === 'others' && (
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in">
                  {[
                     { name: '滑铁卢大学\n(University of Waterloo)', country: 'Canada' },
                     { name: '阿尔伯塔大学\n(University of Alberta)', country: 'Canada' },
                     { name: '奥塔哥大学\n(University of Otago)', country: 'New Zealand' },
                     { name: '都柏林商学院\n(Dublin Business School)', country: 'Ireland' },
                  ].map((uni, i) => (
                     <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-all">
                        <div className="w-12 h-12 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center text-red-800 font-bold text-xs">{uni.country.substring(0,3).toUpperCase()}</div>
                        <h4 className="font-bold text-slate-900 mb-1 text-sm whitespace-pre-line">{uni.name}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded inline-block mt-2">{uni.country}</span>
                     </div>
                  ))}
               </div>
            )}
         </div>
      </div>

      {/* 5. Cost Comparison Calculator Visual */}
      <div className="bg-indigo-50 py-24 border-y border-indigo-100">
         <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-indigo-900 mb-12">{t.cost_title}</h2>
            
            <div className="flex flex-col md:flex-row gap-8 items-end justify-center">
               {/* Option A: Direct */}
               <div className="w-full md:w-1/3 bg-white rounded-2xl p-6 shadow-sm border border-slate-200 opacity-70 scale-95">
                  <h4 className="text-center font-bold text-slate-500 mb-4">{t.cost_a_t}</h4>
                  <div className="space-y-2 mb-6">
                     <div className="h-4 bg-slate-200 rounded w-full"></div>
                     <div className="h-4 bg-slate-200 rounded w-full"></div>
                     <div className="h-4 bg-slate-200 rounded w-full"></div>
                  </div>
                  <div className="text-center pt-4 border-t border-slate-100">
                     <p className="text-xs text-slate-400 font-bold uppercase">{t.cost_total}</p>
                     <p className="text-2xl font-bold text-slate-600">{t.cost_a_p}</p>
                  </div>
               </div>

               {/* Option B: HELP Pathway */}
               <div className="w-full md:w-1/3 bg-white rounded-2xl p-8 shadow-2xl border-t-8 border-indigo-600 relative z-10 transform md:-translate-y-4">
                  <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">{t.cost_b_save}</div>
                  <h4 className="text-center font-bold text-indigo-900 text-xl mb-6">{t.cost_b_t}</h4>
                  <div className="space-y-4 mb-8">
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">{t.cost_label_my}</span>
                        <span className="font-bold text-slate-800">~200k</span>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">{t.cost_label_os}</span>
                        <span className="font-bold text-slate-800">~400k</span>
                     </div>
                  </div>
                  <div className="text-center pt-6 border-t border-slate-100">
                     <p className="text-xs text-indigo-400 font-bold uppercase">{t.cost_total}</p>
                     <p className="text-4xl font-black text-indigo-700">{t.cost_b_p}</p>
                  </div>
               </div>
            </div>
            <p className="text-center text-xs text-indigo-400 mt-8">{t.cost_note}</p>
         </div>
      </div>

      {/* 6. Support Service */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="relative bg-slate-900 rounded-[3rem] text-white overflow-hidden p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
            {/* Image Background */}
            <div className="absolute inset-0">
               <img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Student Success"/>
               <div className="absolute inset-0 bg-slate-900/90 transition-colors"></div>
            </div>
            
            <div className="relative z-10 w-full flex flex-col md:flex-row gap-12 items-center">
               <div className="md:w-1/2">
                  <h3 className="text-3xl font-serif font-bold mb-6">{t.support_title}</h3>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8">
                     {t.support_desc}
                  </p>
                  <ul className="space-y-4">
                     {t.sup_list.map((item, i) => (
                        <li key={i} className="flex items-center"><CheckCircle className="w-5 h-5 text-indigo-400 mr-3"/> {item}</li>
                     ))}
                  </ul>
               </div>
               <div className="md:w-1/2 bg-white/10 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                  <h4 className="font-bold text-xl mb-6 flex items-center"><FileCheck className="w-6 h-6 mr-3"/> {t.case_title}</h4>
                  <div className="space-y-4">
                     <div className="bg-slate-800 p-4 rounded-xl flex items-center">
                        <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center font-bold mr-4">L</div>
                        <div>
                           <p className="text-sm font-bold">Li M.Y.</p>
                           <p className="text-xs text-slate-400">HELP (2yrs) - UQ (1yr)</p>
                        </div>
                     </div>
                     <div className="bg-slate-800 p-4 rounded-xl flex items-center">
                        <div className="w-10 h-10 rounded-full bg-slate-600 flex items-center justify-center font-bold mr-4">W</div>
                        <div>
                           <p className="text-sm font-bold">Wang J.</p>
                           <p className="text-xs text-slate-400">HELP (1.5yrs) - Melbourne (1.5yrs)</p>
                        </div>
                     </div>
                  </div>
                  <button onClick={() => navigate(['contact'])} className="w-full mt-6 bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-indigo-500 hover:text-white transition-colors">
                     {t.cta_btn}
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};