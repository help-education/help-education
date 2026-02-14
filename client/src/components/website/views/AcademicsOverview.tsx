import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Users, 
  Globe, 
  Award, 
  Briefcase, 
  ArrowRight, 
  Layers, 
  Rocket, 
  Brain, 
  Cpu, 
  PenTool, 
  Shield, 
  Coffee, 
  Library, 
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AcademicsOverviewProps {
  onNavigate?: (path: string[]) => void;
}

export const AcademicsOverview: React.FC<AcademicsOverviewProps> = ({ onNavigate }) => {
  // 更新为最新的 Banner 图片链接
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/home/Subang_Campus.webp');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Academic Excellence',
      title: '学术概览',
      subtitle: <>构建通往成功的阶梯。<br/>从<span className="text-white font-bold">预科启蒙</span>到<span className="text-white font-bold">博士深造</span>，我们提供全方位的精英教育体系。</>,
      btn_explore: '探索七大学院',
      btn_req: '入学要求查询',
      stat_star: 'QS 世界大学评级',
      stat_partner: '全球合作名校',
      stat_year: '卓越办学历史',
      stat_ind: '企业合作伙伴',
      pathway_title: '全周期的学术培养体系',
      pathway_desc: '无论您处于学习生涯的哪个阶段，精英大学都为您量身定制了通往卓越的路径。',
      card_found: '大学预科 (Foundation)',
      card_found_sub: 'HMC Matriculation Centre',
      card_found_desc: '专为高中毕业生设计，是从中学迈向大学的关键桥梁。HMC 提供文科与理科预科，注重培养批判性思维与学术基础，证书受全球百强名校认可。',
      card_found_link: '了解预科课程',
      card_ug: '本科学位 (Undergraduate)',
      card_ug_sub: '7 Faculties',
      card_ug_desc: '涵盖商科、心理学、IT、传媒、教育等七大领域的学士学位。课程融合理论与实践，强调行业导向，支持 2+1 或 1+2 全球学分转移。',
      card_ug_link: '查看所有院系',
      card_pg: '研究生院 (Postgraduate)',
      card_pg_sub: 'ELM Graduate School',
      card_pg_desc: '专为职场精英与学术研究者打造。ELM 研究生院提供 MBA、管理学硕士及博士 (PhD/DBA) 课程，聚焦创业精神与领导力培养。',
      card_pg_link: '进入研究生院',
      card_apel: '经验认证 (APEL.Q)',
      card_apel_sub: 'Work Experience Recognition',
      card_apel_desc: '将您的工作经验转化为受认可的学历。通过 APEL.Q 评估，资深职场人士无需上课，即可凭过往阅历直接获得硕士或本科学位。',
      card_apel_link: '评估您的资格',
      faculty_title: '七大核心学院与研究所',
      fac_biz: '商业、经济与会计学院',
      fac_biz_d: '亚洲最大的商学院之一，提供会计、金融、创业及数据分析课程。拥有彭博终端实验室。',
      fac_psy: '行为科学学院 (心理学)',
      fac_psy_d: '被誉为“亚洲心理学的摇篮”。拥有全马最大的心理学系，设有临床心理咨询中心。',
      fac_it: '计算与数字技术学院',
      fac_it_d: 'MDEC 首选数字技术机构 (PDTI)。涵盖人工智能、网络安全、数据科学及软件工程。',
      fac_comm: '传播与媒体学院',
      fac_comm_d: '配备高清演播室与电台设施。培养公关、市场传播、影视制作及新媒体领域的创意人才。',
      fac_edu: '教育与语言学院',
      fac_edu_d: '涵盖 TESL（英语教学）、幼儿教育及教育领导力。特别为在职教师提供灵活进修方案。',
      fac_hos: '酒店与旅游学院',
      fac_hos_d: '拥有校内模拟五星级酒店设施。提供酒店管理、旅游管理及烹饪艺术课程，100% 实习安置。',
      fac_crim: '犯罪与犯罪学研究所',
      fac_crim_d: '本区域权威的犯罪学研究中心。专注于经济犯罪管理、反洗钱及司法心理学硕士课程。',
      fac_elm: 'ELM 研究生院',
      fac_elm_d: '精英大学的旗舰研究生中心。提供 MBA、DBA 及各类专业硕士学位，培育卓越领导力。',
      fac_link: '查看详情',
      eco_title: '卓越的学术支持生态',
      eco_desc: '学术成功不仅仅依赖于课堂教学。我们构建了全方位的支持网络，确保您在求学之路上获得所需的每一份助力。',
      eco_btn: '浏览支持服务',
      sup_lib: 'Curie 数字化图书馆',
      sup_lib_d: '海量学术数据库，24/7 在线访问。',
      sup_cpcs: '心理咨询中心 (CPCS)',
      sup_cpcs_d: '关注心理健康，提供保密辅导服务。',
      sup_spc: '学分转移中心 (SPC)',
      sup_spc_d: '协助规划前往英美澳加名校的升学路径。',
      sup_ierp: '语言强化 (IERP)',
      sup_ierp_d: '为国际学生提供学术英语预备课程。',
      cta_title: '准备好开启您的学术旅程了吗？',
      cta_desc: '我们的招生顾问随时准备为您提供个性化的升学建议与背景评估。',
      cta_btn1: '联系招生处',
      cta_btn2: '查看申请流程'
    },
    en: {
      badge: 'Academic Excellence',
      title: 'Academic Overview',
      subtitle: <>Building the ladder to success.<br/>From <span className="text-white font-bold">Foundation</span> to <span className="text-white font-bold">Doctoral</span> studies, we offer a comprehensive elite education system.</>,
      btn_explore: 'Explore 7 Faculties',
      btn_req: 'Entry Requirements',
      stat_star: 'QS Star Rating',
      stat_partner: 'Global Partners',
      stat_year: 'Years of Excellence',
      stat_ind: 'Industry Partners',
      pathway_title: 'Comprehensive Academic Pathway',
      pathway_desc: 'Whatever stage of your academic journey, HELP University has a tailored path to excellence for you.',
      card_found: 'Pre-University (Foundation)',
      card_found_sub: 'HMC Matriculation Centre',
      card_found_desc: 'Designed for high school graduates, serving as the bridge to university. HMC offers Foundation in Arts & Science, emphasizing critical thinking and academic foundations.',
      card_found_link: 'View Foundation',
      card_ug: 'Undergraduate Degrees',
      card_ug_sub: '7 Faculties',
      card_ug_desc: 'Bachelor’s degrees across Business, Psychology, IT, Communication, Education, etc. Integrating theory with practice, emphasizing industry readiness and global transfer options.',
      card_ug_link: 'View All Faculties',
      card_pg: 'Postgraduate School',
      card_pg_sub: 'ELM Graduate School',
      card_pg_desc: 'For professionals and researchers. ELM Graduate School offers MBA, Masters in Management, and Doctoral (PhD/DBA) programs focusing on entrepreneurship and leadership.',
      card_pg_link: 'Enter Graduate School',
      card_apel: 'APEL.Q Recognition',
      card_apel_sub: 'Work Experience Recognition',
      card_apel_desc: 'Transform your work experience into a recognized degree. Through APEL.Q assessment, experienced professionals can earn a Master’s or Bachelor’s without attending classes.',
      card_apel_link: 'Check Eligibility',
      faculty_title: '7 Core Faculties & Institutes',
      fac_biz: 'Faculty of Business, Economics & Accounting',
      fac_biz_d: 'One of the largest business schools in Asia. Offers Accounting, Finance, Entrepreneurship, and Data Analytics. Features Bloomberg Terminals.',
      fac_psy: 'Faculty of Behavioral Sciences (Psychology)',
      fac_psy_d: 'Known as the "Cradle of Psychology in Asia". Houses the largest Psychology department in Malaysia with a clinical counseling center.',
      fac_it: 'Faculty of Computing & Digital Technology',
      fac_it_d: 'MDEC Premier Digital Tech Institution (PDTI). Covers AI, Cybersecurity, Data Science, and Software Engineering.',
      fac_comm: 'Faculty of Communication & Media',
      fac_comm_d: 'Equipped with HD studios and radio facilities. Cultivates creative talent in PR, Marketing Communication, and Film.',
      fac_edu: 'Faculty of Education & Languages',
      fac_edu_d: 'Covers TESL, Early Childhood Education, and Leadership. Offers flexible study options for working teachers.',
      fac_hos: 'School of Hospitality & Tourism',
      fac_hos_d: 'Features on-campus mock 5-star hotel facilities. Offers Hospitality, Tourism, and Culinary Arts with 100% internship placement.',
      fac_crim: 'Institute of Crime & Criminology',
      fac_crim_d: 'A leading criminology research center in the region. Focuses on Economic Crime Management, AML, and Forensic Psychology masters.',
      fac_elm: 'ELM Graduate School',
      fac_elm_d: 'HELP\'s flagship postgraduate centre. Offers MBA, DBA, and specialized Master\'s degrees fostering leadership excellence.',
      fac_link: 'View Details',
      eco_btn: 'View Support Services',
      sup_lib: 'Curie Digital Library',
      sup_lib_d: 'Vast academic databases with 24/7 online access.',
      sup_cpcs: 'CPCS Counseling Centre',
      sup_cpcs_d: 'Focuses on mental health, offering confidential counseling.',
      sup_spc: 'University Placement Centre (SPC)',
      sup_spc_d: 'Assists in planning transfer pathways to top global universities.',
      sup_ierp: 'English Enhancement (IERP)',
      sup_ierp_d: 'Provides academic English preparatory courses for international students.',
      cta_title: 'Ready to Start Your Academic Journey?',
      cta_desc: 'Our admissions advisors are ready to provide personalized advice and background assessment.',
      cta_btn1: 'Contact Admissions',
      cta_btn2: 'View Application Process'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden bg-blue-950">
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 z-0">
           <img 
              src={bgImage} 
              alt="Academic Excellence" 
              className="w-full h-full object-cover transition-opacity duration-1000 opacity-100" 
              onError={() => setBgImage('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1920')} // Fallback image
           />
           {/* Enhanced Overlay for better text readability - Darker and wider gradient */}
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-white leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-help-red pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('faculties-grid')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_explore} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => navigate(['admissions', 'requirements'])}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_req}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Key Statistics */}
      <div className="bg-slate-50 border-b border-slate-200">
         <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-200">
               <div>
                  <div className="text-4xl font-black text-help-red mb-2">5-Star</div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.stat_star}</p>
               </div>
               <div>
                  <div className="text-4xl font-black text-help-dark mb-2">100+</div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.stat_partner}</p>
               </div>
               <div>
                  <div className="text-4xl font-black text-help-dark mb-2">40+</div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.stat_year}</p>
               </div>
               <div className="border-r-0">
                  <div className="text-4xl font-black text-help-dark mb-2">600+</div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{t.stat_ind}</p>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Academic Levels (The Spectrum) */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.pathway_title}</h2>
            <p className="text-slate-600 max-w-3xl mx-auto text-lg">
               {t.pathway_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-2 gap-8">
            {/* Foundation */}
            <div 
               onClick={() => navigate(['academics', 'foundation-hmc'])}
               className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl hover:border-teal-200 transition-all group cursor-pointer"
            >
               <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center mr-4 group-hover:bg-teal-600 transition-colors">
                     <Rocket className="w-7 h-7 text-teal-600 group-hover:text-white"/>
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors">{t.card_found}</h3>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.card_found_sub}</p>
                  </div>
               </div>
               <p className="text-slate-600 leading-relaxed mb-6">
                  {t.card_found_desc}
               </p>
               <span className="text-teal-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  {t.card_found_link} <ArrowRight className="ml-2 w-4 h-4"/>
               </span>
            </div>

            {/* Undergraduate */}
            <div 
               onClick={() => document.getElementById('faculties-grid')?.scrollIntoView({ behavior: 'smooth' })}
               className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl hover:border-help-red/30 transition-all group cursor-pointer"
            >
               <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mr-4 group-hover:bg-help-red transition-colors">
                     <BookOpen className="w-7 h-7 text-help-red group-hover:text-white"/>
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 group-hover:text-help-red transition-colors">{t.card_ug}</h3>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.card_ug_sub}</p>
                  </div>
               </div>
               <p className="text-slate-600 leading-relaxed mb-6">
                  {t.card_ug_desc}
               </p>
               <span className="text-help-red font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  {t.card_ug_link} <ArrowRight className="ml-2 w-4 h-4"/>
               </span>
            </div>

            {/* Postgraduate */}
            <div 
               onClick={() => navigate(['academics', 'postgraduate-elm'])}
               className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl hover:border-amber-200 transition-all group cursor-pointer"
            >
               <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mr-4 group-hover:bg-amber-500 transition-colors">
                     <GraduationCap className="w-7 h-7 text-amber-600 group-hover:text-white"/>
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">{t.card_pg}</h3>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.card_pg_sub}</p>
                  </div>
               </div>
               <p className="text-slate-600 leading-relaxed mb-6">
                  {t.card_pg_desc}
               </p>
               <span className="text-amber-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  {t.card_pg_link} <ArrowRight className="ml-2 w-4 h-4"/>
               </span>
            </div>

            {/* APEL.Q */}
            <div 
               onClick={() => navigate(['academics', 'apel-q'])}
               className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-2xl hover:border-purple-200 transition-all group cursor-pointer"
            >
               <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mr-4 group-hover:bg-purple-600 transition-colors">
                     <Award className="w-7 h-7 text-purple-600 group-hover:text-white"/>
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors">{t.card_apel}</h3>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.card_apel_sub}</p>
                  </div>
               </div>
               <p className="text-slate-600 leading-relaxed mb-6">
                  {t.card_apel_desc}
               </p>
               <span className="text-purple-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                  {t.card_apel_link} <ArrowRight className="ml-2 w-4 h-4"/>
               </span>
            </div>
         </div>
      </div>

      {/* 4. Faculties Grid */}
      <div id="faculties-grid" className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">Our Faculties</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.faculty_title}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
               {/* Business */}
               <div onClick={() => navigate(['academics', 'faculties', 'business'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-help-red">
                  <Briefcase className="w-8 h-8 text-help-red mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_biz}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_biz_d}
                  </p>
                  <span className="text-xs font-bold text-help-red flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Psychology */}
               <div onClick={() => navigate(['academics', 'faculties', 'behavioral'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-teal-500">
                  <Brain className="w-8 h-8 text-teal-600 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_psy}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_psy_d}
                  </p>
                  <span className="text-xs font-bold text-teal-600 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* IT */}
               <div onClick={() => navigate(['academics', 'faculties', 'computing'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-blue-600">
                  <Cpu className="w-8 h-8 text-blue-600 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_it}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_it_d}
                  </p>
                  <span className="text-xs font-bold text-blue-600 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Communication */}
               <div onClick={() => navigate(['academics', 'faculties', 'communication'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-orange-500">
                  <Globe className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_comm}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_comm_d}
                  </p>
                  <span className="text-xs font-bold text-orange-500 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Education */}
               <div onClick={() => navigate(['academics', 'faculties', 'education'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-amber-500">
                  <PenTool className="w-8 h-8 text-amber-500 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_edu}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_edu_d}
                  </p>
                  <span className="text-xs font-bold text-amber-500 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Hospitality */}
               <div onClick={() => navigate(['academics', 'faculties', 'hospitality'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-yellow-500">
                  <Coffee className="w-8 h-8 text-yellow-500 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_hos}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_hos_d}
                  </p>
                  <span className="text-xs font-bold text-yellow-500 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Criminology */}
               <div onClick={() => navigate(['academics', 'faculties', 'criminology'])} className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-red-800">
                  <Shield className="w-8 h-8 text-red-800 mb-4 group-hover:scale-110 transition-transform"/>
                  <h4 className="font-bold text-lg text-slate-900 mb-2 leading-tight">{t.fac_crim}</h4>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2">
                     {t.fac_crim_d}
                  </p>
                  <span className="text-xs font-bold text-red-800 flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>

               {/* Graduate School */}
               <div onClick={() => navigate(['academics', 'postgraduate-elm'])} className="bg-gradient-to-br from-amber-600 to-amber-800 p-6 rounded-2xl hover:shadow-xl transition-all cursor-pointer group text-white">
                  <Layers className="w-8 h-8 mb-4 group-hover:scale-110 transition-transform text-amber-200"/>
                  <h4 className="font-bold text-lg mb-2 leading-tight">{t.fac_elm}</h4>
                  <p className="text-xs text-white/90 mb-4 line-clamp-2">
                     {t.fac_elm_d}
                  </p>
                  <span className="text-xs font-bold text-white flex items-center">{t.fac_link} <ArrowRight className="ml-1 w-3 h-3"/></span>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Support Ecosystem */}
      <div className="relative py-24 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/internal/library.jpg" className="w-full h-full object-cover" alt="Support Ecosystem"/>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row gap-12 items-center">
               <div className="md:w-1/2">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{t.eco_title}</h2>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8">
                     {t.eco_desc}
                  </p>
                  <button 
                     onClick={() => navigate(['academics', 'learning-support'])}
                     className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-help-gold transition-colors"
                  >
                     {t.eco_btn}
                  </button>
               </div>
               
               <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/10 p-5 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                     <Library className="w-6 h-6 text-help-gold mb-3"/>
                     <h4 className="font-bold mb-1">{t.sup_lib}</h4>
                     <p className="text-xs text-slate-400">{t.sup_lib_d}</p>
                  </div>
                  <div className="bg-white/10 p-5 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                     <Brain className="w-6 h-6 text-teal-400 mb-3"/>
                     <h4 className="font-bold mb-1">{t.sup_cpcs}</h4>
                     <p className="text-xs text-slate-400">{t.sup_cpcs_d}</p>
                  </div>
                  <div className="bg-white/10 p-5 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                     <Globe className="w-6 h-6 text-blue-400 mb-3"/>
                     <h4 className="font-bold mb-1">{t.sup_spc}</h4>
                     <p className="text-xs text-slate-400">{t.sup_spc_d}</p>
                  </div>
                  <div className="bg-white/10 p-5 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                     <CheckCircle className="w-6 h-6 text-emerald-400 mb-3"/>
                     <h4 className="font-bold mb-1">{t.sup_ierp}</h4>
                     <p className="text-xs text-slate-400">{t.sup_ierp_d}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="bg-red-700 py-20 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-10 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-all">
                  {t.cta_btn1}
               </button>
               <button onClick={() => navigate(['admissions', 'how-to-apply'])} className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all">
                  {t.cta_btn2}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
