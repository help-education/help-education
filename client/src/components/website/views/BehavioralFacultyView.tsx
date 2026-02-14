
import React from 'react';
import { 
  Brain, 
  Heart, 
  Users, 
  Activity, 
  ArrowRight, 
  Microscope,
  Smile,
  MessageCircle,
  Globe,
  Briefcase
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface BehavioralFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const BehavioralFacultyView: React.FC<BehavioralFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Faculty of Behavioral Sciences',
      title: '行为科学学院 (心理学)',
      subtitle: <>探索人类心智的奥秘，<br className="hidden md:block"/>被誉为 <span className="text-teal-400 font-bold border-b border-teal-400/30">“亚洲心理学的摇篮”</span>。</>,
      btn_consult: '预约入学咨询',
      btn_explore: '探索课程体系',
      intro_title: '全马规模最大、',
      intro_hl: '历史最悠久的私立心理学系',
      intro_p1: '精英大学行为科学学院成立于1993年，是马来西亚乃至东南亚心理学教育的先驱。我们拥有由50多名专职讲师组成的庞大师资团队，其中包含多位临床心理学家、辅导学家及行业顾问。',
      intro_p2: '我们的课程获得了英国心理学会 (BPS) 的认证（特定学位），并与全球数十所顶尖大学建立了学分转移合作。在这里，你不仅能获得扎实的学术训练，更能通过丰富的实践机会，为未来的职业生涯打下坚实基础。',
      stat_student: '在校学生',
      stat_staff: '专职教员',
      stat_partner: '合作院校',
      quote_t: '不仅是学习，更是成长',
      quote_d: '"心理学不仅仅是一门学科，它是一种理解世界和自我的方式。我们培养具备同理心、批判性思维与科学素养的未来领袖。"',
      why_badge: 'Why HELP Psychology?',
      why_title: '学院核心优势',
      adv_1_t: 'CPCS 咨询中心', adv_1_d: '拥有向公众开放的心理咨询服务中心 (CPCS)。硕士生可在督导下进行实操，本科生可参与行政与观察实习。',
      adv_2_t: '顶尖科研设施', adv_2_d: '配备脑电图 (EEG) 实验室、带单向镜的儿童观察室及实验心理学机房，支持高水平的本科与研究生科研项目。',
      adv_3_t: 'PSI 学生活动', adv_3_d: '活跃的心理学学生会 (PSI)，定期举办学术会议、心理健康周及社区服务活动，打造充满活力的同伴支持网络。',
      adv_4_t: '全球名校直通车', adv_4_d: '提供 1+2, 2+1 等灵活的转学分方案，可衔接至澳洲昆士兰大学、墨尔本大学、新西兰奥塔哥大学等全球百强名校。',

      career_title: '心理学毕业生的',
      career_hl: '无限可能',
      career_desc: '心理学不仅仅是通往咨询师的道路。我们培养的批判性思维、数据分析能力与人际洞察力，使毕业生在各行各业都备受青睐。',
      career_btn: '获取就业报告',
      jobs: [
        { label: '临床心理学家', icon: <Activity/> },
        { label: '注册辅导员', icon: <MessageCircle/> },
        { label: '人力资源专家', icon: <Users/> },
        { label: '市场研究分析师', icon: <Microscope/> },
        { label: '特殊教育导师', icon: <Heart/> },
        { label: '企业培训师', icon: <Briefcase/> },
      ],
      fac_title: '一流的教学与实验环境',
      fac_1: 'CPCS 咨询中心', fac_1_d: '专业的个案咨询室与团体辅导室',
      fac_2: 'EEG 脑电实验室', fac_2_d: '探索大脑认知与神经机制',
      fac_3: 'PSI 学生活动中心', fac_3_d: '充满活力的学生交流空间'
    },
    en: {
      badge: 'Faculty of Behavioral Sciences',
      title: 'Faculty of Behavioral Sciences (Psychology)',
      subtitle: <>Exploring the mysteries of the human mind,<br className="hidden md:block"/>recognized as the <span className="text-teal-400 font-bold border-b border-teal-400/30">"Cradle of Psychology in Asia"</span>.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      intro_title: 'Largest and Longest-Established',
      intro_hl: 'Private Psychology Faculty in Malaysia',
      intro_p1: 'Founded in 1993, the Faculty of Behavioral Sciences at HELP University is a pioneer in psychology education in Southeast Asia. We boast a massive team of over 50 full-time lecturers, including clinical psychologists, counselors, and industry consultants.',
      intro_p2: 'Our programs are accredited by the British Psychological Society (BPS) (specific degrees) and offer credit transfer options to dozens of top global universities. Here, you gain rigorous academic training and rich practical opportunities for your future career.',
      stat_student: 'Students',
      stat_staff: 'Full-time Faculty',
      stat_partner: 'Partner Unis',
      quote_t: 'More Than Learning, It\'s Growth',
      quote_d: '"Psychology is not just a subject; it is a way of understanding the world and oneself. We cultivate future leaders with empathy, critical thinking, and scientific literacy."',
      why_badge: 'Why HELP Psychology?',
      why_title: 'Core Strengths',
      adv_1_t: 'CPCS Centre', adv_1_d: 'Features the Centre for Psychological and Counselling Services (CPCS) open to the public. Masters students practice under supervision; undergrads join administrative internships.',
      adv_2_t: 'Top Research Labs', adv_2_d: 'Equipped with EEG labs, child observation rooms with one-way mirrors, and experimental psychology computer labs, supporting high-level research.',
      adv_3_t: 'PSI Student Activities', adv_3_d: 'The active Psychology Student Union (PSI) organizes academic conferences, mental health weeks, and community service, building a vibrant peer support network.',
      adv_4_t: 'Global Transfer', adv_4_d: 'Offers flexible 1+2, 2+1 transfer pathways to top 100 universities like University of Queensland, University of Melbourne, and University of Otago.',

      career_title: 'Infinite Possibilities for',
      career_hl: 'Psychology Graduates',
      career_desc: 'Psychology is not just a path to becoming a therapist. The critical thinking, data analysis, and interpersonal insights we cultivate make graduates highly sought after in every industry.',
      career_btn: 'Get Career Report',
      jobs: [
        { label: 'Clinical Psychologist', icon: <Activity/> },
        { label: 'Registered Counselor', icon: <MessageCircle/> },
        { label: 'HR Specialist', icon: <Users/> },
        { label: 'Market Researcher', icon: <Microscope/> },
        { label: 'Special Needs Educator', icon: <Heart/> },
        { label: 'Corporate Trainer', icon: <Briefcase/> },
      ],
      fac_title: 'World-Class Learning Environment',
      fac_1: 'CPCS Centre', fac_1_d: 'Professional individual and group therapy rooms',
      fac_2: 'EEG Laboratory', fac_2_d: 'Exploring brain cognition and neural mechanisms',
      fac_3: 'PSI Student Lounge', fac_3_d: 'A vibrant space for student interaction'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Intellectual & Calming */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Fac_behavior.webp" 
            alt="Psychology Research" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-teal-900/40"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/neuron.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-teal-600/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-teal-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-teal-600 transition-all shadow-xl shadow-teal-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/5 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center"
            >
              {t.btn_explore}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Intro & Status */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6 leading-tight">
                  {t.intro_title}<br/><span className="text-teal-600">{t.intro_hl}</span>
               </h2>
               <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
                  <p>
                     {t.intro_p1}
                  </p>
                  <p>
                     {t.intro_p2}
                  </p>
               </div>
               
               <div className="grid grid-cols-3 gap-4 border-t border-slate-100 pt-8">
                  <div className="text-center md:text-left">
                     <div className="text-3xl font-black text-teal-600 mb-1">1000+</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_student}</div>
                  </div>
                  <div className="text-center md:text-left">
                     <div className="text-3xl font-black text-teal-600 mb-1">50+</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_staff}</div>
                  </div>
                  <div className="text-center md:text-left">
                     <div className="text-3xl font-black text-teal-600 mb-1">60+</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_partner}</div>
                  </div>
               </div>
            </div>

            <div className="relative">
               <div className="absolute inset-0 bg-teal-100 rounded-[2.5rem] transform rotate-3 scale-95"></div>
               <img 
                  src="https://images.help-education.com/helppage/academy/behavior_group.webp" 
                  alt="Psychology Students" 
                  className="relative rounded-[2.5rem] shadow-2xl object-cover w-full h-[400px] md:h-[500px]"
               />
               <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur p-6 rounded-2xl shadow-lg border-l-4 border-teal-600">
                  <div className="flex items-start">
                     <Brain className="w-8 h-8 text-teal-600 mr-4 flex-shrink-0"/>
                     <div>
                        <h4 className="font-bold text-slate-800 text-lg">{t.quote_t}</h4>
                        <p className="text-sm text-slate-600 mt-2">
                           {t.quote_d}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Key Advantages (Why Us) */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-teal-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.why_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">{t.why_title}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               {/* Advantage 1 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-teal-500">
                  <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500 transition-colors">
                     <Heart className="w-7 h-7 text-teal-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_1_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_1_d}
                  </p>
               </div>

               {/* Advantage 2 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-blue-500">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                     <Microscope className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_2_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_2_d}
                  </p>
               </div>

               {/* Advantage 3 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-orange-500">
                  <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors">
                     <Smile className="w-7 h-7 text-orange-500 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_3_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_3_d}
                  </p>
               </div>

               {/* Advantage 4 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-purple-500">
                  <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
                     <Globe className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_4_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_4_d}
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="psychology"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Undergraduate)', labelEn: 'Undergraduate' },
          { key: 'master', labelZh: '硕士 (Master)', labelEn: 'Master' },
          { key: 'phd', labelZh: '博士 (PhD)', labelEn: 'PhD' },
        ]}
        titleZh="完整的课程培养体系"
        titleEn="Comprehensive Curriculum"
        descZh="从本科到博士，我们提供心理学领域全方位的专业教育。"
        descEn="From undergraduate to doctoral levels, we offer full-spectrum professional education in psychology."
      />

      {/* 5. Career Pathways */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/academy/edu_future.jpg" className="w-full h-full object-cover" alt="Psychology Career"/>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-slate-900/80 to-slate-900/60"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center gap-12">
               <div className="md:w-1/2">
                  <h2 className="text-3xl font-serif font-bold mb-6">{t.career_title}<br/><span className="text-teal-400">{t.career_hl}</span></h2>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8">
                     {t.career_desc}
                  </p>
                  <button onClick={() => navigate(['contact'])} className="border border-white/30 hover:bg-white hover:text-slate-900 text-white px-8 py-3 rounded-full transition-all font-bold">
                     {t.career_btn}
                  </button>
               </div>
               <div className="md:w-1/2 grid grid-cols-2 gap-4">
                  {t.jobs.map((job, i) => (
                     <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-center hover:bg-white/10 transition-colors">
                        <div className="mr-3 text-teal-400">{React.cloneElement(job.icon as React.ReactElement<{className?: string}>, { className: 'w-5 h-5' })}</div>
                        <span className="font-bold text-sm">{job.label}</span>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* 6. Facilities Gallery (Small) */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">{t.fac_title}</h2>
         <div className="grid md:grid-cols-3 gap-6">
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/behavior_comfort.webp" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="CPCS"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_1}</h4>
                     <p className="text-xs opacity-80">{t.fac_1_d}</p>
                  </div>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/behave_EEG.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Lab"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_2}</h4>
                     <p className="text-xs opacity-80">{t.fac_2_d}</p>
                  </div>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/behavior_group.webp" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Student Lounge"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_3}</h4>
                     <p className="text-xs opacity-80">{t.fac_3_d}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
