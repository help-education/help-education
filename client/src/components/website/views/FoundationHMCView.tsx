
import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Zap, 
  Globe, 
  ArrowRight, 
  CheckCircle, 
  Smile, 
  Target, 
  Microscope, 
  PenTool, 
  GraduationCap, 
  Compass
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface FoundationHMCViewProps {
  onNavigate?: (path: string[]) => void;
}

export const FoundationHMCView: React.FC<FoundationHMCViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'arts' | 'science'>('arts');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'HELP Matriculation Centre (HMC)',
      title: '精英大学预科中心',
      subtitle: <>不仅是通往学位的桥梁，更是您<span className="font-bold text-teal-300">大学生活的试飞场</span>。<br className="hidden md:block"/>在这里，重新定义学习，探索无限潜能。</>,
      btn_assess: '预约入学评估',
      btn_explore: '探索文理科课程',
      intro_title: '从高中到大学，',
      intro_title_hl: '我们需要一个平稳的着陆',
      intro_desc_1: '精英大学预科中心 (HMC) 被誉为马来西亚乃至亚太地区最卓越的大学预科提供者之一。我们不仅传授知识，更专注于帮助学生完成从“被动接受”到“主动探索”的学习模式转变。',
      intro_desc_2: '我们的课程获得了马来西亚学术资格鉴定机构 (MQA) 的全面认证，并被全球众多顶尖大学（包括澳大利亚、英国、新西兰及爱尔兰的高校）广泛认可作为本科入学资格。',
      feat_1_t: '严谨的学术标准', feat_1_d: '课程深度与广度对标国际标准 (A-Level/IB)，确保无缝衔接本科课程。',
      feat_2_t: '全人教育理念', feat_2_d: '不仅关注考试成绩，更通过社团活动培养领导力、沟通力与团队协作精神。',
      why_title: '为什么选择 HMC?',
      why_1_t: '全球升学跳板', why_1_d: '除直升精英大学本科外，HMC 证书受昆士兰大学 (UQ)、澳洲国立大学 (ANU)、利兹大学等百强名校认可。',
      why_2_t: '强大的导师支持', why_2_d: '每位学生都配有学术导师。我们特设的“Pastoral Care”体系关注学生的心理健康与生活适应，尤其是国际学生。',
      why_3_t: '丰富的校园生活', why_3_d: '从 HMC 学生会到各类才艺比赛，我们鼓励学生走出课堂，在丰富多彩的活动中发现自我，建立自信。',
      prog_title: '预科课程设置',
      prog_desc: '为期1年（3个学期），为您进入理想的本科专业打下坚实基础。',
      tab_arts: '文科预科 (Arts)',
      tab_science: '理科预科 (Science)',
      arts_t: '文科预科', arts_d: '专为旨在攻读商业、法律、传媒、教育、心理学（文科方向）、IT 及旅游管理等学位的学生设计。课程注重培养语言表达、逻辑分析与批判性思维能力。',
      sci_t: '理科预科', sci_d: '通往工程、药剂学、生物医学、计算机科学、数据分析及心理学（理科方向）的坚实基石。课程强调科学原理的掌握与实验室操作能力。',
      core_subjects: '核心科目举例',
      path_title: '您的升学路线图',
      path_step1: '至少 5 科优等 (Credits)',
      path_step2: '1年制 (文科 / 理科)',
      path_step3: '精英大学 或 海外名校',
      cta_title: '这就是梦想起航的地方',
      cta_desc: '加入 HMC 大家庭，让我们为您的高等教育之旅保驾护航。',
      cta_btn_apply: '立即申请入学',
      cta_btn_req: '查看入学要求',
      pathway: '衔接方向',
      arts_path: '商科, 法律, 传媒, 心理学, 教育, IT',
      sci_path: '工程, 药剂, 生物医学, 计算机科学, 数据分析',
      sub_arts: ['Academic English', 'Critical Thinking', 'Introduction to Business', 'Psychology for Life', 'Communication Studies', 'Legal Studies'],
      sub_sci: ['Biology / Physics', 'Chemistry', 'Mathematics (Calculus)', 'Engineering Maths', 'Computer Science', 'Academic English']
    },
    en: {
      badge: 'HELP Matriculation Centre (HMC)',
      title: 'HELP Matriculation Centre (HMC)',
      subtitle: <>More than a bridge to a degree, it is the <span className="font-bold text-teal-300">proving ground</span> for your university life.<br className="hidden md:block"/>Here, redefine learning and explore infinite potential.</>,
      btn_assess: 'Book Assessment',
      btn_explore: 'Explore Arts & Science',
      intro_title: 'From High School to University, ',
      intro_title_hl: 'You Need a Soft Landing',
      intro_desc_1: 'HELP Matriculation Centre (HMC) is recognized as one of the premier pre-university providers in Malaysia and the Asia-Pacific. We focus not just on knowledge transfer, but on helping students transition from passive learning to active exploration.',
      intro_desc_2: 'Our programmes are fully accredited by MQA and widely recognized by top universities globally (including UK, Australia, NZ, and Ireland) as a qualification for undergraduate entry.',
      feat_1_t: 'Rigorous Academic Standards', feat_1_d: 'Benchmarked against international standards (A-Level/IB) to ensure seamless transition to degree studies.',
      feat_2_t: 'Holistic Education Philosophy', feat_2_d: 'Focusing on leadership, communication, and teamwork through extracurriculars, not just exam results.',
      why_title: 'Why Choose HMC?',
      why_1_t: 'Global University Pathway', why_1_d: 'Accepted by top 100 universities like UQ, ANU, and Leeds, in addition to direct entry into HELP University degrees.',
      why_2_t: 'Strong Mentorship Support', why_2_d: 'Every student gets an academic advisor. Our Pastoral Care system focuses on mental well-being and adaptation, especially for international students.',
      why_3_t: 'Vibrant Campus Life', why_3_d: 'From HMC Student Council to talent shows, we encourage students to step out of the classroom and discover themselves.',
      prog_title: 'Foundation Programmes',
      prog_desc: 'A 1-year (3-semester) programme laying a solid foundation for your ideal undergraduate degree.',
      tab_arts: 'Foundation in Arts',
      tab_science: 'Foundation in Science',
      arts_t: 'Foundation in Arts', arts_d: 'Designed for degrees in Business, Law, Communication, Education, Psychology (Arts stream), IT, and Tourism. Focuses on language expression, logic, and critical thinking.',
      sci_t: 'Foundation in Science', sci_d: 'The bedrock for Engineering, Pharmacy, Biomedicine, CS, Data Analytics, and Psychology (Science stream). Emphasizes mastery of scientific principles and lab skills.',
      core_subjects: 'Core Subjects Example',
      path_title: 'Your Progression Pathway',
      path_step1: 'Min 5 Credits (SPM/O-Level)',
      path_step2: '1 Year (Arts / Science)',
      path_step3: 'HELP University or Overseas',
      cta_title: 'Where Dreams Take Flight',
      cta_desc: 'Join the HMC family and let us safeguard your higher education journey.',
      cta_btn_apply: 'Apply Now',
      cta_btn_req: 'View Requirements',
      pathway: 'Progression Pathway',
      arts_path: 'Business, Law, Comm, Psychology, Education, IT',
      sci_path: 'Engineering, Pharmacy, Biomed, CS, Data Analytics',
      sub_arts: ['Academic English', 'Critical Thinking', 'Introduction to Business', 'Psychology for Life', 'Communication Studies', 'Legal Studies'],
      sub_sci: ['Biology / Physics', 'Chemistry', 'Mathematics (Calculus)', 'Engineering Maths', 'Computer Science', 'Academic English']
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Youthful & Vibrant */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/HMC_cover.webp" 
            alt="Happy Students Group" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/80 via-slate-900/50 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-teal-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-teal-50 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-teal-500 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-teal-600 transition-all shadow-xl shadow-teal-500/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_assess} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_explore}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Intro & Philosophy */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
               <div className="relative">
                  <div className="absolute inset-0 bg-teal-100 rounded-[2.5rem] transform -rotate-2 scale-95"></div>
                  <div className="relative grid grid-cols-2 gap-4">
                     <img src="https://images.help-education.com/helppage/academy/HMC_coversation.webp" className="rounded-2xl shadow-lg transform translate-y-8 h-full object-cover" alt="Discussion"/>
                     <img src="https://images.help-education.com/helppage/academy/HMC_activity.webp" className="rounded-2xl shadow-lg h-full object-cover" alt="Study"/>
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs border-l-4 border-teal-500 hidden md:block">
                     <p className="text-slate-600 italic text-sm">
                        "HMC taught me critical thinking, an experience I never had in high school."
                     </p>
                     <div className="mt-3 flex items-center">
                        <div className="w-8 h-8 bg-slate-200 rounded-full mr-3"></div>
                        <div className="text-xs font-bold text-slate-800">Alumni Testimonial</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="order-1 lg:order-2">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                  {t.intro_title}<br/><span className="text-teal-600">{t.intro_title_hl}</span>
               </h2>
               <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
                  <p>
                     {t.intro_desc_1}
                  </p>
                  <p>
                     {t.intro_desc_2}
                  </p>
               </div>
               
               <div className="space-y-4">
                  <div className="flex items-start">
                     <CheckCircle className="w-6 h-6 text-teal-500 mr-3 mt-1 flex-shrink-0"/>
                     <div>
                        <h4 className="font-bold text-slate-900">{t.feat_1_t}</h4>
                        <p className="text-sm text-slate-500">{t.feat_1_d}</p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <CheckCircle className="w-6 h-6 text-teal-500 mr-3 mt-1 flex-shrink-0"/>
                     <div>
                        <h4 className="font-bold text-slate-900">{t.feat_2_t}</h4>
                        <p className="text-sm text-slate-500">{t.feat_2_d}</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Why HMC (Cards) */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-teal-600 font-bold tracking-widest text-xs uppercase mb-2 block">The HMC Difference</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.why_title}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group hover:-translate-y-2">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                     <Globe className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-3">{t.why_1_t}</h3>
                  <p className="text-slate-600 leading-relaxed">
                     {t.why_1_d}
                  </p>
               </div>

               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group hover:-translate-y-2">
                  <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500 transition-colors">
                     <Users className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-3">{t.why_2_t}</h3>
                  <p className="text-slate-600 leading-relaxed">
                     {t.why_2_d}
                  </p>
               </div>

               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group hover:-translate-y-2">
                  <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                     <Zap className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-3">{t.why_3_t}</h3>
                  <p className="text-slate-600 leading-relaxed">
                     {t.why_3_d}
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Programmes Tab Section */}
      <div id="programmes" className="max-w-7xl mx-auto px-4 py-24">
         {/* Updated: Swapped Title/Subtitle and Buttons for Desktop */}
         <div className="flex flex-col md:flex-row-reverse justify-between items-end mb-16">
            <div className="md:text-right">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.prog_title}</h2>
               <p className="text-slate-500 text-lg max-w-xl ml-auto">
                  {t.prog_desc}
               </p>
            </div>
            
            <div className="flex bg-slate-100 p-1 rounded-xl mt-6 md:mt-0">
               <button 
                  onClick={() => setActiveTab('arts')}
                  className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'arts' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  {t.tab_arts}
               </button>
               <button 
                  onClick={() => setActiveTab('science')}
                  className={`px-8 py-3 rounded-lg text-sm font-bold transition-all ${activeTab === 'science' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
               >
                  {t.tab_science}
               </button>
            </div>
         </div>

         <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden animate-fade-in">
            {activeTab === 'arts' ? (
               <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/2">
                     <div className="inline-flex items-center space-x-2 text-teal-600 font-bold mb-4 bg-teal-50 px-3 py-1 rounded-full">
                        <PenTool className="w-4 h-4"/>
                        <span className="uppercase tracking-widest text-xs">Foundation in Arts</span>
                     </div>
                     <h3 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.arts_t}</h3>
                     <p className="text-slate-600 leading-relaxed mb-8">
                        {t.arts_d}
                     </p>
                     
                     <div className="bg-slate-50 p-6 rounded-2xl mb-8">
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-teal-500"/> {t.core_subjects}</h4>
                        <ul className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                           {t.sub_arts.map((sub, i) => (
                              <li key={i} className="flex items-center"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2"></div> {sub}</li>
                           ))}
                        </ul>
                     </div>
                  </div>
                  <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full">
                     <img src="https://images.help-education.com/helppage/academy/hmc_art.jpg" className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-lg" alt="Arts Student"/>
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl flex items-end p-8">
                        <div className="text-white">
                           <p className="font-bold text-lg mb-1">{t.pathway}</p>
                           <p className="text-sm opacity-90">{t.arts_path}</p>
                        </div>
                     </div>
                  </div>
               </div>
            ) : (
               <div className="flex flex-col lg:flex-row gap-12">
                  <div className="lg:w-1/2">
                     <div className="inline-flex items-center space-x-2 text-blue-600 font-bold mb-4 bg-blue-50 px-3 py-1 rounded-full">
                        <Microscope className="w-4 h-4"/>
                        <span className="uppercase tracking-widest text-xs">Foundation in Science</span>
                     </div>
                     <h3 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.sci_t}</h3>
                     <p className="text-slate-600 leading-relaxed mb-8">
                        {t.sci_d}
                     </p>
                     
                     <div className="bg-slate-50 p-6 rounded-2xl mb-8">
                        <h4 className="font-bold text-slate-900 mb-4 flex items-center"><Target className="w-5 h-5 mr-2 text-blue-500"/> {t.core_subjects}</h4>
                        <ul className="grid grid-cols-2 gap-3 text-sm text-slate-600">
                           {t.sub_sci.map((sub, i) => (
                              <li key={i} className="flex items-center"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div> {sub}</li>
                           ))}
                        </ul>
                     </div>
                  </div>
                  <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full">
                     <img src="https://images.help-education.com/helppage/academy/hmc_science.jpg" className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-lg" alt="Science Student"/>
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl flex items-end p-8">
                        <div className="text-white">
                           <p className="font-bold text-lg mb-1">{t.pathway}</p>
                           <p className="text-sm opacity-90">{t.sci_path}</p>
                        </div>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* 5. Pathway Diagram (Simplified) */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/academy/hmc_map.jpg" className="w-full h-full object-cover" alt="Pathway"/>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900 via-teal-900/80 to-slate-900/70"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-12">{t.path_title}</h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 max-w-4xl mx-auto">
               <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20 w-full md:w-auto flex-1">
                  <div className="text-3xl font-bold mb-2 text-teal-400">01</div>
                  <h4 className="font-bold text-lg mb-2">SPM / O-Level</h4>
                  <p className="text-sm text-slate-300">{t.path_step1}</p>
               </div>
               <ArrowRight className="w-8 h-8 text-teal-400 rotate-90 md:rotate-0"/>
               <div className="bg-teal-600 p-6 rounded-2xl shadow-xl w-full md:w-auto flex-1 transform scale-105 border-2 border-teal-400">
                  <div className="text-3xl font-bold mb-2 text-white">02</div>
                  <h4 className="font-bold text-lg mb-2">HMC Foundation</h4>
                  <p className="text-sm text-teal-100">{t.path_step2}</p>
               </div>
               <ArrowRight className="w-8 h-8 text-teal-400 rotate-90 md:rotate-0"/>
               <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/20 w-full md:w-auto flex-1">
                  <div className="text-3xl font-bold mb-2 text-teal-400">03</div>
                  <h4 className="font-bold text-lg mb-2">Undergraduate</h4>
                  <p className="text-sm text-slate-300">{t.path_step3}</p>
               </div>
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
         <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.cta_title}</h2>
         <p className="text-slate-500 mb-10 text-lg">
            {t.cta_desc}
         </p>
         <div className="flex justify-center gap-4">
            <button onClick={() => navigate(['contact'])} className="bg-teal-500 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-teal-600 transition-all">
               {t.cta_btn_apply}
            </button>
            <button onClick={() => navigate(['admissions'])} className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-full font-bold hover:border-teal-500 hover:text-teal-600 transition-all">
               {t.cta_btn_req}
            </button>
         </div>
      </div>
    </div>
  );
};
