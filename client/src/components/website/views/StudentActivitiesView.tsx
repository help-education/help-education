
import React, { useState } from 'react';
import { 
  Users, 
  Music, 
  Trophy, 
  BookOpen, 
  Heart, 
  Star, 
  Calendar, 
  ArrowRight, 
  Mic, 
  Camera, 
  Globe, 
  Smile
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface StudentActivitiesViewProps {
  onNavigate?: (path: string[]) => void;
}

export const StudentActivitiesView: React.FC<StudentActivitiesViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<'sports' | 'academic' | 'arts' | 'special'>('sports');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Campus Life & Clubs',
      title: '学生活动与社团',
      subtitle: <>大学生活不仅限于课堂。<br className="hidden md:block"/>在这里，探索激情，培养领导力，结识<span className="font-bold text-purple-300">一生的挚友</span>。</>,
      btn_explore: '探索社团列表',
      btn_dsa: '联系学生事务处 (DSA)',
      dsa_title: '学生事务处 (DSA)',
      dsa_sub: 'Department of Student Affairs',
      dsa_desc: 'DSA 是您校园生活的核心支持部门。我们的使命是通过丰富多彩的课外活动，促进学生的全面发展（全人教育）。我们负责管理所有学生社团，提供活动资金支持，并组织大型校园活动，如迎新周、职业博览会及文化庆典。',
      dsa_l1: '社团注册与管理', dsa_l2: '学生福利与咨询', dsa_l3: '职业发展支持',
      src_title: '学生代表理事会 (SRC)',
      src_sub: 'Student Representative Council',
      src_desc: 'SRC 是由学生选举产生的最高学生自治组织。它是学生群体与大学管理层之间的桥梁。SRC 致力于维护学生权益，提升校园设施，并组织各类能够增强学生凝聚力的活动。加入 SRC 是锻炼领导力与组织能力的最佳途径。',
      src_l1: '传达学生声音', src_l2: '参与校园决策', src_l3: '组织年度舞会与嘉年华',
      clubs_title: '探索多元化社团',
      cat_sport: '体育与竞技', cat_acad: '学术与专业', cat_art: '艺术与文化', cat_spec: '特殊兴趣与服务',
      why_title: '为什么应该加入社团？',
      why_desc: '不仅是为了好玩，更是为了未来的职业竞争力。',
      why_1: '领导力培养', why_1d: '通过组织活动、管理预算和领导团队，您将获得宝贵的管理经验，这是雇主最为看重的软技能之一。',
      why_2: '拓展人脉网络', why_2d: '结识来自不同专业、不同国家的朋友。这些校园时期建立的友谊，往往会成为您未来职业生涯中的宝贵资源。',
      why_3: '平衡学习与生活', why_3d: '劳逸结合是保持高效学习的关键。在紧张的学业之余，投身于自己热爱的兴趣活动，是释放压力的最佳方式。',
      event_title: '年度标志性活动',
      event_desc: '校园里永远不缺精彩瞬间',
      cta_title: '准备好丰富您的大学体验了吗？',
      cta_desc: '无论您有什么兴趣爱好，总有一个社团适合您。如果没有，DSA 将支持您创建一个！',
      cta_btn: '我想加入社团'
    },
    en: {
      badge: 'Campus Life & Clubs',
      title: 'Student Activities & Clubs',
      subtitle: <>University life is more than classrooms.<br className="hidden md:block"/>Here, explore passion, cultivate leadership, and make <span className="font-bold text-purple-300">friends for life</span>.</>,
      btn_explore: 'Explore Clubs',
      btn_dsa: 'Contact Student Affairs (DSA)',
      dsa_title: 'Department of Student Affairs (DSA)',
      dsa_sub: 'Department of Student Affairs',
      dsa_desc: 'DSA is the core support department for your campus life. Our mission is to promote holistic student development through diverse extracurricular activities. We manage all student clubs, provide funding support, and organize major campus events like Orientation Week and Career Fairs.',
      dsa_l1: 'Club Registration & Management', dsa_l2: 'Student Welfare & Counseling', dsa_l3: 'Career Development Support',
      src_title: 'Student Representative Council (SRC)',
      src_sub: 'Student Representative Council',
      src_desc: 'SRC is the highest student self-governing body elected by students. It acts as the bridge between the student body and university management. SRC advocates for student rights, improves campus facilities, and organizes events to enhance student unity.',
      src_l1: 'Voice of Students', src_l2: 'Campus Decision Making', src_l3: 'Annual Prom & Carnival',
      clubs_title: 'Explore Diverse Clubs',
      cat_sport: 'Sports & Competitive', cat_acad: 'Academic & Professional', cat_art: 'Arts & Culture', cat_spec: 'Special Interest & Service',
      why_title: 'Why Join a Club?',
      why_desc: 'Not just for fun, but for future career competitiveness.',
      why_1: 'Leadership Development', why_1d: 'Gain valuable management experience by organizing events and leading teams, a soft skill highly valued by employers.',
      why_2: 'Networking', why_2d: 'Meet friends from different majors and countries. Friendships built during campus years often become valuable resources in your future career.',
      why_3: 'Work-Life Balance', why_3d: 'Balancing work and rest is key to efficient learning. Engaging in hobbies you love is the best way to release stress.',
      event_title: 'Signature Annual Events',
      event_desc: 'The campus is never short of exciting moments.',
      cta_title: 'Ready to Enrich Your Experience?',
      cta_desc: 'Whatever your interest, there is a club for you. If not, DSA will support you to start one!',
      cta_btn: 'I Want to Join'
    }
  }[language];

  // Bilingual Club Names
  const clubs = {
    sports: [
      { zh: '篮球俱乐部', en: 'Basketball Club' },
      { zh: '足球/五人制足球社', en: 'Football/Futsal Club' },
      { zh: '羽毛球俱乐部', en: 'Badminton Club' },
      { zh: '排球俱乐部', en: 'Volleyball Club' },
      { zh: '啦啦队 (Sharkies)', en: 'Cheerleading (Sharkies)' },
      { zh: '游泳俱乐部', en: 'Swimming Club' },
      { zh: '跆拳道社', en: 'Taekwondo Club' },
      { zh: '躲避球俱乐部', en: 'Dodgeball Club' }
    ],
    academic: [
      { zh: '心理学学生会 (PSI)', en: 'Psychology Student Union (PSI)' },
      { zh: '商业学生会 (BUSS)', en: 'Business Student Union (BUSS)' },
      { zh: '法学会 (Law Society)', en: 'Law Society' },
      { zh: 'IT 极客社', en: 'IT Geeks Club' },
      { zh: '投资与金融社', en: 'Investment & Finance Club' },
      { zh: '创业俱乐部', en: 'Entrepreneurship Club' },
      { zh: '精英大学辩论队', en: 'HELP Debate Team' },
      { zh: '模拟联合国 (MUN)', en: 'Model United Nations (MUN)' }
    ],
    arts: [
      { zh: '音乐俱乐部', en: 'Music Club' },
      { zh: '舞蹈俱乐部', en: 'Dance Club' },
      { zh: '中华文化学会', en: 'Chinese Cultural Society' },
      { zh: '日本文化社', en: 'Japanese Cultural Club' },
      { zh: '摄影与电影社', en: 'Photography & Film Club' },
      { zh: '戏剧与表演艺术社', en: 'Drama & Performing Arts' },
      { zh: '国际学生协会', en: 'International Student Assoc.' },
      { zh: '韩国文化社', en: 'Korean Cultural Club' }
    ],
    special: [
      { zh: '社区服务社 (CRU)', en: 'Community Service (CRU)' },
      { zh: '基督徒团契 (CF)', en: 'Christian Fellowship (CF)' },
      { zh: '佛学会', en: 'Buddhist Society' },
      { zh: '扶轮社 (Rotaract)', en: 'Rotaract Club' },
      { zh: '环保与自然社', en: 'Eco & Nature Club' },
      { zh: '电子竞技社', en: 'Esports Club' },
      { zh: '棋盘游戏社', en: 'Board Games Club' },
      { zh: '国际演讲会 (Toastmasters)', en: 'Toastmasters Club' }
    ]
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Energetic & Youthful */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/life/club_cover.webp" 
            alt="Student Activities" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-purple-900/40"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-purple-600/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('clubs')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-purple-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-purple-600 transition-all shadow-xl shadow-purple-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_explore} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_dsa}
            </button>
          </div>
        </div>
      </div>

      {/* 2. DSA & SRC Intro */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-12">
            {/* DSA Card */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden group hover:shadow-lg transition-all">
               <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
               <div className="relative z-10">
                  <div className="flex items-center mb-6">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-purple-600 shadow-sm mr-4">
                        <Users className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.dsa_title}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase">{t.dsa_sub}</p>
                     </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                     {t.dsa_desc}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div> {t.dsa_l1}</li>
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div> {t.dsa_l2}</li>
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></div> {t.dsa_l3}</li>
                  </ul>
               </div>
            </div>

            {/* SRC Card */}
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 relative overflow-hidden group hover:shadow-lg transition-all">
               <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
               <div className="relative z-10">
                  <div className="flex items-center mb-6">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-red-600 shadow-sm mr-4">
                        <Star className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.src_title}</h3>
                        <p className="text-xs text-slate-500 font-bold uppercase">{t.src_sub}</p>
                     </div>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6 text-justify">
                     {t.src_desc}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-700">
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div> {t.src_l1}</li>
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div> {t.src_l2}</li>
                     <li className="flex items-center"><div className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></div> {t.src_l3}</li>
                  </ul>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Clubs Directory (Tabs) - UPDATED BACKGROUND */}
      <div id="clubs" className="relative py-24 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/life/club_back.webp" className="w-full h-full object-cover" alt="Clubs Background"/>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/95 via-purple-900/80 to-slate-900/80"></div>
         </div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{t.clubs_title}</h2>
               <div className="flex flex-wrap justify-center gap-4">
                  <button 
                     onClick={() => setActiveCategory('sports')}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all border ${activeCategory === 'sports' ? 'bg-orange-500 border-orange-500 text-white' : 'bg-transparent border-slate-400 text-slate-300 hover:border-orange-500 hover:text-orange-500'}`}
                  >
                     {t.cat_sport}
                  </button>
                  <button 
                     onClick={() => setActiveCategory('academic')}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all border ${activeCategory === 'academic' ? 'bg-blue-500 border-blue-500 text-white' : 'bg-transparent border-slate-400 text-slate-300 hover:border-blue-500 hover:text-blue-500'}`}
                  >
                     {t.cat_acad}
                  </button>
                  <button 
                     onClick={() => setActiveCategory('arts')}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all border ${activeCategory === 'arts' ? 'bg-purple-500 border-purple-500 text-white' : 'bg-transparent border-slate-400 text-slate-300 hover:border-purple-500 hover:text-purple-500'}`}
                  >
                     {t.cat_art}
                  </button>
                  <button 
                     onClick={() => setActiveCategory('special')}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all border ${activeCategory === 'special' ? 'bg-green-500 border-green-500 text-white' : 'bg-transparent border-slate-400 text-slate-300 hover:border-green-500 hover:text-green-500'}`}
                  >
                     {t.cat_spec}
                  </button>
               </div>
            </div>

            <div className="min-h-[300px]">
               {activeCategory === 'sports' && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
                     {clubs.sports.map((club, i) => (
                        <div key={i} className="bg-white/10 border border-white/20 p-6 rounded-xl flex items-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                           <Trophy className="w-6 h-6 text-orange-400 mr-4 shrink-0"/>
                           <span className="font-bold text-sm">{language === 'zh' ? club.zh : club.en}</span>
                        </div>
                     ))}
                  </div>
               )}
               {activeCategory === 'academic' && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
                     {clubs.academic.map((club, i) => (
                        <div key={i} className="bg-white/10 border border-white/20 p-6 rounded-xl flex items-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                           <BookOpen className="w-6 h-6 text-blue-400 mr-4 shrink-0"/>
                           <span className="font-bold text-sm">{language === 'zh' ? club.zh : club.en}</span>
                        </div>
                     ))}
                  </div>
               )}
               {activeCategory === 'arts' && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
                     {clubs.arts.map((club, i) => (
                        <div key={i} className="bg-white/10 border border-white/20 p-6 rounded-xl flex items-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                           <Music className="w-6 h-6 text-purple-400 mr-4 shrink-0"/>
                           <span className="font-bold text-sm">{language === 'zh' ? club.zh : club.en}</span>
                        </div>
                     ))}
                  </div>
               )}
               {activeCategory === 'special' && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
                     {clubs.special.map((club, i) => (
                        <div key={i} className="bg-white/10 border border-white/20 p-6 rounded-xl flex items-center hover:bg-white/20 transition-colors backdrop-blur-sm">
                           <Heart className="w-6 h-6 text-green-400 mr-4 shrink-0"/>
                           <span className="font-bold text-sm">{language === 'zh' ? club.zh : club.en}</span>
                        </div>
                     ))}
                  </div>
               )}
            </div>
         </div>
      </div>

      {/* 4. Why Join? */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.why_title}</h2>
            <p className="text-slate-500">{t.why_desc}</p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
               <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600">
                  <Star className="w-10 h-10"/>
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">{t.why_1}</h4>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.why_1d}
               </p>
            </div>
            <div className="text-center p-6">
               <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                  <Globe className="w-10 h-10"/>
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">{t.why_2}</h4>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.why_2d}
               </p>
            </div>
            <div className="text-center p-6">
               <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600">
                  <Smile className="w-10 h-10"/>
               </div>
               <h4 className="text-xl font-bold text-slate-900 mb-3">{t.why_3}</h4>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.why_3d}
               </p>
            </div>
         </div>
      </div>

      {/* 5. Highlight Events Gallery - UPDATED IMAGES & REMOVED TEXT */}
      <div className="bg-slate-50 py-24 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
               <div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900">{t.event_title}</h2>
                  <p className="text-slate-500 mt-2">{t.event_desc}</p>
               </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 h-[500px]">
               {/* Large Item 1 */}
               <div className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/life/club_1.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activity 1"/>
               </div>

               {/* Small Items 2-5 */}
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/life/club_2.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activity 2"/>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/life/club_3.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activity 3"/>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/life/club_4.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activity 4"/>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/life/club_5.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activity 5"/>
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
         <button onClick={() => navigate(['contact'])} className="bg-purple-600 text-white px-12 py-4 rounded-full font-bold shadow-xl hover:bg-purple-700 transition-all">
            {t.cta_btn}
         </button>
      </div>
    </div>
  );
};
