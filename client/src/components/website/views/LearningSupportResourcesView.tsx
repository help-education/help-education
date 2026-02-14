
import React, { useState } from 'react';
import { 
  Book, 
  Wifi, 
  Briefcase, 
  Heart, 
  Search, 
  Monitor, 
  Users, 
  Coffee, 
  Calendar, 
  FileText, 
  Headphones, 
  Database,
  ArrowRight,
  HelpCircle,
  Globe,
  Plane,
  MapPin,
  CheckCircle,
  Compass,
  Award
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface LearningSupportResourcesViewProps {
  onNavigate?: (path: string[]) => void;
}

export const LearningSupportResourcesView: React.FC<LearningSupportResourcesViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'library' | 'it' | 'career' | 'spc' | 'wellbeing'>('library');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const partners = {
    uk: ['University of Bristol', 'University of Leeds', 'Cardiff University', 'University of Liverpool', 'Queen’s University Belfast', 'University of Sheffield', 'UWE Bristol', 'University of Essex'],
    aus: ['The University of Queensland', 'The University of Melbourne', 'UNSW Sydney', 'Australian National University', 'Macquarie University', 'University of South Australia', 'Griffith University', 'Swinburne University'],
    others: ['University of Waterloo (Canada)', 'University of Alberta (Canada)', 'University of Otago (NZ)', 'University of Nebraska-Lincoln (USA)', 'Dublin Business School (Ireland)']
  };

  const t = {
    zh: {
      badge: 'Student Success Center',
      title: '学习支持与资源',
      subtitle: <>从学术资源到职业规划，从心理关怀到全球升学，<br className="hidden md:block"/>我们构建全方位的<span className="font-bold text-indigo-300">支持生态系统</span>，助您成就卓越。</>,
      tab_lib: '图书馆',
      tab_it: 'IT 服务',
      tab_career: '职业发展',
      tab_spc: '升学安置',
      tab_wellbeing: '心理关怀',
      
      lib_title: 'Curie Library & The Hive',
      lib_desc: '精英大学图书馆不仅仅是藏书之地，更是激发灵感的知识枢纽。我们拥有两大核心学习空间：传统的 <strong>Curie Library</strong>（专注于深度阅读与研究）和现代化的 <strong>The Hive</strong>（专注于协作学习与社交）。',
      lib_1_t: '海量数字资源', lib_1_d: '24/7 访问 EBSCO, ProQuest, Emerald 等全球顶级学术数据库，数百万篇期刊论文触手可及。',
      lib_2_t: '讨论室与静音区', lib_2_d: '配备多媒体设备的封闭式小组讨论室，以及谢绝电子设备的深度静音阅读区。',
      lib_c1_t: '电脑工作站', lib_c1_d: '配备高性能 PC 与 Mac，安装有 SPSS, Adobe CC 等专业软件供学生免费使用。',
      lib_c2_t: '学习咖啡角', lib_c2_d: '位于 The Hive 区域，提供舒适沙发与咖啡服务，让学习氛围更加轻松惬意。',
      lib_c3_t: '视听多媒体室', lib_c3_d: '拥有丰富的纪录片与教学录像馆藏，支持个人或小组观看。',

      it_title: 'LMS 数字化学习平台',
      it_desc: '精英大学采用国际领先的 <strong>Learning Management System (LMS)</strong>。即使不在教室，您也可以随时随地访问课程讲义、提交作业、参与论坛讨论及回看课堂录像。',
      it_btn: '查看 LMS 演示指南',
      it_1_t: '全校 5G/WiFi 6 覆盖', it_1_d: '高速稳定的网络连接，支持多设备同时接入。',
      it_2_t: 'Office 365 教育版', it_2_d: '所有在籍学生免费享有 1TB 云存储及正版 Office 套件。',
      it_3_t: 'IT Helpdesk', it_3_d: '位于图书馆一楼的 IT 服务台，协助解决账号与设备问题。',

      career_badge: 'CareerSense @ HELP',
      career_title: '您的职业生涯，从入学第一天开始',
      career_desc: 'CareerSense 是精英大学的就业支持中心。我们通过职业测评、技能工作坊和行业联系，致力于提升毕业生的就业竞争力，确保您成为行业首选人才。',
      c_1_t: '职业探索与测评', c_1_d: '提供专业的职业兴趣与性格测试，帮助您清晰定位职业方向，制定个人发展计划 (IDP)。',
      c_2_t: '就业力工作坊', c_2_d: '定期举办简历 (CV) 撰写、求职信指导、模拟面试及职场礼仪培训，提升软技能。',
      c_3_t: '校园招聘与网络', c_3_d: '每年举办大型职业博览会 (Career Fair)，邀请百余家跨国企业进驻，提供直接面试机会。',
      c_4_t: '实习与行业安置', c_4_d: '协助寻找与专业匹配的实习机会。通过 Co-op 项目，许多学生在毕业前即获得正式录用。',

      spc_badge: 'Student Placement Centre (SPC)',
      spc_title: '通往全球名校的跳板',
      spc_desc: '学生安置中心 (SPC) 是您实现全球教育梦想的得力助手。我们专注于协助学生通过学分转移 (Credit Transfer) 课程前往英国、澳大利亚、新西兰、美国及加拿大等国的顶尖大学深造。',
      spc_list: ['个性化选校与申请指导', '学分转移评估与映射', '海外签证与住宿安排协助', '独家奖学金与学费优惠'],
      spc_btn: '预约升学顾问',
      spc_partner: '精选合作名校 (Partner Universities)',
      spc_more: '查看完整名校跳板计划',

      wb_title: '心理咨询服务中心 (CPCS)',
      wb_intro: '依托精英大学享誉亚洲的心理学系，我们建立了向全校学生及公众开放的专业心理咨询中心 (CPCS)。',
      wb_desc: '留学生活难免伴随着压力与挑战。无论您面临学业焦虑、文化适应困难还是人际关系困扰，我们的注册辅导员与临床心理学硕士实习生都会在这里倾听您的声音，提供保密、专业的支持。',
      wb_btn: '预约咨询',
      wb_confidential: '完全保密',
      wb_1_t: '同伴互助计划', wb_1_d: '由高年级学长学姐组成的 Peer Support Group，帮助新生快速融入校园生活。',
      wb_2_t: '心理健康周', wb_2_d: '定期举办讲座、工作坊与解压活动，提升全校师生的心理健康意识。',
      wb_3_t: '倾听热线', wb_3_d: '设有专门的关怀热线，为需要紧急情绪疏导的学生提供及时的支持。',

      cta_title: '需要更多帮助？',
      cta_desc: '无论是学术、技术还是个人生活，精英大学的支持网络始终在您身边。',
      cta_btn: '联系学生服务中心'
    },
    en: {
      badge: 'Student Success Center',
      title: 'Learning Support & Resources',
      subtitle: <>From academic resources to career planning, mental wellness to global pathways,<br className="hidden md:block"/>we build a comprehensive <span className="font-bold text-indigo-300">support ecosystem</span> for your excellence.</>,
      tab_lib: 'Library',
      tab_it: 'IT Services',
      tab_career: 'Career',
      tab_spc: 'Placement',
      tab_wellbeing: 'Wellbeing',
      
      lib_title: 'Curie Library & The Hive',
      lib_desc: 'The HELP Library is more than a book repository; it is a knowledge hub that sparks inspiration. We have two core spaces: the traditional <strong>Curie Library</strong> (for deep reading and research) and the modern <strong>The Hive</strong> (for collaborative learning and socializing).',
      lib_1_t: 'Digital Resources', lib_1_d: '24/7 access to EBSCO, ProQuest, Emerald, and other top global academic databases.',
      lib_2_t: 'Discussion Rooms', lib_2_d: 'Multimedia-equipped discussion rooms and silent study zones.',
      lib_c1_t: 'Computer Labs', lib_c1_d: 'High-performance PCs & Macs with SPSS, Adobe CC, etc.',
      lib_c2_t: 'Study Cafe', lib_c2_d: 'Located in The Hive, offering coffee and a relaxed atmosphere.',
      lib_c3_t: 'Multimedia Room', lib_c3_d: 'Rich collection of documentaries and educational videos.',

      it_title: 'LMS Digital Learning Platform',
      it_desc: 'HELP uses a world-class <strong>Learning Management System (LMS)</strong>. Access lecture notes, submit assignments, and view recordings anytime, anywhere.',
      it_btn: 'View LMS Guide',
      it_1_t: 'Campus-wide 5G/WiFi 6', it_1_d: 'High-speed, stable connection for multiple devices.',
      it_2_t: 'Office 365 Education', it_2_d: '1TB cloud storage and official Office suite for all students.',
      it_3_t: 'IT Helpdesk', it_3_d: 'Located at the library, assisting with accounts and devices.',

      career_badge: 'CareerSense @ HELP',
      career_title: 'Your Career Starts on Day One',
      career_desc: 'CareerSense is HELP\'s career support centre. Through assessments, workshops, and industry links, we enhance graduate employability to ensure you become the industry\'s top choice.',
      c_1_t: 'Career Exploration', c_1_d: 'Professional interest and personality tests to define your path.',
      c_2_t: 'Employability Workshops', c_2_d: 'CV writing, cover letters, mock interviews, and etiquette training.',
      c_3_t: 'Career Fairs', c_3_d: 'Annual fairs with 100+ MNCs offering direct interview opportunities.',
      c_4_t: 'Internship Placement', c_4_d: 'Assistance in finding internships. Many students secure offers before graduation.',

      spc_badge: 'Student Placement Centre (SPC)',
      spc_title: 'Your Springboard to Global Universities',
      spc_desc: 'The SPC helps you realize your global education dreams. We specialize in assisting students with Credit Transfer pathways to top universities in the UK, Australia, NZ, USA, and Canada.',
      spc_list: ['Personalized University Selection', 'Credit Transfer Assessment', 'Visa & Accommodation Assistance', 'Exclusive Scholarships'],
      spc_btn: 'Book Consultation',
      spc_partner: 'Partner Universities',
      spc_more: 'View Full Transfer Pathway',

      wb_title: 'Centre for Psychological and Counselling Services (CPCS)',
      wb_intro: 'Backed by our renowned Psychology department, CPCS is open to all students and the public.',
      wb_desc: 'Study abroad comes with challenges. Whether it is academic stress, cultural adaptation, or relationship issues, our registered counselors and clinical trainees are here to listen and support you confidentially.',
      wb_btn: 'Book Session',
      wb_confidential: 'Strictly Confidential',
      wb_1_t: 'Peer Support', wb_1_d: 'Peer Support Group to help freshers adapt quickly.',
      wb_2_t: 'Mental Health Week', wb_2_d: 'Regular talks and workshops to raise awareness.',
      wb_3_t: 'Listening Ear', wb_3_d: 'Hotline for students needing immediate emotional support.',

      cta_title: 'Need More Help?',
      cta_desc: 'Whether academic, technical, or personal, HELP\'s support network is always here for you.',
      cta_btn: 'Contact Student Services'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1920" 
            alt="Students Studying in Library" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-indigo-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-indigo-100 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            <button 
              onClick={() => setActiveTab('library')}
              className={`px-5 py-2.5 rounded-full font-bold transition-all flex items-center text-sm ${activeTab === 'library' ? 'bg-white text-indigo-900 shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               <Book className="w-4 h-4 mr-2"/> {t.tab_lib}
            </button>
            <button 
              onClick={() => setActiveTab('it')}
              className={`px-5 py-2.5 rounded-full font-bold transition-all flex items-center text-sm ${activeTab === 'it' ? 'bg-white text-indigo-900 shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               <Wifi className="w-4 h-4 mr-2"/> {t.tab_it}
            </button>
            <button 
              onClick={() => setActiveTab('career')}
              className={`px-5 py-2.5 rounded-full font-bold transition-all flex items-center text-sm ${activeTab === 'career' ? 'bg-white text-indigo-900 shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               <Briefcase className="w-4 h-4 mr-2"/> {t.tab_career}
            </button>
            <button 
              onClick={() => setActiveTab('spc')}
              className={`px-5 py-2.5 rounded-full font-bold transition-all flex items-center text-sm ${activeTab === 'spc' ? 'bg-white text-indigo-900 shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               <Globe className="w-4 h-4 mr-2"/> {t.tab_spc}
            </button>
            <button 
              onClick={() => setActiveTab('wellbeing')}
              className={`px-5 py-2.5 rounded-full font-bold transition-all flex items-center text-sm ${activeTab === 'wellbeing' ? 'bg-white text-indigo-900 shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               <Heart className="w-4 h-4 mr-2"/> {t.tab_wellbeing}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        
        {/* TAB: LIBRARY */}
        {activeTab === 'library' && (
          <div className="animate-fade-in space-y-16">
             <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2">
                   <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.lib_title}</h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: t.lib_desc }} />
                   <ul className="space-y-4">
                      <li className="flex items-start">
                         <div className="bg-indigo-100 p-2 rounded-lg mr-4 text-indigo-600"><Database className="w-5 h-5"/></div>
                         <div>
                            <h4 className="font-bold text-slate-900">{t.lib_1_t}</h4>
                            <p className="text-sm text-slate-500">{t.lib_1_d}</p>
                         </div>
                      </li>
                      <li className="flex items-start">
                         <div className="bg-indigo-100 p-2 rounded-lg mr-4 text-indigo-600"><Users className="w-5 h-5"/></div>
                         <div>
                            <h4 className="font-bold text-slate-900">{t.lib_2_t}</h4>
                            <p className="text-sm text-slate-500">{t.lib_2_d}</p>
                         </div>
                      </li>
                   </ul>
                </div>
                <div className="lg:w-1/2 relative">
                   <div className="absolute inset-0 bg-indigo-200 rounded-[2rem] transform rotate-3 scale-95"></div>
                   <img src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800" className="relative rounded-[2rem] shadow-2xl w-full object-cover h-[400px]" alt="Library"/>
                </div>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all group">
                   <Monitor className="w-10 h-10 text-indigo-500 mb-4 group-hover:scale-110 transition-transform"/>
                   <h4 className="font-bold text-lg text-slate-900 mb-2">{t.lib_c1_t}</h4>
                   <p className="text-sm text-slate-600">{t.lib_c1_d}</p>
                </div>
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all group">
                   <Coffee className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform"/>
                   <h4 className="font-bold text-lg text-slate-900 mb-2">{t.lib_c2_t}</h4>
                   <p className="text-sm text-slate-600">{t.lib_c2_d}</p>
                </div>
                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 hover:shadow-lg transition-all group">
                   <Headphones className="w-10 h-10 text-teal-500 mb-4 group-hover:scale-110 transition-transform"/>
                   <h4 className="font-bold text-lg text-slate-900 mb-2">{t.lib_c3_t}</h4>
                   <p className="text-sm text-slate-600">{t.lib_c3_d}</p>
                </div>
             </div>
          </div>
        )}

        {/* TAB: IT SERVICES */}
        {activeTab === 'it' && (
          <div className="animate-fade-in space-y-16">
             <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[100px] opacity-30 -mr-20 -mt-20"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                   <div className="md:w-1/2">
                      <h2 className="text-3xl font-serif font-bold mb-6">{t.it_title}</h2>
                      <p className="text-slate-300 text-lg leading-relaxed mb-8" dangerouslySetInnerHTML={{ __html: t.it_desc }} />
                      <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-blue-900 transition-colors">
                         {t.it_btn}
                      </button>
                   </div>
                   <div className="md:w-1/2 bg-white/10 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                      <ul className="space-y-6">
                         <li className="flex items-center">
                            <Wifi className="w-8 h-8 text-blue-400 mr-4"/>
                            <div>
                               <h4 className="font-bold text-lg">{t.it_1_t}</h4>
                               <p className="text-xs text-slate-400">{t.it_1_d}</p>
                            </div>
                         </li>
                         <li className="flex items-center">
                            <Globe className="w-8 h-8 text-blue-400 mr-4"/>
                            <div>
                               <h4 className="font-bold text-lg">{t.it_2_t}</h4>
                               <p className="text-xs text-slate-400">{t.it_2_d}</p>
                            </div>
                         </li>
                         <li className="flex items-center">
                            <HelpCircle className="w-8 h-8 text-blue-400 mr-4"/>
                            <div>
                               <h4 className="font-bold text-lg">{t.it_3_t}</h4>
                               <p className="text-xs text-slate-400">{t.it_3_d}</p>
                            </div>
                         </li>
                      </ul>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* TAB: CAREER */}
        {activeTab === 'career' && (
          <div className="animate-fade-in space-y-16">
             <div className="text-center max-w-3xl mx-auto">
                <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.career_badge}</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.career_title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                   {t.career_desc}
                </p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-500 transition-colors group">
                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Compass className="w-6 h-6"/>
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2">{t.c_1_t}</h4>
                   <p className="text-sm text-slate-500">{t.c_1_d}</p>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-500 transition-colors group">
                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <FileText className="w-6 h-6"/>
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2">{t.c_2_t}</h4>
                   <p className="text-sm text-slate-500">{t.c_2_d}</p>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-500 transition-colors group">
                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Users className="w-6 h-6"/>
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2">{t.c_3_t}</h4>
                   <p className="text-sm text-slate-500">{t.c_3_d}</p>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-blue-500 transition-colors group">
                   <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Briefcase className="w-6 h-6"/>
                   </div>
                   <h4 className="font-bold text-slate-900 mb-2">{t.c_4_t}</h4>
                   <p className="text-sm text-slate-500">{t.c_4_d}</p>
                </div>
             </div>
          </div>
        )}

        {/* TAB: SPC */}
        {activeTab === 'spc' && (
          <div className="animate-fade-in space-y-16">
             <div className="bg-indigo-50 rounded-[3rem] p-10 md:p-16 border border-indigo-100">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                   <div className="md:w-1/2">
                      <div className="inline-flex items-center space-x-2 text-indigo-600 font-bold mb-4 bg-white px-3 py-1 rounded-full shadow-sm">
                         <Globe className="w-4 h-4"/>
                         <span className="uppercase tracking-widest text-xs">{t.spc_badge}</span>
                      </div>
                      <h2 className="text-3xl font-serif font-bold text-indigo-900 mb-6">{t.spc_title}</h2>
                      <p className="text-indigo-800 text-lg leading-relaxed mb-6">
                         {t.spc_desc}
                      </p>
                      <ul className="space-y-3 mb-8">
                         {t.spc_list.map((item, i) => (
                            <li key={i} className="flex items-center text-indigo-700 font-medium"><CheckCircle className="w-5 h-5 mr-3 text-indigo-500"/> {item}</li>
                         ))}
                      </ul>
                      <button onClick={() => navigate(['contact'])} className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors shadow-lg">
                         {t.spc_btn}
                      </button>
                   </div>
                   <div className="md:w-1/2">
                      <div className="bg-white p-8 rounded-3xl shadow-xl border border-indigo-50">
                         <h4 className="font-bold text-slate-900 mb-6 flex items-center text-lg">
                            <Award className="w-6 h-6 text-help-gold mr-2"/> {t.spc_partner}
                         </h4>
                         
                         <div className="space-y-6">
                            <div>
                               <div className="flex items-center mb-2">
                                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs mr-3">UK</div>
                                  <h5 className="font-bold text-slate-800 text-sm">{language === 'zh' ? '英国 (UK)' : 'United Kingdom'}</h5>
                               </div>
                               <div className="flex flex-wrap gap-2">
                                  {partners.uk.map((u, i) => (
                                     <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">{u}</span>
                                  ))}
                               </div>
                            </div>
                            
                            <div>
                               <div className="flex items-center mb-2">
                                  <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-xs mr-3">AUS</div>
                                  <h5 className="font-bold text-slate-800 text-sm">{language === 'zh' ? '澳大利亚 (AUS)' : 'Australia'}</h5>
                               </div>
                               <div className="flex flex-wrap gap-2">
                                  {partners.aus.map((u, i) => (
                                     <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">{u}</span>
                                  ))}
                               </div>
                            </div>

                            <div>
                               <div className="flex items-center mb-2">
                                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold text-xs mr-3">INT</div>
                                  <h5 className="font-bold text-slate-800 text-sm">{language === 'zh' ? '北美 & 其他' : 'North America & Others'}</h5>
                               </div>
                               <div className="flex flex-wrap gap-2">
                                  {partners.others.map((u, i) => (
                                     <span key={i} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">{u}</span>
                                  ))}
                               </div>
                            </div>
                         </div>
                         
                         <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                            <button onClick={() => navigate(['academics', 'transfer'])} className="text-indigo-600 text-sm font-bold hover:underline flex items-center justify-center">
                               {t.spc_more} <ArrowRight className="w-4 h-4 ml-1"/>
                            </button>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* TAB: WELLBEING */}
        {activeTab === 'wellbeing' && (
          <div className="animate-fade-in space-y-16">
             <div className="flex flex-col md:flex-row gap-12 items-center bg-teal-50 rounded-[3rem] p-10 md:p-16">
                <div className="md:w-1/2">
                   <h2 className="text-3xl font-serif font-bold text-teal-900 mb-6">{t.wb_title}</h2>
                   <p className="text-teal-800 text-lg leading-relaxed mb-8">
                      {t.wb_intro}
                   </p>
                   <p className="text-slate-600 mb-8 leading-relaxed">
                      {t.wb_desc}
                   </p>
                   <div className="flex gap-4">
                      <button onClick={() => navigate(['contact'])} className="bg-teal-600 text-white px-8 py-3 rounded-full font-bold hover:bg-teal-700 transition-colors shadow-lg">
                         {t.wb_btn}
                      </button>
                      <div className="flex items-center text-teal-700 font-bold px-4">
                         <Heart className="w-5 h-5 mr-2"/> {t.wb_confidential}
                      </div>
                   </div>
                </div>
                <div className="md:w-1/2">
                   <img src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500" alt="Counseling"/>
                </div>
             </div>

             <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                   <Users className="w-12 h-12 text-teal-500 mx-auto mb-4"/>
                   <h4 className="font-bold text-slate-900 mb-2">{t.wb_1_t}</h4>
                   <p className="text-sm text-slate-500">
                      {t.wb_1_d}
                   </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                   <Calendar className="w-12 h-12 text-teal-500 mx-auto mb-4"/>
                   <h4 className="font-bold text-slate-900 mb-2">{t.wb_2_t}</h4>
                   <p className="text-sm text-slate-500">
                      {t.wb_2_d}
                   </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
                   <Headphones className="w-12 h-12 text-teal-500 mx-auto mb-4"/>
                   <h4 className="font-bold text-slate-900 mb-2">{t.wb_3_t}</h4>
                   <p className="text-sm text-slate-500">
                      {t.wb_3_d}
                   </p>
                </div>
             </div>
          </div>
        )}

      </div>

      {/* 3. CTA */}
      <div className="bg-slate-50 border-t border-slate-200 py-16 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{t.cta_title}</h2>
            <p className="text-slate-500 mb-8">
               {t.cta_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-indigo-600 hover:text-indigo-600 transition-all">
                  {t.cta_btn}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
