
import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  Lightbulb, 
  Globe, 
  ArrowRight, 
  Clock,
  Award,
  BookOpen,
  Network,
  Loader2
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { useProgramClick } from '@/hooks/useProgramClick';
import { trpc } from '@/lib/trpc';

interface ElmGraduateSchoolViewProps {
  onNavigate?: (path: string[]) => void;
}

export const ElmGraduateSchoolView: React.FC<ElmGraduateSchoolViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'ELM Graduate School',
      title: 'ELM 研究生院',
      subtitle: '专为渴望突破职业瓶颈、追求卓越领导力的专业人士打造的高等教育殿堂。',
      btn_consult: '预约课程咨询',
      btn_list: '查看课程列表',
      phil_title: '重新定义商业教育',
      phil_desc: '在 ELM，我们不仅传授知识，更重塑思维。我们的教育理念建立在三大核心支柱之上：',
      core_e: '创业精神 (Entrepreneurship)',
      core_e_d: '无论您是创办新企业还是在现有组织内部推动革新，我们培养您识别机遇、承担风险及从零到一的创造能力。',
      core_l: '领导力 (Leadership)',
      core_l_d: '超越职权的管理。我们关注如何通过愿景感召、情商管理与战略决策，在复杂多变的环境中引领团队走向胜利。',
      core_m: '管理艺术 (Management)',
      core_m_d: '掌握现代商业运作的底层逻辑。从财务分析、运营优化到人力资本，构建扎实的系统化管理方法论。',
      adv_badge: 'The ELM Advantage',
      adv_title: '为在职精英量身定制的进阶之路',
      adv_1_t: '灵活的学习模式', adv_1_d: '课程主要安排在周末或工作日晚间，部分课程支持混合式学习 (Hybrid Learning)，确保工作与学业两不误。',
      adv_2_t: '强大的精英人脉', adv_2_d: '您的同学是来自各行各业的中高层管理者。ELM 校友会定期举办高端论坛与社交晚宴，助您拓展商业网络。',
      adv_3_t: 'APEL 经验认证通道', adv_3_d: '没有相关本科学历？不用担心。通过 APEL.A 认证，我们可以评估您的工作经验，作为硕士入学的资格证明。',
      adv_global_t: '全球视野', adv_global_d: '我们的课程经常邀请国际客座教授与跨国企业高管分享前沿洞察。',
      cta_title: '您的下一个职业高度，从这里开始',
      cta_desc: '加入 ELM 研究生院，与未来的商业领袖并肩同行。如果您拥有丰富的工作经验但缺乏本科学位，请咨询我们的 APEL.A 入学通道。',
      cta_btn_apply: '立即申请入学',
      cta_btn_apel: '了解 APEL 通道',
    },
    en: {
      badge: 'ELM Graduate School',
      title: 'ELM Graduate School',
      subtitle: 'A premier higher education institution designed for professionals seeking to break career bottlenecks and pursue leadership excellence.',
      btn_consult: 'Book Consultation',
      btn_list: 'View Programmes',
      phil_title: 'Redefining Business Education',
      phil_desc: 'At ELM, we don’t just teach knowledge; we transform mindsets. Our philosophy is built on three core pillars:',
      core_e: 'Entrepreneurship',
      core_e_d: 'Whether launching a new venture or driving innovation within an existing organization, we cultivate your ability to spot opportunities, take risks, and create from zero to one.',
      core_l: 'Leadership',
      core_l_d: 'Management beyond authority. We focus on leading teams to victory in VUCA environments through visionary appeal, emotional intelligence, and strategic decision-making.',
      core_m: 'Management',
      core_m_d: 'Master the underlying logic of modern business operations. Build a solid, systematic management methodology covering finance, operations, and human capital.',
      adv_badge: 'The ELM Advantage',
      adv_title: 'Tailored Progression for Working Professionals',
      adv_1_t: 'Flexible Learning Modes', adv_1_d: 'Classes are mainly scheduled on weekends or weekday evenings. Some courses support Hybrid Learning, ensuring work-study balance.',
      adv_2_t: 'Elite Networking', adv_2_d: 'Your classmates are mid-to-senior managers from various industries. ELM Alumni regularly host high-end forums and dinners to expand your network.',
      adv_3_t: 'APEL Entry Pathway', adv_3_d: 'No relevant Bachelor’s degree? No problem. Through APEL.A certification, we assess your work experience as qualification for Master’s entry.',
      adv_global_t: 'Global Perspective', adv_global_d: 'Our courses frequently invite international visiting professors and multinational executives to share cutting-edge insights.',
      cta_title: 'Your Next Career Height Starts Here',
      cta_desc: 'Join ELM Graduate School and walk alongside future business leaders. If you have extensive experience but lack a Bachelor\'s degree, ask about our APEL.A pathway.',
      cta_btn_apply: 'Apply Now',
      cta_btn_apel: 'Learn About APEL',
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Executive & Premium */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/ELM_cover.webp" 
            alt="Executive Meeting" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-amber-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-300 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-amber-500 pl-6">
              <span className="text-white font-bold">E</span>ntrepreneurship <br/>
              <span className="text-white font-bold">L</span>eadership <br/>
              <span className="text-white font-bold">M</span>anagement
            </p>
            <p className="text-slate-400 text-sm md:text-base mb-10 max-w-2xl">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-amber-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-amber-600 transition-all shadow-xl shadow-amber-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_list}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Philosophy & Vision */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.phil_title}</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-lg">
               {t.phil_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Lightbulb className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.core_e}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.core_e_d}
               </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Users className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.core_l}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.core_l_d}
               </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2">
               <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center mb-6 text-slate-700 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                  <Briefcase className="w-8 h-8"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.core_m}</h3>
               <p className="text-slate-600 leading-relaxed">
                  {t.core_m_d}
               </p>
            </div>
         </div>
      </div>

      {/* 3. Why Choose ELM (Features) */}
      <div className="bg-slate-900 py-24 text-white overflow-hidden relative">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/20 blur-[100px] rounded-full"></div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <span className="text-amber-500 font-bold tracking-widest text-xs uppercase mb-2 block">{t.adv_badge}</span>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                     {t.adv_title}
                  </h2>
                  <div className="space-y-6">
                     <div className="flex">
                        <div className="mr-4 mt-1 bg-white/10 p-2 rounded-lg h-fit"><Clock className="w-5 h-5 text-amber-400"/></div>
                        <div>
                           <h4 className="font-bold text-lg mb-2">{t.adv_1_t}</h4>
                           <p className="text-slate-400 text-sm leading-relaxed">
                              {t.adv_1_d}
                           </p>
                        </div>
                     </div>
                     <div className="flex">
                        <div className="mr-4 mt-1 bg-white/10 p-2 rounded-lg h-fit"><Network className="w-5 h-5 text-amber-400"/></div>
                        <div>
                           <h4 className="font-bold text-lg mb-2">{t.adv_2_t}</h4>
                           <p className="text-slate-400 text-sm leading-relaxed">
                              {t.adv_2_d}
                           </p>
                        </div>
                     </div>
                     <div className="flex">
                        <div className="mr-4 mt-1 bg-white/10 p-2 rounded-lg h-fit"><Award className="w-5 h-5 text-amber-400"/></div>
                        <div>
                           <h4 className="font-bold text-lg mb-2">{t.adv_3_t}</h4>
                           <p className="text-slate-400 text-sm leading-relaxed">
                              {t.adv_3_d}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-amber-500 to-amber-700 rounded-2xl transform rotate-3 opacity-50"></div>
                  <img src="https://images.help-education.com/helppage/academy/ELM-lounge.webp" alt="Networking" className="relative rounded-2xl shadow-2xl border border-white/10 w-full object-cover h-[400px]"/>
                  <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-6 rounded-xl shadow-xl max-w-xs">
                     <div className="flex items-center mb-2">
                        <Globe className="w-5 h-5 text-amber-600 mr-2"/>
                        <span className="font-bold text-sm">{t.adv_global_t}</span>
                     </div>
                     <p className="text-xs text-slate-500">
                        {t.adv_global_d}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS (All Postgraduate) */}
      <GraduateSchoolProgramList language={language} />

      {/* 5. CTA Section */}
      <div className="bg-amber-50 py-20 border-t border-amber-100">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.cta_title}</h2>
            <p className="text-slate-600 mb-10 text-lg max-w-2xl mx-auto">
               {t.cta_desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <button onClick={() => navigate(['contact'])} className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-slate-800 transition-all">
                  {t.cta_btn_apply}
               </button>
               <button onClick={() => navigate(['academics', 'apel-q'])} className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-full font-bold hover:border-amber-500 hover:text-amber-600 transition-all">
                  {t.cta_btn_apel}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};

