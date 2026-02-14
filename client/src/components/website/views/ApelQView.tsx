
import React, { useState } from 'react';
import { 
  Award, 
  Briefcase, 
  Clock, 
  CheckCircle, 
  FileText, 
  UserCheck, 
  TrendingUp, 
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Target,
  Users,
  Lightbulb,
  GraduationCap,
  Phone,
  Mail,
  Network
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface ApelQViewProps {
  onNavigate?: (path: string[]) => void;
}

export const ApelQView: React.FC<ApelQViewProps> = ({ onNavigate }) => {
  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const [activeTab, setActiveTab] = useState<'overview' | 'process' | 'experts'>('overview');
  const { language } = useLanguage();

  const t = {
    zh: {
      badge: 'Approved & Recognized by MQA',
      title: 'HELP APEL.Q',
      subtitle: <>为<span className="font-bold text-white border-b-2 border-help-gold mx-2">自我实现者</span>量身定制的学位认证</>,
      intro_sub: <>Degree Qualifications for Self-Actualizing Achievers.<br/>通过您的工作经验与过往资历 (Prior Learning)，直接获取硕士或博士学位。</>,
      btn_assess: '立即评估资格',
      btn_programs: '查看开放课程',
      nav_overview: '项目概览 & 课程',
      nav_process: '认证流程 (The Journey)',
      nav_experts: '专家委员会 & 见证',
      
      what_title: '什么是 HELP APEL.Q?',
      what_p1: 'APEL.Q (Accreditation of Prior Experiential Learning for Qualifications) 是由马来西亚学术资格鉴定机构 (MQA) 批准的一项认证机制。',
      what_p2: <>精英大学 (HELP University) 通过 APEL.Q，承认您在职场中积累的非正规学习成果（工作经验、专业培训、自学成就）。只要通过专业评估，证明您已具备相应学术水平的能力，即可<strong>直接授予博士或硕士学位</strong>，而无需经历传统的课程学习与学分积累。</>,
      lxxl_title: '独特的 LXXL 教学理念',
      lxxl_desc: 'HELP APEL.Q 不仅仅是发证，我们引入了 "终身体验式与实验性学习 (Lifelong Experiential and Experimental Learning)" 框架，帮助您系统化梳理过往经验。',
      lxxl_1: '有意识的实验', lxxl_1t: 'Intentional',
      lxxl_2: '有知觉的体验', lxxl_2t: 'Conscious',
      lxxl_3: '聚焦框架构建', lxxl_3t: 'Focused',
      lxxl_4: '深思熟虑的反思', lxxl_4t: 'Deliberate',
      
      prog_title: '开放申请的学位课程',
      prog_badge: 'Available Qualifications',
      dba_title: '工商管理博士', dba_sub: 'Doctor of Business Administration (DBA)',
      dba_desc: '专为资深企业高管与行业领袖设计。将您多年的战略管理经验转化为博士学位，提升行业权威性。',
      mba_title: '工商管理硕士', mba_sub: 'Master of Business Administration (MBA)',
      mba_desc: '适合中层管理者跃升。验证您的综合管理能力，为晋升企业高层铺平道路。',
      mer_title: '创业学硕士', mer_sub: 'Master of Entrepreneurship',
      mer_desc: '认可您的创业历程与商业实战成果。适合企业创始人、家族企业接班人及连续创业者。',
      mecm_title: '经济犯罪管理理学硕士', mecm_sub: 'MSc in Economic Crime Management',
      mecm_desc: '专注于反洗钱、反欺诈与合规领域。适合银行、执法机构及企业风控部门的资深专业人士。',
      
      enhance_title: '不仅仅是评估，更是提升',
      enhance_desc: <>HELP APEL.Q 提供独特的<strong>“增值课程 (Enhancement Programmes)”</strong>，帮助您在获得学位的同时，进一步升华您的认知体系。</>,
      en_1: '赋能型 (Enabling)', en_1d: '针对研究与商业应用的技能驱动。',
      en_2: '丰富型 (Enrichment)', en_2d: '涵盖文化、美学与精神层面的职场升华。',
      en_3: '探索型 (Exploratory)', en_3d: '商业模式重构与企业家精神探索。',
      en_4: '进化型 (Evolutionary)', en_4d: '体验驱动的个人发展与生命管理。',

      journey_title: 'APEL.Q 学员之旅',
      journey_sub: 'Journey of an APEL.Q Learner',
      step_1_t: '档案集制作 (Portfolio)', step_1_d: '在导师指导下，整理并提交您的工作成果、专业认证及学习声明。证明您的能力符合 5C 标准：真实性、可接受性、充分性、时效性、相关性。',
      step_2_t: '实地验证 (Validation Visit)', step_2_d: '评估专家将前往您的工作场所或进行深度访谈，实地考察并验证您的专业能力与工作环境，确保您具备相应的胜任力。',
      step_3_t: '挑战性测试 (Challenge Test)', step_3_d: '完成一项综合评估。通常形式为书面作业、项目报告或案例分析，展示您对核心学科知识的掌握与应用。',
      step_4_t: '巅峰课程 (Capstone)', step_4_d: '最后的综合考核。完成一个展示您专业造诣的 Capstone 项目，并通过全面的口头答辩 (Oral Examination)，即可获得学位。',
      pre_step_t: '在此之前：申请与辅导', pre_step_d: <>在正式进入第一步之前，学校会提供<strong>免费的咨询与简报 (Counseling & Briefing)</strong>，并指导您进行<strong>自我评估 (Self-Assessment)</strong>，确保您符合申请资格。</>,

      expert_title: 'APEL 委员会与专家组',
      testim_title: '学员心声',
      testim_1: '"APEL.Q 是一段终身学习的旅程。感谢精英大学 APEL 中心及所有相关人员，让我体验了这一丰富多彩的旅程。我鼓励其他人考虑通过 APEL.Q 途径获得学术资格。"',
      testim_2: '"我很高兴能在精英大学开启这一独特的 APEL.Q 学习之旅。我希望通过发表我的论文并以此作为书籍，将我的人生智慧传承给下一代，同时也实现我个人的自我实现目标。"',
      
      cta_title: '准备好将经验转化为学位了吗？',
      cta_desc: '加入精英大学 APEL.Q 计划，与各行业顶尖领袖并肩同行。',
      cta_btn: '联系我们申请'
    },
    en: {
      badge: 'Approved & Recognized by MQA',
      title: 'HELP APEL.Q',
      subtitle: <>Degree Qualifications Tailored for <span className="font-bold text-white border-b-2 border-help-gold mx-2">Self-Actualizing Achievers</span></>,
      intro_sub: <>Convert your work experience and prior learning directly into a Master’s or Doctoral degree.</>,
      btn_assess: 'Check Eligibility',
      btn_programs: 'View Programmes',
      nav_overview: 'Overview & Programmes',
      nav_process: 'The Process (Journey)',
      nav_experts: 'Experts & Testimonials',
      
      what_title: 'What is HELP APEL.Q?',
      what_p1: 'APEL.Q (Accreditation of Prior Experiential Learning for Qualifications) is a mechanism approved by the Malaysian Qualifications Agency (MQA).',
      what_p2: <>Through APEL.Q, HELP University recognizes your non-formal learning (work experience, professional training, self-study). Upon successful assessment proving your competency matches academic standards, you can be <strong>awarded a Master’s or Doctoral degree directly</strong> without traditional class attendance and credit accumulation.</>,
      lxxl_title: 'Unique LXXL Philosophy',
      lxxl_desc: 'HELP APEL.Q goes beyond certification. We introduce the "Lifelong Experiential and Experimental Learning" (LXXL) framework to help you systematically structure your past experiences.',
      lxxl_1: 'Intentional', lxxl_1t: 'Experimental',
      lxxl_2: 'Conscious', lxxl_2t: 'Experiential',
      lxxl_3: 'Focused', lxxl_3t: 'Framing',
      lxxl_4: 'Deliberate', lxxl_4t: 'Reflective',
      
      prog_title: 'Available Qualifications',
      prog_badge: 'Available Qualifications',
      dba_title: 'Doctor of Business Administration', dba_sub: 'DBA',
      dba_desc: 'Designed for senior executives and industry leaders. Convert your years of strategic management experience into a doctoral degree.',
      mba_title: 'Master of Business Administration', mba_sub: 'MBA',
      mba_desc: 'Ideal for mid-level managers. Validate your comprehensive management skills to pave the way for C-suite roles.',
      mer_title: 'Master of Entrepreneurship', mer_sub: 'MER',
      mer_desc: 'Recognize your entrepreneurial journey and business success. Suitable for founders, family business successors, and serial entrepreneurs.',
      mecm_title: 'MSc in Economic Crime Management', mecm_sub: 'MECM',
      mecm_desc: 'Focuses on AML, fraud, and compliance. For senior professionals in banking, law enforcement, and corporate risk.',
      
      enhance_title: 'More Than Just Assessment',
      enhance_desc: <>HELP APEL.Q offers unique <strong>Enhancement Programmes</strong> to further elevate your cognitive framework while obtaining your degree.</>,
      en_1: 'Enabling', en_1d: 'Skills driven for research & application.',
      en_2: 'Enrichment', en_2d: 'Cultural, aesthetic & spiritual elevation.',
      en_3: 'Exploratory', en_3d: 'Business model reconstruction & entrepreneurship.',
      en_4: 'Evolutionary', en_4d: 'Experience-driven personal development.',

      journey_title: 'Journey of an APEL.Q Learner',
      journey_sub: 'The Process',
      step_1_t: 'Portfolio Submission', step_1_d: 'Compile your work achievements, certifications, and learning statements under mentorship. Prove competencies meet the 5C standards: Currency, Concept, Context, Continuity, Consistency.',
      step_2_t: 'Validation Visit', step_2_d: 'Assessors will visit your workplace or conduct in-depth interviews to verify your professional competencies and environment.',
      step_3_t: 'Challenge Test', step_3_d: 'Complete a comprehensive assessment, typically a written assignment, report, or case study, demonstrating mastery of core subject knowledge.',
      step_4_t: 'Capstone', step_4_d: 'The final assessment. Complete a Capstone project showcasing your professional expertise, followed by an Oral Examination to earn your degree.',
      pre_step_t: 'Before You Start', pre_step_d: <>We provide <strong>free Counseling & Briefing</strong> and guide you through a <strong>Self-Assessment</strong> to ensure eligibility before the formal process begins.</>,

      expert_title: 'APEL Board & Experts',
      testim_title: 'Learner Testimonials',
      testim_1: '"APEL.Q is a lifelong learning journey. I thank HELP University APEL Centre for this enriching experience. I encourage others to consider this pathway for academic qualification."',
      testim_2: '"I am delighted to start this unique APEL.Q journey at HELP. I hope to publish my thesis as a book to pass on my life wisdom to the next generation, fulfilling my self-actualization goals."',
      
      cta_title: 'Ready to Convert Experience into a Degree?',
      cta_desc: 'Join the HELP APEL.Q program and walk alongside top industry leaders.',
      cta_btn: 'Contact Us to Apply'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Professional & Mature */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-red-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/home/Subang_Campus.webp" 
            alt="HELP Campus" 
            className="w-full h-full object-cover opacity-20 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-red-950 via-red-900/90 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-white/10 text-white border border-white/20 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}<br/>
              <span className="text-2xl md:text-4xl font-sans font-light text-red-100 block mt-4">
                {t.subtitle}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-red-50 leading-relaxed font-light drop-shadow-md mb-10 max-w-2xl border-l-4 border-help-gold pl-6">
              {t.intro_sub}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-help-gold text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-white hover:text-red-900 transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_assess} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_programs}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Navigation Tabs - Optimized for Mobile (3-Column Grid) */}
      <div className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-2 md:px-4">
          <div className="grid grid-cols-3 gap-2 py-3 md:py-4">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`
                flex items-center justify-center text-center h-full
                py-2.5 px-1 rounded-lg transition-all border
                text-[11px] leading-3 sm:text-sm sm:font-bold
                ${activeTab === 'overview' 
                  ? 'bg-red-600 text-white border-red-600 shadow-md' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 font-medium'}
              `}
            >
              {t.nav_overview}
            </button>
            <button 
              onClick={() => setActiveTab('process')}
              className={`
                flex items-center justify-center text-center h-full
                py-2.5 px-1 rounded-lg transition-all border
                text-[11px] leading-3 sm:text-sm sm:font-bold
                ${activeTab === 'process' 
                  ? 'bg-red-600 text-white border-red-600 shadow-md' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 font-medium'}
              `}
            >
              {t.nav_process}
            </button>
            <button 
              onClick={() => setActiveTab('experts')}
              className={`
                flex items-center justify-center text-center h-full
                py-2.5 px-1 rounded-lg transition-all border
                text-[11px] leading-3 sm:text-sm sm:font-bold
                ${activeTab === 'experts' 
                  ? 'bg-red-600 text-white border-red-600 shadow-md' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 font-medium'}
              `}
            >
              {t.nav_experts}
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Content Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        
        {/* TAB 1: OVERVIEW & PROGRAMMES */}
        {activeTab === 'overview' && (
          <div className="animate-fade-in space-y-20">
            {/* Introduction */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.what_title}</h2>
                  <div className="prose prose-lg text-slate-600 leading-relaxed text-justify">
                     <p>
                        {t.what_p1}
                     </p>
                     <p>
                        {t.what_p2}
                     </p>
                  </div>
               </div>
               <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
                     <Target className="w-6 h-6 text-red-600 mr-2"/>
                     {t.lxxl_title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">
                     {t.lxxl_desc}
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                        <span className="block font-bold text-red-700 mb-1">{t.lxxl_1}</span>
                        <span className="text-xs text-slate-500">{t.lxxl_1t}</span>
                     </div>
                     <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                        <span className="block font-bold text-red-700 mb-1">{t.lxxl_2}</span>
                        <span className="text-xs text-slate-500">{t.lxxl_2t}</span>
                     </div>
                     <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                        <span className="block font-bold text-red-700 mb-1">{t.lxxl_3}</span>
                        <span className="text-xs text-slate-500">{t.lxxl_3t}</span>
                     </div>
                     <div className="bg-white p-4 rounded-xl text-center shadow-sm">
                        <span className="block font-bold text-red-700 mb-1">{t.lxxl_4}</span>
                        <span className="text-xs text-slate-500">{t.lxxl_4t}</span>
                     </div>
                  </div>
               </div>
            </div>

            {/* Programmes List - Dynamic from CMS */}
            <DynamicProgramList
              faculty="apelq"
              tabs={[
                { key: 'phd', labelZh: '博士 (Doctoral)', labelEn: 'Doctoral' },
                { key: 'master', labelZh: '硕士 (Master)', labelEn: "Master's" },
              ]}
              titleZh={t.prog_title}
              titleEn={language === 'en' ? 'Available Qualifications' : t.prog_title}
              descZh="通过 APEL.Q 认证获取硕士或博士学位"
              descEn="Earn a Master's or Doctoral degree through APEL.Q accreditation"
            />

            {/* Enhancement Programmes Section */}
            <div className="bg-slate-900 text-white rounded-3xl p-10 md:p-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 blur-[100px] rounded-full"></div>
               <div className="relative z-10">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold mb-8">{t.enhance_title}</h2>
                  <p className="text-slate-300 mb-10 max-w-3xl">
                     {t.enhance_desc}
                  </p>
                  <div className="grid md:grid-cols-4 gap-6">
                     <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                        <h4 className="text-help-gold font-bold mb-2">{t.en_1}</h4>
                        <p className="text-xs text-slate-300">{t.en_1d}</p>
                     </div>
                     <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                        <h4 className="text-help-gold font-bold mb-2">{t.en_2}</h4>
                        <p className="text-xs text-slate-300">{t.en_2d}</p>
                     </div>
                     <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                        <h4 className="text-help-gold font-bold mb-2">{t.en_3}</h4>
                        <p className="text-xs text-slate-300">{t.en_3d}</p>
                     </div>
                     <div className="bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                        <h4 className="text-help-gold font-bold mb-2">{t.en_4}</h4>
                        <p className="text-xs text-slate-300">{t.en_4d}</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROCESS (The Journey) */}
        {activeTab === 'process' && (
          <div className="animate-fade-in">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.journey_title}</h2>
                <p className="text-slate-500">{t.journey_sub}</p>
             </div>

             <div className="relative max-w-5xl mx-auto">
                {/* Desktop Arrow Graphic */}
                <div className="hidden lg:flex items-center justify-between absolute top-12 left-0 right-0 z-0">
                   <div className="h-2 flex-1 bg-red-100 mx-12"></div>
                   <ArrowRight className="text-red-200 w-12 h-12 -mr-6"/>
                </div>

                <div className="grid md:grid-cols-4 gap-8 relative z-10">
                   {/* Step 1 */}
                   <div className="bg-white p-6 rounded-2xl border-2 border-red-50 shadow-lg text-center group hover:-translate-y-2 transition-transform">
                      <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-red-200 shadow-xl">1</div>
                      <h4 className="font-bold text-lg text-slate-900 mb-3">{t.step_1_t}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {t.step_1_d}
                      </p>
                   </div>

                   {/* Step 2 */}
                   <div className="bg-white p-6 rounded-2xl border-2 border-red-50 shadow-lg text-center group hover:-translate-y-2 transition-transform">
                      <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-red-200 shadow-xl">2</div>
                      <h4 className="font-bold text-lg text-slate-900 mb-3">{t.step_2_t}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {t.step_2_d}
                      </p>
                   </div>

                   {/* Step 3 */}
                   <div className="bg-white p-6 rounded-2xl border-2 border-red-50 shadow-lg text-center group hover:-translate-y-2 transition-transform">
                      <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-red-200 shadow-xl">3</div>
                      <h4 className="font-bold text-lg text-slate-900 mb-3">{t.step_3_t}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {t.step_3_d}
                      </p>
                   </div>

                   {/* Step 4 */}
                   <div className="bg-white p-6 rounded-2xl border-2 border-red-50 shadow-lg text-center group hover:-translate-y-2 transition-transform">
                      <div className="w-16 h-16 bg-help-gold text-slate-900 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-amber-200 shadow-xl">4</div>
                      <h4 className="font-bold text-lg text-slate-900 mb-3">{t.step_4_t}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {t.step_4_d}
                      </p>
                   </div>
                </div>
             </div>

             <div className="mt-16 bg-slate-50 p-8 rounded-2xl border border-slate-200 text-center">
                <h4 className="font-bold text-slate-900 mb-2">{t.pre_step_t}</h4>
                <p className="text-slate-600 text-sm">
                   {t.pre_step_d}
                </p>
             </div>
          </div>
        )}

        {/* TAB 3: EXPERTS & TESTIMONIALS */}
        {activeTab === 'experts' && (
          <div className="animate-fade-in space-y-20">
             
             {/* Board Members */}
             <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-10 text-center">{t.expert_title}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-red-700">
                      <h4 className="font-bold text-lg text-slate-900">Prof. Datuk Dr Paul Chan</h4>
                      <p className="text-xs font-bold text-red-600 uppercase mb-4">Advisor</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? '精英大学创办人兼校长。领导 APEL.Q 的"终身体体验式学习" (LXXL) 计划。曾任 MQA 理事会成员。' : 'Vice-Chancellor and President of HELP University. Leads the LXXL initiative for APEL.Q. Former MQA Council Member.'}
                      </p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-red-700">
                      <h4 className="font-bold text-lg text-slate-900">Prof. Dr. Andy Liew</h4>
                      <p className="text-xs font-bold text-red-600 uppercase mb-4">APEL Board Member</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? '精英大学副校长 (QA)。拥有超过25年高等教育质量保证经验，曾任 MQA APEL.Q 指南开发专家组主席。' : 'VP (Quality Assurance). Over 25 years in QA. Chaired the MQA panel for developing APEL.Q guidelines.'}
                      </p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-red-700">
                      <h4 className="font-bold text-lg text-slate-900">Dato’ Sri Akhbar Satar</h4>
                      <p className="text-xs font-bold text-red-600 uppercase mb-4">Board Member</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? '犯罪与犯罪学研究所所长，认证舞弊审查师 (ACFE)。曾任马来西亚透明国际组织主席。' : 'Director of Institute of Crime & Criminology. Certified Fraud Examiner (ACFE). Former President of Transparency International Malaysia.'}
                      </p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-slate-400">
                      <h4 className="font-bold text-lg text-slate-900">Dr. Grace Lee</h4>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-4">External Assessor</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? 'AEON Co. (M) Bhd 首席财务官 (CFO)。精英大学 DBA 校友。' : 'CFO of AEON Co. (M) Bhd. HELP University DBA Alumna.'}
                      </p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-slate-400">
                      <h4 className="font-bold text-lg text-slate-900">Dr. Karl Ng</h4>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-4">Board Member</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? 'MDEC 特别项目副总裁。国家级数字化转型领袖，拥有超过25年行业经验。' : 'VP of Special Projects at MDEC. National leader in digital transformation with over 25 years of experience.'}
                      </p>
                   </div>
                   <div className="bg-white p-6 rounded-2xl shadow-sm border-t-4 border-slate-400">
                      <h4 className="font-bold text-lg text-slate-900">Prof. Yap Kim Len</h4>
                      <p className="text-xs font-bold text-slate-500 uppercase mb-4">Internal Assessor</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                         {language === 'zh' ? 'ELM 研究生院会计与金融系主任。资深注册会计师 (CPA Australia, MIA)。' : 'Head of Accounting & Finance, ELM Graduate School. Fellow CPA Australia, MIA member.'}
                      </p>
                   </div>
                </div>
             </div>

             {/* Testimonials */}
             <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem]">
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-10 text-center">{t.testim_title}</h2>
                <div className="grid md:grid-cols-2 gap-8">
                   <div className="bg-white p-8 rounded-2xl shadow-sm relative">
                      <div className="absolute top-6 right-6 text-red-100"><ShieldCheck className="w-10 h-10"/></div>
                      <p className="text-slate-600 italic mb-6 leading-relaxed">
                         {t.testim_1}
                      </p>
                      <div>
                         <h5 className="font-bold text-slate-900">Dato' Seri Dr Abdullah Khalid Salaudin</h5>
                         <p className="text-xs text-slate-500">{language === 'zh' ? '首位 APEL.Q DBA 毕业生 / 资深政府官员' : 'First APEL.Q DBA Graduate / Senior Gov Official'}</p>
                      </div>
                   </div>

                   <div className="bg-white p-8 rounded-2xl shadow-sm relative">
                      <div className="absolute top-6 right-6 text-blue-100"><Briefcase className="w-10 h-10"/></div>
                      <p className="text-slate-600 italic mb-6 leading-relaxed">
                         {t.testim_2}
                      </p>
                      <div>
                         <h5 className="font-bold text-slate-900">Mr. Ding Hong Sing</h5>
                         <p className="text-xs text-slate-500">{language === 'zh' ? '马来西亚中小企业公会全国主席 / APEL.Q DBA 学员' : 'National President of SME Association of Malaysia / APEL.Q DBA Candidate'}</p>
                      </div>
                   </div>
                </div>
             </div>

          </div>
        )}

      </div>

      {/* 4. Contact / CTA Footer - Modified with Image Background */}
      <div className="relative py-24 overflow-hidden">
         {/* Background Image */}
         <div className="absolute inset-0">
            <img 
               src="https://images.help-education.com/helppage/academy/APEL_building.jpg" 
               alt="APEL Building" 
               className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/90 to-blue-900/80 mix-blend-multiply"></div>
         </div>

         <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
            <p className="text-slate-200 mb-10 text-lg">
               {t.cta_desc}
            </p>
            
            <button onClick={() => navigate(['contact'])} className="bg-help-gold text-slate-900 px-12 py-4 rounded-full font-bold shadow-xl hover:bg-white transition-all transform hover:scale-105">
               {t.cta_btn}
            </button>
         </div>
      </div>
    </div>
  );
};
