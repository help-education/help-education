import React, { useState } from 'react';
import { 
  ArrowRight, 
  GraduationCap, 
  BookOpen, 
  Zap, 
  Globe, 
  Award, 
  Users, 
  Briefcase, 
  CheckCircle, 
  Home, 
  Shield, 
  Plane, 
  Coffee, 
  Mic, 
  Smile, 
  Landmark, 
  Rocket, 
  Clock
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { trpc } from '@/lib/trpc';
import { Loader2 } from 'lucide-react';

interface HomeViewProps {
  setView: (pathId: string) => void; 
}

export const HomeView: React.FC<HomeViewProps> = ({ setView }) => {
  const [heroImage, setHeroImage] = useState('https://images.help-education.com/helppage/home/Subang_Campus.webp');
  const { t, language } = useLanguage();

  // 从CMS API获取新闻数据
  const { data: newsItems, isLoading: newsLoading } = trpc.news.list.useQuery({ limit: 3 });
  
  // 转换API数据为组件格式
  const latestNews = (newsItems || []).map(item => ({
    id: item.id,
    title: item.title,
    titleEn: item.titleEn || item.title,
    summary: item.summary || '',
    summaryEn: item.summaryEn || item.summary || '',
    date: item.publishDate ? new Date(item.publishDate).toISOString().split('T')[0] : '',
    category: item.category,
    image: item.image || '',
    isFeatured: item.isFeatured || false,
    url: item.url || '',
  })).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);

  // Content Dictionary
  const content = {
    zh: {
      badge_official: 'Official Chinese Portal',
      badge_est: 'Est. 1986',
      hero_title_prefix: '精英大学',
      hero_subtitle: <>University of Achievers.<br/>以<span className="font-bold border-b-2 border-help-gold pb-1">卓越教育</span>成就成功人生，赋予生命非凡意义。</>,
      btn_apply: '开启申请之旅',
      btn_consult: '预约一对一咨询',
      stats_star: '世界大学星级评定',
      stats_exchange: '亚洲大学交换生排名',
      stats_verify: '学历受中留服认证',
      stats_scholar: '年度奖学金发放',
      empower_title: '精英赋能中心',
      empower_desc: <>专为中国学生打造的全周期成长体系。从语言突破到名校升学，从生活安顿到学业护航，我们提供的不止是教育，更是<span className="text-help-red font-bold">精英</span>未来。</>,
      empower_btn: '进入赋能中心',
      
      // Transfer Pathway
      prog_transfer_title: '名校跳板精英计划',
      prog_transfer_desc: '以马来西亚为起点，直通英澳等国百强名校。节省高达 60% 留学费用，获得与海外名校全程就读完全一致的学位证书。',
      tag_core: '核心项目',
      tag_100_credit: '100% 学分认可',
      tag_1_3_cost: '1/3留学成本',
      btn_view_pathway: '查看升学路径',

      // Accounting Pathway
      prog_acc_title: '会计专升本硕贯通',
      prog_acc_desc: '专为大专生设计的高效学历跃升通道。2年本科 + 1年硕士，并可获得ACCA证书和就业推荐。',
      tag_flagship: '旗舰主推',
      badge_acca_job: '含ACCA证书+就业推荐',
      tag_cscse: '中留服认证',
      tag_high_value: '极高性价比',
      tag_2_1_master: '2+1本硕连读',
      tag_job: '高薪就业推荐',
      btn_view_course: '查看课程详情',

      mod_onestop: '一站式留学护航',
      mod_onestop_desc: '首创“双导师”责任制（学术+生活）。透明化家校互联，医疗签证全托管，让家长安心。',
      mod_lang: 'MUET/IELTS 考点',
      mod_lang_desc: '校内官方授权考点，考官级名师授课。提供针对性备考训练，助您快速通过语言关。',
      mod_prep: '助学预备计划',
      mod_prep_desc: '1周学业预备班，3个月专升本衔接班。解决入学前的“水土不服”，提前适应全英教学适应性。',
      mod_intensive: '密集速成班',
      mod_intensive_desc: '21天高强度沉浸式体验。每日4小时密集训练，结合真实场景应用，快速突破口语瓶颈。',
      academic_title: '全学科卓越教育',
      academic_subtitle: '从商业巨子到心理学专家，从IT极客到教育先锋。七大学院，百余个专业，总有一个适合你的未来。',
      pathway_title: '不知道从何开始？',
      pathway_desc: '了解我们的升学阶梯，找到适合您当前学历的起跑线。',
      pathway_found: '预科 (Foundation)',
      pathway_deg: '本科 (Degree)',
      pathway_post: '硕士博士 (Master & PhD)',
      why_title: '数字解读精英',
      why_subtitle: 'Defining Excellence', 
      why_desc: '自1986年成立以来，精英大学始终保持着马来西亚高等教育的最高标准。我们的学位受中国教育部、MQA及全球专业机构（如ACCA, CPA, BPS）的多重认证。',
      why_star_desc: '在教学、就业率、国际化等8个维度均获满分评级。',
      why_talent_desc: '荣获全国毕业生就业力指数 6 星级评定。',
      why_mdec_desc: '获 Premier Digital Tech Institution (PDTI) 顶级认证。',
      life_title: '多彩校园生活',
      life_subtitle: '不仅是学习的场所，更是生活的舞台。',
      life_accom_title: '住宿与生活',
      life_accom_desc: '从校内现代化公寓到高端别墅，提供多种安全舒适的居住选择。',
      life_accom_btn: '探索住宿',
      life_club_title: '社团与活动',
      life_club_desc: '50+ 学生社团，年度舞会、文化之夜及体育嘉年华，释放你的激情。',
      life_club_btn: '查看活动',
      step_title: '简单 4 步，开启留学之旅',
      step_subtitle: '我们的招生团队将全程协助您的申请与签证办理。',
      step_1: '咨询评估', step_1_d: '联系顾问，进行学术背景与语言能力评估。',
      step_2: '提交申请', step_2_d: '准备成绩单、护照等材料，缴纳申请费。',
      step_3: '签证办理', step_3_d: '获得录取通知书 host 学校协助申请 EMGS 签证。',
      step_4: '行前准备', step_4_d: '预订机票与住宿，安排接机，顺利入境。',
      news_title: '最新动态',
      news_more: '查看更多',
      faculty_biz: '商业、经济与会计',
      faculty_psy: '心理学 (行为科学)',
      faculty_it: '计算与数字技术',
      faculty_comm: '传播与媒体',
      faculty_edu: '教育与语言',
      faculty_hos: '酒店与旅游',
      faculty_law: '犯罪学与法学',
      faculty_elm: 'ELM 研究生院'
    },
    en: {
      badge_official: 'Official Portal',
      badge_est: 'Est. 1986',
      hero_title_prefix: '',
      hero_subtitle: <>University of Achievers.<br/>To help people succeed in life and to live a life of significance through education.</>,
      btn_apply: 'Start Application',
      btn_consult: 'Book Consultation',
      stats_star: 'QS Star Rating',
      stats_exchange: 'No.1 Inbound Exchange',
      stats_verify: 'MQA Accredited',
      stats_scholar: 'Scholarships Awarded',
      empower_title: 'Elite Empowerment Centre',
      empower_desc: <>A comprehensive growth system designed for international students. From language mastery to university placement, and living support to academic guidance, we provide <span className="text-help-red font-bold">Elite</span> future pathways.</>,
      empower_btn: 'Enter Empowerment Centre',
      
      // Transfer Pathway
      prog_transfer_title: 'Global University Transfer Pathway',
      prog_transfer_desc: 'Start in Malaysia, graduate from Top 100 universities in UK/Australia. Save up to 60% on tuition fees while earning the exact same degree.',
      tag_core: 'Core Program',
      tag_100_credit: '100% Credit Transfer',
      tag_1_3_cost: '1/3 Overseas Cost',
      btn_view_pathway: 'View Pathway',

      // Accounting Pathway
      prog_acc_title: 'Accounting Diploma to Degree Pathway',
      prog_acc_desc: 'Efficient academic progression for diploma holders. 2 Years Degree + 1 Year Master, plus ACCA qualification and job placement support.',
      tag_flagship: 'Flagship',
      badge_acca_job: 'ACCA + Job Placement',
      tag_cscse: 'CSCSE Accredited',
      tag_high_value: 'High Value',
      tag_2_1_master: '2+1 Bachelor-to-Master',
      tag_job: 'Career Placement',
      btn_view_course: 'View Details',

      mod_onestop: 'One-Stop Study Support',
      mod_onestop_desc: 'Pioneering "Double Mentor" system (Academic + Life). Transparent home-school connection, medical and visa management.',
      mod_lang: 'MUET/IELTS Centre',
      mod_lang_desc: 'Official on-campus test centre with examiner-level tutors. Targeted preparation to help you pass language requirements quickly.',
      mod_prep: 'Study Prep Plan',
      mod_prep_desc: '1-week academic prep and 3-month bridging courses. Adapt to English-medium instruction before your degree starts.',
      mod_intensive: 'Intensive English Class',
      mod_intensive_desc: '21-day immersive experience. 4 hours daily intensive training combined with real-world scenarios to break language barriers.',
      academic_title: 'Academic Excellence',
      academic_subtitle: 'From Business to Psychology, IT to Education. 7 Faculties, 100+ programs. There is always a future for you.',
      pathway_title: 'Where to Start?',
      pathway_desc: 'Find the right starting line based on your current qualification.',
      pathway_found: 'Foundation',
      pathway_deg: 'Degree',
      pathway_post: 'Postgraduate & PhD', 
      why_title: 'Defining Excellence',
      why_subtitle: '', 
      why_desc: 'Since 1986, HELP University has maintained the highest standards in Malaysian higher education. Our degrees are recognized by MQA and global professional bodies (ACCA, CPA, BPS).',
      why_star_desc: 'Achieved 5-Star rating in 8 categories including Teaching, Employability, and Internationalization.',
      why_talent_desc: 'Awarded 6-Star Employability Rating by Talentbank.',
      why_mdec_desc: 'Premier Digital Tech Institution (PDTI) status awarded by MDEC.',
      life_title: 'Campus Life',
      life_subtitle: 'More than just a place to study, it is a place to live.',
      life_accom_title: 'Accommodation',
      life_accom_desc: 'From on-campus apartments to premium villas, offering safe and comfortable living options.',
      life_accom_btn: 'Explore Housing',
      life_club_title: 'Clubs & Activities',
      life_club_desc: '50+ student clubs, annual prom, cultural nights, and sports carnivals.',
      life_club_btn: 'View Activities',
      step_title: '4 Steps to Study Abroad',
      step_subtitle: 'Our admissions team will assist you throughout the application and visa process.',
      step_1: 'Consultation', step_1_d: 'Contact advisors for academic and language assessment.',
      step_2: 'Application', step_2_d: 'Submit transcripts and passport, pay application fee.',
      step_3: 'Visa Processing', step_3_d: 'Receive Offer Letter, school applies for EMGS visa.',
      step_4: 'Pre-Departure', step_4_d: 'Book flights and accommodation, arrange airport pickup.',
      news_title: 'Latest News',
      news_more: 'View More',
      faculty_biz: 'Business, Economics & Accounting',
      faculty_psy: 'Behavioral Sciences (Psychology)',
      faculty_it: 'Computing & Digital Tech',
      faculty_comm: 'Communication & Media',
      faculty_edu: 'Education & Languages',
      faculty_hos: 'Hospitality & Tourism',
      faculty_law: 'Crime & Criminology',
      faculty_elm: 'ELM Graduate School'
    }
  }[language];

  return (
    <div className="flex flex-col w-full animate-fade-in font-sans">
      
      {/* ==================== 1. HERO SECTION ==================== */}
      <div className="relative min-h-[600px] lg:h-[750px] flex items-center overflow-hidden bg-slate-900">
        
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 z-0">
           <img 
              src={heroImage} 
              alt="HELP University Campus" 
              className="w-full h-full object-cover transition-opacity duration-1000"
              /* Fixed: Changed setBgImage to setHeroImage as the state setter is named setHeroImage */
              onError={() => setHeroImage('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1920')}
           />
           {/* Gradient Overlay for Text Readability */}
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-slate-900/20"></div>
        </div>

        <div className="relative z-10 px-4 max-w-7xl mx-auto w-full flex flex-col justify-center h-full pt-16 pb-20">
           <div className="max-w-4xl animate-fade-in-up">
              <div className="flex items-center space-x-3 mb-6">
                 <span className="inline-block py-1.5 px-4 rounded-full bg-help-red text-white text-[10px] md:text-xs tracking-widest font-bold uppercase shadow-lg shadow-help-red/30">
                    {content.badge_official}
                 </span>
                 <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur text-white text-[10px] md:text-xs tracking-widest font-bold uppercase border border-white/20">
                    {content.badge_est}
                 </span>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
                 {content.hero_title_prefix} <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-help-red to-red-400">HELP University</span>
              </h1>
              <p className="text-lg md:text-2xl text-gray-100 font-light mb-10 max-w-2xl leading-relaxed drop-shadow-md">
                 {content.hero_subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button 
                  onClick={() => setView('admissions')}
                  className="px-10 py-4 bg-help-red text-white rounded-full font-bold text-base hover:bg-[#B51B22] transition-all shadow-xl shadow-help-red/20 flex items-center justify-center transform hover:-translate-y-1"
                >
                  <><GraduationCap className="mr-2 w-5 h-5"/> {content.btn_apply}</>
                </button>
                <button 
                  onClick={() => setView('contact')}
                  className="px-10 py-4 bg-white text-slate-900 rounded-full font-bold text-base hover:bg-gray-100 transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
                >
                  {content.btn_consult}
                </button>
              </div>
           </div>

           {/* Floating Stats Bar */}
           <div className="absolute bottom-0 left-0 w-full bg-white/10 backdrop-blur-md border-t border-white/10 hidden md:block">
              <div className="max-w-7xl mx-auto px-4 py-6">
                 <div className="grid grid-cols-4 gap-8 divide-x divide-white/20 text-white">
                    <div className="pl-4">
                       <div className="flex items-center space-x-1 text-help-gold mb-1">
                          <Award className="w-5 h-5 fill-current"/>
                          <span className="font-bold text-xl">QS 5-Star</span>
                       </div>
                       <p className="text-xs text-slate-300 uppercase tracking-wide">{content.stats_star}</p>
                    </div>
                    <div className="pl-8">
                       <div className="text-2xl font-bold mb-1">Top 1</div>
                       <p className="text-xs text-slate-300 uppercase tracking-wide">{content.stats_exchange}</p>
                    </div>
                    <div className="pl-8">
                       <div className="text-2xl font-bold mb-1">100%</div>
                       <p className="text-xs text-slate-300 uppercase tracking-wide">{content.stats_verify}</p>
                    </div>
                    <div className="pl-8">
                       <div className="text-2xl font-bold mb-1">RM 2M+</div>
                       <p className="text-xs text-slate-300 uppercase tracking-wide">{content.stats_scholar}</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* ==================== 2. ELITE EMPOWERMENT (The Core - 2+4 Layout) ==================== */}
      <div className="bg-slate-50 py-24">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
               <div>
                  <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-3 block">Special Support Program</span>
                  <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">{content.empower_title}</h2>
                  <p className="text-slate-500 text-lg max-w-2xl">
                     {content.empower_desc}
                  </p>
               </div>
               <button 
                  onClick={() => setView('empower')}
                  className="mt-6 md:mt-0 text-help-red font-bold flex items-center hover:translate-x-2 transition-transform bg-white px-6 py-2 rounded-full shadow-sm border border-slate-100"
               >
                  {content.empower_btn} <ArrowRight className="ml-2 w-5 h-5"/>
               </button>
            </div>

            {/* 2+4 Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               
               {/* --- Row 1: Flagship Programs (Span 2 cols on Desktop) --- */}
               
               {/* 1. Transfer Pathway (Large) */}
               <div 
                  onClick={() => setView('empower-transfer')}
                  className="lg:col-span-2 bg-gradient-to-br from-indigo-900 to-purple-800 text-white rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1 min-h-[320px] border-t border-white/10"
               >
                  {/* Depth Effects */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[60px] -mr-16 -mt-16 group-hover:bg-white/10 transition-colors"></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                  
                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <div>
                        <div className="flex items-center gap-2 mb-4">
                           <span className="bg-white/20 text-indigo-100 text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide">{content.tag_core}</span>
                           <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded">1+2 / 2+1</span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 group-hover:text-indigo-200 transition-colors">{content.prog_transfer_title}</h3>
                        <p className="text-indigo-100/90 text-sm md:text-base max-w-md leading-relaxed mb-6">
                           {content.prog_transfer_desc}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">QS Top 100</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_100_credit}</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_1_3_cost}</span>
                        </div>
                        
                        <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center transition-all w-fit border border-white/10">
                           {content.btn_view_pathway} <ArrowRight className="ml-2 w-4 h-4"/>
                        </button>
                     </div>
                     <Plane className="absolute bottom-6 right-6 w-24 h-24 text-white/5 group-hover:text-white/10 transition-colors -rotate-12"/>
                  </div>
               </div>

               {/* 2. Accounting (Large) */}
               <div 
                  onClick={() => setView('accounting-special')}
                  className="lg:col-span-2 bg-gradient-to-br from-red-800 to-rose-900 text-white rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer shadow-xl transition-all hover:shadow-2xl hover:-translate-y-1 min-h-[320px] border-t border-white/10"
               >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-help-gold/10 rounded-full blur-[60px] -mr-16 -mt-16 group-hover:bg-help-gold/20 transition-colors"></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>

                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <div>
                        <div className="flex items-center gap-2 mb-4">
                           <span className="bg-white/20 text-red-100 text-[10px] font-bold px-2 py-1 rounded border border-white/10 uppercase tracking-wide">{content.tag_flagship}</span>
                           <span className="bg-help-gold text-slate-900 text-[10px] font-bold px-2 py-1 rounded">{content.badge_acca_job}</span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 group-hover:text-help-gold transition-colors">{content.prog_acc_title}</h3>
                        <p className="text-white/80 text-sm md:text-base max-w-md leading-relaxed mb-6">
                           {content.prog_acc_desc}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">ACCA</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_cscse}</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_high_value}</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_2_1_master}</span>
                           <span className="text-xs bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-sm border border-white/5">{content.tag_job}</span>
                        </div>

                        <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-5 py-2.5 rounded-full text-sm font-bold flex items-center transition-all w-fit border border-white/10">
                           {content.btn_view_course} <ArrowRight className="ml-2 w-4 h-4"/>
                        </button>
                     </div>
                     <Briefcase className="absolute bottom-6 right-6 w-24 h-24 text-white/5 group-hover:text-white/10 transition-colors"/>
                  </div>
               </div>

               {/* --- Row 2: Support Modules (Span 1 col on Desktop) --- */}

               {/* 3. One-Stop Escort */}
               <div 
                  onClick={() => setView('empower-onestop')}
                  className="bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-3xl p-6 relative overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-t border-white/20"
               >
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 text-white backdrop-blur-sm shadow-inner">
                        <Shield className="w-6 h-6"/>
                     </div>
                     <h4 className="text-lg font-bold mb-2">{content.mod_onestop}</h4>
                     <p className="text-orange-50 text-xs leading-relaxed mb-4 h-16">
                        {content.mod_onestop_desc}
                     </p>
                     <ArrowRight className="w-5 h-5 self-end opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
               </div>

               {/* 4. Language/IELTS */}
               <div 
                  onClick={() => setView('empower-language')}
                  className="bg-gradient-to-br from-teal-500 to-emerald-700 text-white rounded-3xl p-6 relative overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-t border-white/20"
               >
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 text-white backdrop-blur-sm shadow-inner">
                        <Globe className="w-6 h-6"/>
                     </div>
                     <h4 className="text-lg font-bold mb-2">{content.mod_lang}</h4>
                     <p className="text-teal-50 text-xs leading-relaxed mb-4 h-16">
                        {content.mod_lang_desc}
                     </p>
                     <ArrowRight className="w-5 h-5 self-end opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
               </div>

               {/* 5. Study Prep Plan */}
               <div 
                  onClick={() => setView('prep')}
                  className="bg-gradient-to-br from-emerald-500 to-green-700 text-white rounded-3xl p-6 relative overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-t border-white/20"
               >
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 text-white backdrop-blur-sm shadow-inner">
                        <Rocket className="w-6 h-6"/>
                     </div>
                     <h4 className="text-lg font-bold mb-2">{content.mod_prep}</h4>
                     <p className="text-emerald-50 text-xs leading-relaxed mb-4 h-16">
                        {content.mod_prep_desc}
                     </p>
                     <ArrowRight className="w-5 h-5 self-end opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
               </div>

               {/* 6. Intensive Class */}
               <div 
                  onClick={() => setView('intensive')}
                  className="bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-3xl p-6 relative overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all border-t border-white/20"
               >
                  <div className="relative z-10">
                     <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4 text-white backdrop-blur-sm shadow-inner">
                        <Zap className="w-6 h-6"/>
                     </div>
                     <h4 className="text-lg font-bold mb-2">{content.mod_intensive}</h4>
                     <p className="text-cyan-50 text-xs leading-relaxed mb-4 h-16">
                        {content.mod_intensive_desc}
                     </p>
                     <ArrowRight className="w-5 h-5 self-end opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all"/>
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
               </div>

            </div>
         </div>
      </div>

      {/* 3. ACADEMIC LANDSCAPE ==================== */}
      <div className="bg-white py-24">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{content.academic_title}</h2>
               <div className="w-20 h-1.5 bg-help-red mx-auto rounded-full mb-6"></div>
               <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                  {content.academic_subtitle}
               </p>
            </div>

            {/* Faculties Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
               {[
                  { id: 'business', label: content.faculty_biz, icon: <Briefcase/>, color: 'text-red-600', bg: 'bg-red-50' },
                  { id: 'behavioral', label: content.faculty_psy, icon: <Users/>, color: 'text-teal-600', bg: 'bg-teal-50' },
                  { id: 'computing', label: content.faculty_it, icon: <Zap/>, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { id: 'communication', label: content.faculty_comm, icon: <Mic/>, color: 'text-orange-500', bg: 'bg-orange-50' },
                  { id: 'education', label: content.faculty_edu, icon: <BookOpen/>, color: 'text-amber-500', bg: 'bg-amber-50' },
                  { id: 'hospitality', label: content.faculty_hos, icon: <Coffee/>, color: 'text-yellow-600', bg: 'bg-yellow-50' },
                  { id: 'criminology', label: content.faculty_law, icon: <Shield/>, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { id: 'postgrad', label: content.faculty_elm, icon: <Award/>, color: 'text-slate-700', bg: 'bg-slate-100', isPostgrad: true },
               ].map((f) => (
                  <div 
                     key={f.id} 
                     onClick={() => setView(f.isPostgrad ? 'pathway-postgrad' : `faculty-${f.id}`)} 
                     className="group flex flex-col items-center p-6 rounded-2xl border border-slate-100 hover:shadow-xl transition-all cursor-pointer hover:-translate-y-2 bg-white text-center"
                  >
                     <div className={`w-16 h-16 ${f.bg} rounded-full flex items-center justify-center mb-4 ${f.color} group-hover:scale-110 transition-transform`}>
                        {React.cloneElement(f.icon as React.ReactElement<{className?: string}>, { className: "w-8 h-8" })}
                     </div>
                     <h4 className="font-bold text-slate-800 text-sm md:text-base group-hover:text-help-red transition-colors">{f.label}</h4>
                  </div>
               ))}
            </div>

            {/* Pathway Strip - Updated Background */}
            <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-[2rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
               <div className="relative z-10 mb-6 md:mb-0">
                  <h3 className="text-2xl font-bold mb-2">{content.pathway_title}</h3>
                  <p className="text-white/80">{content.pathway_desc}</p>
               </div>
               
               {/* Mobile Layout Adjustment: Vertical stack on mobile, Row on Desktop */}
               <div className="relative z-10 grid grid-cols-1 sm:flex gap-3 w-full md:w-auto">
                  <button 
                     onClick={() => setView('pathway-foundation')} 
                     className="px-6 py-3 bg-white/10 border border-white/20 rounded-full font-bold hover:bg-white hover:text-blue-700 transition-all text-sm w-full sm:w-auto flex items-center justify-center"
                  >
                     {content.pathway_found}
                  </button>
                  <button 
                     onClick={() => setView('pathway-degree')} 
                     className="px-6 py-3 bg-white/10 border border-white/20 rounded-full font-bold hover:bg-white hover:text-blue-700 transition-all text-sm w-full sm:w-auto flex items-center justify-center"
                  >
                     {content.pathway_deg}
                  </button>
                  <button 
                     onClick={() => setView('pathway-postgrad')} 
                     className="px-6 py-3 bg-help-gold text-slate-900 rounded-full font-bold hover:bg-white transition-all text-sm shadow-lg w-full sm:w-auto flex items-center justify-center"
                  >
                     {content.pathway_post}
                  </button>
               </div>
            </div>
         </div>
      </div>

      {/* ==================== 4. WHY US / STATISTICS ==================== */}
      <div className="bg-help-red/5 border-y border-help-red/10 py-24">
         <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
               <div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                     {content.why_title}
                     {content.why_subtitle && <><br/><span className="text-help-red">{content.why_subtitle}</span></>}
                  </h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                     {content.why_desc}
                  </p>
                  
                  <div className="space-y-6">
                     <div className="flex items-start">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-help-gold shadow-sm mr-4 flex-shrink-0">
                           <Award className="w-6 h-6"/>
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-lg">QS 5-Star</h4>
                           <p className="text-sm text-slate-500 mt-1">{content.why_star_desc}</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-sm mr-4 flex-shrink-0">
                           <Users className="w-6 h-6"/>
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-lg">Talentbank Choice</h4>
                           <p className="text-sm text-slate-500 mt-1">{content.why_talent_desc}</p>
                        </div>
                     </div>
                     <div className="flex items-start">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-sm mr-4 flex-shrink-0">
                           <CheckCircle className="w-6 h-6"/>
                        </div>
                        <div>
                           <h4 className="font-bold text-slate-900 text-lg">MDEC PDTI</h4>
                           <p className="text-sm text-slate-500 mt-1">{content.why_mdec_desc}</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="relative">
                  <div className="absolute inset-0 bg-help-red/10 rounded-[3rem] transform rotate-3"></div>
                  <img 
                     src="https://images.help-education.com/helppage/home/home_discuss.webp" 
                     className="relative rounded-[3rem] shadow-2xl w-full h-[500px] object-cover"
                     alt="Students Discussion"
                  />
                  <div className="absolute bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
                     <div className="flex items-center mb-2">
                        <div className="flex -space-x-2">
                           <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                              <img src="https://images.help-education.com/helppage/home/alumni_1.webp" alt="Alumni 1" className="w-full h-full object-cover"/>
                           </div>
                           <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                              <img src="https://images.help-education.com/helppage/home/alumni_2.webp" alt="Alumni 2" className="w-full h-full object-cover"/>
                           </div>
                           <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
                              <img src="https://images.help-education.com/helppage/home/alumni_3.webp" alt="Alumni 3" className="w-full h-full object-cover"/>
                           </div>
                        </div>
                        <span className="ml-3 text-sm font-bold text-slate-600">10,000+ Alumni</span>
                     </div>
                     <p className="text-xs text-slate-400">Join our global network of achievers.</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* ==================== 5. CAMPUS LIFE ==================== */}
      <div className="py-24 max-w-7xl mx-auto px-4">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{content.life_title}</h2>
            <p className="text-slate-500">{content.life_subtitle}</p>
         </div>

         <div className="grid md:grid-cols-2 gap-8">
            <div 
               onClick={() => setView('life-accommodation')}
               className="group relative h-80 rounded-[2rem] overflow-hidden cursor-pointer shadow-lg"
            >
               <img src="https://images.help-education.com/helppage/life/villa_subang1.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Accommodation"/>
               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{content.life_accom_title}</h3>
                  <p className="text-slate-200 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                     {content.life_accom_desc}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center">
                     {content.life_accom_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>

            <div 
               onClick={() => setView('life-activities')}
               className="group relative h-80 rounded-[2rem] overflow-hidden cursor-pointer shadow-lg"
            >
               <img src="https://images.help-education.com/helppage/life/club_cover.webp" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activities"/>
               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{content.life_club_title}</h3>
                  <p className="text-slate-200 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                     {content.life_club_desc}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center">
                     {content.life_club_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>
         </div>
      </div>

      {/* ==================== 6. ADMISSION PROCESS ==================== */}
      <div className="relative py-24 text-white">
         <div className="absolute inset-0">
            <img 
               src="https://images.help-education.com/helppage/home/malaysia_night.webp" 
               className="w-full h-full object-cover"
               alt="Malaysia Night Scene"
            />
            <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-white">{content.step_title}</h2>
               <p className="text-white/80">{content.step_subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
               <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-blue-400/30 -z-10"></div>
               
               {[
                  { step: '01', title: content.step_1, desc: content.step_1_d },
                  { step: '02', title: content.step_2, desc: content.step_2_d },
                  { step: '03', title: content.step_3, desc: content.step_3_d },
                  { step: '04', title: content.step_4, desc: content.step_4_d },
               ].map((s, i) => (
                  <div key={i} className="flex flex-col items-center text-center group">
                     <div className="w-24 h-24 rounded-full bg-blue-800 border-4 border-blue-600 flex items-center justify-center text-3xl font-black text-help-gold mb-6 group-hover:border-help-red group-hover:bg-help-red group-hover:text-white transition-all shadow-xl z-10 relative">
                        {s.step}
                     </div>
                     <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                     <p className="text-sm text-white/90 leading-relaxed px-4">{s.desc}</p>
                  </div>
               ))}
            </div>

            <div className="mt-16 text-center">
               <button onClick={() => setView('admissions')} className="bg-help-red text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-white hover:text-help-red transition-all">
                  {language === 'zh' ? '查看详细申请指南' : 'View Full Guide'}
               </button>
            </div>
         </div>
      </div>

      {/* ==================== 7. NEWS & UPDATES - Updated: Redirect with ID ==================== */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-serif font-bold text-slate-900">{content.news_title}</h2>
            <button onClick={() => setView('news')} className="text-help-red font-bold flex items-center hover:translate-x-2 transition-transform">
               {content.news_more} <ArrowRight className="ml-2 w-4 h-4"/>
            </button>
         </div>
         <div className="grid md:grid-cols-3 gap-8">
            {newsLoading ? (
               <div className="col-span-3 flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-help-red" />
               </div>
            ) : latestNews.length === 0 ? (
               <div className="col-span-3 text-center py-12 text-slate-500">
                  {language === 'zh' ? '暂无新闻' : 'No news available'}
               </div>
            ) : (
               latestNews.map((n, i) => (
                  <div key={n.id} className="group cursor-pointer" onClick={() => setView(`news-detail-${n.id}`)}>
                     <div className="rounded-xl overflow-hidden mb-4 shadow-md h-56 bg-slate-50">
                        {n.image ? (
                           <img src={n.image} alt={n.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                        ) : (
                           <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                              <BookOpen className="w-12 h-12" />
                           </div>
                        )}
                     </div>
                     <div className="flex items-center text-xs text-slate-400 mb-2">
                        <Clock className="w-3 h-3 mr-1"/> {n.date}
                     </div>
                     <h3 className="font-bold text-slate-900 group-hover:text-help-red transition-colors leading-tight line-clamp-2">
                       {language === 'zh' ? n.title : n.titleEn}
                     </h3>
                     <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                       {language === 'zh' ? n.summary : n.summaryEn}
                     </p>
                  </div>
               ))
            )}
         </div>
      </div>

    </div>
  );
};