
import React from 'react';
import { 
  BookOpen, 
  Users, 
  Heart, 
  PenTool, 
  Globe, 
  ArrowRight, 
  CheckCircle,
  Briefcase,
  Lightbulb,
  Clock,
  Baby
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface EducationFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const EducationFacultyView: React.FC<EducationFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Faculty of Education and Languages',
      title: '教育与语言学院',
      subtitle: <>点亮智慧，塑造未来。<br className="hidden md:block"/>培养具有<span className="text-amber-400 font-bold">全球视野</span>与<span className="text-amber-400 font-bold">人文关怀</span>的卓越教育家。</>,
      btn_consult: '预约课程咨询',
      btn_explore: '探索课程体系',
      intro_title: '教育不仅仅是职业，',
      intro_hl: '更是一项伟大的使命',
      intro_p1: '在精英大学教育学院，我们深知一位好老师对学生一生的深远影响。自成立以来，我们致力于为马来西亚及亚洲地区培养高素质的教育工作者。',
      intro_p2: '无论您是立志成为启迪幼儿心智的幼教老师，还是希望在英语教学 (TESL) 领域深耕的专业讲师，抑或是寻求领导力突破的学校管理者，我们都提供融合理论深度与实践广度的专业课程。',
      intro_mqa: 'MQA 全面认证',
      intro_job: '高就业率',
      quote_t: '从课堂到世界',
      quote_d: '我们的毕业生广泛活跃于国际学校、私立大学及教育管理机构，成为推动教育创新的中坚力量。',
      why_badge: 'Why HELP Education?',
      why_title: '学院核心优势',
      adv_1_t: '强大的实习网络', adv_1_d: '依托精英教育集团旗下的 HELP International School 及众多合作私立学校，为学生提供长达数月的沉浸式教学实习机会，毕业即具备上岗能力。',
      adv_2_t: '灵活的在职进修', adv_2_d: '专为在职教师设计的“假期/周末课程模式”。无论是硕士还是博士，您都可以在不中断工作的前提下，完成学历提升与专业进阶。',
      adv_3_t: '国际化师资与视野', adv_3_d: 'TESL 课程不仅教授英语语言，更传授英美前沿的教学法。我们的学位受全球广泛认可，助您在国际教育市场脱颖而出。',
      career_title: '广阔的职业前景',
      cta_title: '投身教育，成就非凡',
      cta_desc: '加入精英大学教育学院，让我们一起为下一代的成长贡献力量。',
      cta_btn1: '立即申请',
      cta_btn2: '入学要求',
      jobs: [
        { label: '国际学校教师', icon: <Globe/> },
        { label: '幼儿教育家', icon: <Baby/> },
        { label: '教育行政管理', icon: <Briefcase/> },
        { label: '企业培训师', icon: <Users/> },
        { label: '课程开发专员', icon: <BookOpen/> },
        { label: '教育创业者', icon: <Lightbulb/> },
        { label: '注册辅导员', icon: <Heart/> },
        { label: '大学讲师', icon: <PenTool/> },
      ],

    },
    en: {
      badge: 'Faculty of Education and Languages',
      title: 'Faculty of Education and Languages',
      subtitle: <>Igniting wisdom, shaping the future.<br className="hidden md:block"/>Cultivating outstanding educators with <span className="text-amber-400 font-bold">global vision</span> and <span className="text-amber-400 font-bold">compassion</span>.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      intro_title: 'Education is More Than a Career,',
      intro_hl: 'It is a Great Mission',
      intro_p1: 'At HELP, we understand the profound impact a good teacher has on a student\'s life. Since inception, we have been dedicated to training high-quality educators for Malaysia and Asia.',
      intro_p2: 'Whether you aim to inspire young minds in Early Childhood Education, specialize in TESL, or seek leadership roles in school management, we offer professional courses blending theoretical depth with practical breadth.',
      intro_mqa: 'Fully Accredited',
      intro_job: 'High Employability',
      quote_t: 'From Classroom to the World',
      quote_d: 'Our graduates are active in international schools, private universities, and education management bodies, becoming the backbone of educational innovation.',
      why_badge: 'Why HELP Education?',
      why_title: 'Core Strengths',
      adv_1_t: 'Strong Internship Network', adv_1_d: 'Leveraging HELP International School and partner private schools to provide months of immersive teaching internships, ensuring job readiness.',
      adv_2_t: 'Flexible for Working Adults', adv_2_d: 'Designed for working teachers with "holiday/weekend modes". Whether Master’s or PhD, you can upgrade your qualifications without interrupting your career.',
      adv_3_t: 'Global Faculty & Vision', adv_3_d: 'TESL courses teach not just English, but cutting-edge Anglo-American pedagogies. Our widely recognized degrees help you stand out in the global education market.',
      career_title: 'Broad Career Prospects',
      cta_title: 'Commit to Education, Achieve Greatness',
      cta_desc: 'Join the Faculty of Education and Languages, and let\'s contribute to the growth of the next generation together.',
      cta_btn1: 'Apply Now',
      cta_btn2: 'Entry Requirements',
      jobs: [
        { label: 'Intl School Teacher', icon: <Globe/> },
        { label: 'Early Childhood Educator', icon: <Baby/> },
        { label: 'Education Admin', icon: <Briefcase/> },
        { label: 'Corporate Trainer', icon: <Users/> },
        { label: 'Curriculum Developer', icon: <BookOpen/> },
        { label: 'Edupreneur', icon: <Lightbulb/> },
        { label: 'Registered Counselor', icon: <Heart/> },
        { label: 'University Lecturer', icon: <PenTool/> },
      ],

    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Warm & Inspiring */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-emerald-950">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Fac_edu.webp" 
            alt="Teacher and Students" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-amber-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-amber-500 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-amber-600 transition-all shadow-xl shadow-amber-500/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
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
            <div>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6 leading-tight">
                  {t.intro_title}<br/><span className="text-emerald-600">{t.intro_hl}</span>
               </h2>
               <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
                  <p>
                     {t.intro_p1}
                  </p>
                  <p>
                     {t.intro_p2}
                  </p>
               </div>
               
               <div className="flex flex-wrap gap-4">
                  <div className="bg-emerald-50 px-5 py-3 rounded-xl flex items-center text-emerald-800 font-bold text-sm border border-emerald-100">
                     <CheckCircle className="w-5 h-5 mr-2 text-emerald-600"/> {t.intro_mqa}
                  </div>
                  <div className="bg-amber-50 px-5 py-3 rounded-xl flex items-center text-amber-800 font-bold text-sm border border-amber-100">
                     <CheckCircle className="w-5 h-5 mr-2 text-amber-600"/> {t.intro_job}
                  </div>
               </div>
            </div>

            <div className="relative">
               <div className="absolute inset-0 bg-amber-100 rounded-[2.5rem] transform -rotate-3 scale-95"></div>
               <img 
                  src="https://images.help-education.com/helppage/academy/edu_lesson.webp" 
                  alt="Education Students" 
                  className="relative rounded-[2.5rem] shadow-2xl object-cover w-full h-[400px] md:h-[500px]"
               />
               <div className="absolute bottom-8 right-8 left-8 md:left-auto bg-white/95 backdrop-blur p-6 rounded-2xl shadow-lg border-l-4 border-amber-500 max-w-sm">
                  <div className="flex items-start">
                     <Lightbulb className="w-8 h-8 text-amber-500 mr-4 flex-shrink-0"/>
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
               <span className="text-emerald-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.why_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">{t.why_title}</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {/* Advantage 1 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-emerald-500">
                  <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                     <Briefcase className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_1_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_1_d}
                  </p>
               </div>

               {/* Advantage 2 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-amber-500">
                  <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                     <Clock className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_2_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_2_d}
                  </p>
               </div>

               {/* Advantage 3 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-t-4 border-t-blue-500">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-500 transition-colors">
                     <Globe className="w-7 h-7 text-blue-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_3_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_3_d}
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="education"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Degree)', labelEn: 'Degree' },
          { key: 'diploma', labelZh: '文凭课程 (Diploma)', labelEn: 'Diploma' },
          { key: 'master', labelZh: '硕士 (Master)', labelEn: 'Master' },
          { key: 'phd', labelZh: '博士 (PhD)', labelEn: 'PhD' },
        ]}
        titleZh="全链路教育课程"
        titleEn="Holistic Education Pathway"
        descZh="从幼儿启蒙到高等教育管理，我们覆盖教育生涯的每一个阶段。"
        descEn="Covering every stage of an educational career, from early childhood to higher education management."
      />

      {/* 5. Career Pathways */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/academy/edu_future.jpg" className="w-full h-full object-cover" alt="Teaching"/>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/80 to-slate-900/60"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-12 text-center">{t.career_title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {t.jobs.map((job, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white/10 transition-colors group">
                     <div className="mb-4 text-emerald-400 group-hover:scale-110 transition-transform">{React.cloneElement(job.icon as React.ReactElement<{className?: string}>, { className: 'w-8 h-8' })}</div>
                     <span className="font-bold text-sm md:text-base">{job.label}</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-16 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-8 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-all">
                  {t.cta_btn1}
               </button>
               <button onClick={() => navigate(['admissions'])} className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-emerald-700 transition-all">
                  {t.cta_btn2}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