/** Inline dynamic programme list for ELM Graduate School - shows ALL postgraduate programs across faculties */
const GraduateSchoolProgramList: React.FC<{ language: string }> = ({ language }) => {
  const [activeTab, setActiveTab] = useState<'master' | 'research' | 'phd'>('master');
  const { handleProgramClick } = useProgramClick();
  const { data: allPrograms, isLoading } = trpc.programs.listAll.useQuery();

  // Filter for all postgraduate programs (master, research, phd subtypes)
  const postgraduatePrograms = (allPrograms || []).filter(p => {
    const subType = p.subType || '';
    return ['master', 'research', 'phd'].includes(subType);
  });

  const programsByTab = (subType: string) =>
    postgraduatePrograms.filter(p => p.subType === subType);

  const currentPrograms = programsByTab(activeTab);

  const tabs = [
    { key: 'master' as const, labelZh: '授课型硕士 (Coursework)', labelEn: 'Coursework' },
    { key: 'research' as const, labelZh: '研究型硕士 (Research)', labelEn: 'Research' },
    { key: 'phd' as const, labelZh: '博士学位 (Doctorate)', labelEn: 'Doctorate' },
  ];

  const title = language === 'zh' ? '研究生课程体系' : 'Postgraduate Programmes';
  const desc = language === 'zh'
    ? '无论您寻求职业晋升、转型还是学术深造，我们都有适合您的路径。'
    : 'Whether you seek career advancement, transition, or academic depth, we have the right path for you.';

  return (
    <div id="programmes" className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row-reverse justify-between items-end mb-12">
        <div className="md:text-right">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{title}</h2>
          <p className="text-slate-500 text-lg max-w-xl ml-auto">{desc}</p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-xl mt-6 md:mt-0 flex-wrap gap-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-6 py-3 rounded-lg text-sm font-bold transition-all flex-grow md:flex-grow-0 ${
                activeTab === tab.key
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200'
              }`}
            >
              {language === 'zh' ? tab.labelZh : tab.labelEn}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : currentPrograms.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          {language === 'zh' ? '暂无课程' : 'No programmes available'}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {currentPrograms.map(prog => {
            const name = language === 'zh' ? prog.name : (prog.nameEn || prog.name);
            const nameSecondary = language === 'zh' ? (prog.nameEn || '') : '';
            const tags = language === 'zh'
              ? (prog.tags ? JSON.parse(prog.tags) : [])
              : (prog.tagsEn ? JSON.parse(prog.tagsEn) : (prog.tags ? JSON.parse(prog.tags) : []));
            const progDesc = language === 'zh' ? (prog.description || '') : (prog.descriptionEn || prog.description || '');

            return (
              <div
                key={prog.id}
                className="bg-white border border-slate-100 rounded-xl p-6 hover:shadow-lg hover:border-amber-400/30 transition-all group cursor-pointer"
                onClick={() => handleProgramClick(prog.nameEn || prog.name, prog.name)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-slate-50 rounded-lg text-slate-500 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-lg text-help-dark mb-1">{name}</h3>
                {nameSecondary && (
                  <p className="text-xs text-slate-500 font-medium mb-2">{nameSecondary}</p>
                )}
                {progDesc && (
                  <p className="text-sm text-slate-600 leading-relaxed mb-3 line-clamp-2">{progDesc}</p>
                )}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag: string, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="text-[10px] bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
