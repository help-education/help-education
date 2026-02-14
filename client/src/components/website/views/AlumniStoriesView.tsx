import React, { useState } from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Award, 
  Quote, 
  Users, 
  ArrowRight, 
  Linkedin, 
  Globe,
  Camera,
  Star,
  MapPin,
  Music,
  LineChart
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AlumniStoriesViewProps {
  onNavigate?: (path: string[]) => void;
}

export const AlumniStoriesView: React.FC<AlumniStoriesViewProps> = ({ onNavigate }) => {
  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };
  const { language } = useLanguage();

  const [activeCategory, setActiveCategory] = useState<'all' | 'business' | 'arts' | 'public'>('all');
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/internal/alumni_new.jpg');

  const t = {
    zh: {
      badge: 'University of Achievers',
      title: '校友风采',
      subtitle: <>从精英走向世界。聆听他们的故事，见证教育如何改变命运，<br className="hidden md:block"/>成就非凡人生。</>,
      btn_stories: '浏览成功故事',
      btn_join: '加入校友会',
      intro_quote: '"精英大学不仅授予我学位，更赋予我面对挑战的勇气与智慧。"',
      intro_p: '自1986年成立以来，精英大学已培养了成千上万名毕业生。他们活跃在政界、商界、心理学界及创意产业，成为推动社会进步的中坚力量。我们的校友网络遍布全球，是 "University of Achievers" 理念的最佳代言人。',
      feat_badge: 'Success Stories',
      feat_title: '杰出校友聚焦',
      
      cat_all: '全部', cat_biz: '商业领袖', cat_pub: '公共服务', cat_art: '艺术与媒体',
      
      story_1_role: 'GE 可再生能源亚太区首席财务官 (CFO) / 商业学士校友',
      story_1_d: 'Ho Paik San 是通用电气 (GE) 亚太区最年轻的女性 CFO。作为精英大学商学院的校友，她凭借出色的财务管理能力与战略前瞻性，在跨国巨头中迅速崛起。她的成功证明了精英大学会计专业在培养全球化高级管理人才方面的卓越实力。',
      story_1_q: '"精英大学提供的不仅是学术知识，更是与全球行业标准接轨的视野，这让我能够自信地在国际舞台上竞争。"',

      story_2_role: 'UOB 银行高级副总裁 / 经济学学士校友',
      story_2_d: 'Jacob Chow 在金融领域拥有卓越的职业发展路径。作为 UOB 银行的高级副总裁，他利用在精英大学打下的深厚经济学功底，在复杂的银行与金融服务市场中游刃有余。他是众多渴望在银行界大展拳脚的学子们的榜样。',
      story_2_q: '"经济学的学习锻炼了我的逻辑思维，而精英大学开放的学术氛围培养了我的领导力，这对我管理大型金融团队至关重要。"',
      
      wall_title: '校友荣誉榜',
      
      gal_title: '光影长廊 · 珍贵时刻',
      gal_1: '年度毕业典礼', gal_1s: 'Convocation Ceremony',
      gal_2: '校友年度晚宴',
      gal_3: '校园开放日',
      gal_4: '行业交流会',
      gal_5: '学术颁奖礼',

      cta_title: '永远的精英人',
      cta_desc: '毕业不是终点，而是新旅程的起点。加入精英大学校友会，享受终身学习机会、职业人脉拓展及专属校友福利。',
      ben_1: '终身学习优惠', ben_1d: '报读硕士/博士课程享校友专属折扣。',
      ben_2: '全球人脉网络', ben_2d: '连接全球各地的精英校友分会。',
      ben_3: '职业发展支持', ben_3d: '免费参与职业讲座与招聘会。',
      cta_btn: '注册/更新校友信息',

      roles: {
         p1: 'RRJ Capital 合伙人兼东南亚主管',
         p2: 'Sinar Mas Land 首席执行官 (CEO)',
         p3: '格莱美奖提名歌手 / 跨界艺术家',
         p4: '专业摄影师 / 创意总监',
         p5: 'ZUS Coffee 首席运营官 (COO)',
         p6: '数字内容主管 / 媒体制作人',
         p7: 'EY (安永) 会计师',
         p8: 'Sunway 集团企业传播部总经理',
      }
    },
    en: {
      badge: 'University of Achievers',
      title: 'Alumni Stories',
      subtitle: <>From HELP to the World. Hear their stories and witness how education transforms lives <br className="hidden md:block"/>and achieves greatness.</>,
      btn_stories: 'Browse Stories',
      btn_join: 'Join Alumni',
      intro_quote: '"HELP University gave me not just a degree, but the courage and wisdom to face challenges."',
      intro_p: 'Since 1986, HELP University has produced thousands of graduates active in politics, business, psychology, and creative industries. Our alumni network spans the globe, embodying the "University of Achievers" philosophy.',
      feat_badge: 'Success Stories',
      feat_title: 'Featured Achievers',

      cat_all: 'All', cat_biz: 'Business Leaders', cat_pub: 'Public Service', cat_art: 'Arts & Media',

      story_1_role: 'CFO, GE Renewable Energy Asia Pacific / Business Alumna',
      story_1_d: 'Ho Paik San made history as GE\'s youngest female CFO in the APAC region. A graduate of HELP\'s Business faculty, her strategic financial leadership in a multinational giant reflects the world-class quality of HELP’s accounting and finance education.',
      story_1_q: '"HELP provided me with more than academic knowledge; it gave me the global exposure and confidence to compete on the world stage."',

      story_2_role: 'Senior Vice President, UOB Bank / Economics Alumnus',
      story_2_d: 'Jacob Chow has demonstrated a stellar career path in the banking sector. As a Senior Vice President at UOB, he leverages the strong analytical foundation gained from his Economics degree at HELP to navigate the complex global financial markets.',
      story_2_q: '"The rigor of the economics program and the leadership opportunities at HELP were instrumental in preparing me for executive roles in banking."',

      wall_title: 'Hall of Fame',

      gal_title: 'Campus Moments',
      gal_1: 'Convocation', gal_1s: 'Ceremony',
      gal_2: 'Annual Alumni Dinner',
      gal_3: 'Open Day',
      gal_4: 'Industry Networking',
      gal_5: 'Awards Night',

      cta_title: 'Once an Achiever, Always an Achiever',
      cta_desc: 'Graduation is not the end, but the start of a new journey. Join the HELP Alumni Association for lifelong learning, networking, and exclusive benefits.',
      ben_1: 'Lifelong Learning', ben_1d: 'Alumni discounts for Master/PhD programs.',
      ben_2: 'Global Network', ben_2d: 'Connect with alumni chapters worldwide.',
      ben_3: 'Career Support', ben_3d: 'Access to career talks and job fairs.',
      cta_btn: 'Register / Update Info',

      roles: {
         p1: 'Partner & Head of Southeast Asia, RRJ Capital',
         p2: 'CEO, Sinar Mas Land',
         p3: 'Grammy-Nominated Classical Crossover Vocalist',
         p4: 'Professional Photographer & Creative Director',
         p5: 'COO, ZUS Coffee',
         p6: 'Digital Content Lead / Producer',
         p7: 'EY (Ernst & Young) Professional',
         p8: 'General Manager, Group Corporate Communications, Sunway Group',
      }
    }
  }[language];

  // 更新后的荣誉榜名单及图片链接
  const hallOfFame = [
    { name: 'Mr. Richard Ong', role: t.roles.p1, img: 'https://images.help-education.com/helppage/alumni/Richard-Ong.webp', category: 'business' },
    { name: 'Mr. Michael Wijaya', role: t.roles.p2, img: 'https://images.help-education.com/helppage/alumni/Michael-Wijaya.webp', category: 'business' },
    { name: 'Ms. Sangeeta Kaur', role: t.roles.p3, img: 'https://images.help-education.com/helppage/alumni/Sangeeta.webp', category: 'arts' },
    { name: 'Ms. Carmen Chan', role: t.roles.p4, img: 'https://images.help-education.com/helppage/alumni/Carmen-Chan.webp', category: 'arts' },
    { name: 'Mr. Venon Tian', role: t.roles.p5, img: 'https://images.help-education.com/helppage/alumni/zus-032-1-2.webp', category: 'business' },
    { name: 'Mr. Eugene Tham', role: t.roles.p6, img: 'https://images.help-education.com/helppage/alumni/Eugene-Tham-2.webp', category: 'arts' },
    { name: 'Ms. Choo Xin Jun', role: t.roles.p7, img: 'https://images.help-education.com/helppage/alumni/Xin-Jun.webp', category: 'business' },
    { name: 'Ms. Shukreen Ma', role: t.roles.p8, img: 'https://images.help-education.com/helppage/alumni/Shukreen-Ma-2025.webp', category: 'business' },
  ];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Graduation Ceremony" 
            className="w-full h-full object-cover opacity-50"
            onError={() => setBgImage('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-red-900/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-gold/90 text-slate-900 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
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
              onClick={() => document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl shadow-red-900/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_stories} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_join}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Intro Statement */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
         <Quote className="w-12 h-12 text-help-gold mx-auto mb-6 opacity-50"/>
         <h2 className="text-2xl md:text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
            {t.intro_quote}
         </h2>
         <p className="text-slate-600 text-lg leading-relaxed">
            {t.intro_p}
         </p>
      </div>

      {/* 3. Featured Achievers */}
      <div id="stories" className="bg-slate-50 py-20 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">{t.feat_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.feat_title}</h2>
            </div>

            <div className="space-y-20">
               {/* Story 1: Ho Paik San (GE CFO) */}
               <div className="flex flex-col md:flex-row gap-12 items-center group">
                  <div className="md:w-1/2 relative">
                     <div className="absolute inset-0 bg-help-red rounded-[2rem] transform -rotate-3 scale-95 group-hover:rotate-0 transition-transform duration-500"></div>
                     <img 
                        src="https://images.help-education.com/helppage/alumni/Ho-Paik-San.webp" 
                        alt="Ho Paik San" 
                        className="relative rounded-[2rem] shadow-xl w-full h-[400px] object-cover"
                     />
                  </div>
                  <div className="md:w-1/2">
                     <div className="flex items-center space-x-2 text-help-gold font-bold mb-2">
                        <LineChart className="w-5 h-5"/>
                        <span className="uppercase tracking-wider text-sm">Financial Excellence</span>
                     </div>
                     <h3 className="text-3xl font-bold text-slate-900 mb-2">Ms. Ho Paik San</h3>
                     <p className="text-slate-500 font-serif italic mb-6">{t.story_1_role}</p>
                     <p className="text-slate-600 leading-relaxed mb-6">
                        {t.story_1_d}
                     </p>
                     <blockquote className="border-l-4 border-help-red pl-4 text-slate-700 italic mb-8">
                        {t.story_1_q}
                     </blockquote>
                  </div>
               </div>

               {/* Story 2: Jacob Chow (UOB SVP) */}
               <div className="flex flex-col md:flex-row-reverse gap-12 items-center group">
                  <div className="md:w-1/2 relative">
                     <div className="absolute inset-0 bg-blue-600 rounded-[2rem] transform rotate-3 scale-95 group-hover:rotate-0 transition-transform duration-500"></div>
                     <img 
                        src="https://images.help-education.com/helppage/alumni/Jacob-1.webp" 
                        alt="Jacob Chow" 
                        className="relative rounded-[2rem] shadow-xl w-full h-[400px] object-cover"
                     />
                  </div>
                  <div className="md:w-1/2 text-right md:text-left">
                     <div className="flex items-center justify-end md:justify-start space-x-2 text-blue-600 font-bold mb-2">
                        <Briefcase className="w-5 h-5"/>
                        <span className="uppercase tracking-wider text-sm">Banking & Economics</span>
                     </div>
                     <h3 className="text-3xl font-bold text-slate-900 mb-2">Mr. Jacob Chow Hon Jie</h3>
                     <p className="text-slate-500 font-serif italic mb-6">{t.story_2_role}</p>
                     <p className="text-slate-600 leading-relaxed mb-6">
                        {t.story_2_d}
                     </p>
                     <blockquote className="border-r-4 md:border-r-0 md:border-l-4 border-blue-600 pr-4 md:pl-4 text-slate-700 italic mb-8">
                        {t.story_2_q}
                     </blockquote>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Hall of Fame */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">{t.wall_title}</h2>
            <div className="flex justify-center gap-2 flex-wrap">
               <button 
                  onClick={() => setActiveCategory('all')}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all border ${activeCategory === 'all' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-600 border-slate-200'}`}
               >
                  {t.cat_all}
               </button>
               <button 
                  onClick={() => setActiveCategory('business')}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all border ${activeCategory === 'business' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-600 border-slate-200'}`}
               >
                  {t.cat_biz}
               </button>
               <button 
                  onClick={() => setActiveCategory('arts')}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all border ${activeCategory === 'arts' ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-white text-slate-600 border-slate-200'}`}
               >
                  {t.cat_art}
               </button>
            </div>
         </div>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {hallOfFame.filter(p => activeCategory === 'all' || p.category === activeCategory).map((person, i) => (
               <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group text-center">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-slate-100 group-hover:border-help-gold transition-colors">
                     <img src={person.img} className="w-full h-full object-cover" alt={person.name}/>
                  </div>
                  <h4 className="font-bold text-slate-900 mb-1 leading-tight">{person.name}</h4>
                  <p className="text-xs text-slate-500 h-8 line-clamp-2">{person.role}</p>
               </div>
            ))}
         </div>
      </div>

      {/* 5. Gallery Section */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 py-24 text-white">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
               <h2 className="text-3xl font-serif font-bold">{t.gal_title}</h2>
               <div className="flex items-center space-x-2 text-help-gold">
                  <Camera className="w-5 h-5"/>
                  <span className="text-sm font-bold uppercase tracking-wider">Campus Moments</span>
               </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
               <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/internal/alumni_new.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Convocation"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
               </div>
               
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/academy/HMC_cover.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Alumni Dinner"/>
                  <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/academy/hmc_art.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Student Activities"/>
                  <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/academy/HMC_coversation.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Networking"/>
                  <div className="absolute inset-0 bg-black/10"></div>
               </div>
               <div className="relative rounded-2xl overflow-hidden group">
                  <img src="https://images.help-education.com/helppage/internal/students.jpeg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Award"/>
                  <div className="absolute inset-0 bg-black/10"></div>
               </div>
            </div>
         </div>
      </div>

      {/* 6. Alumni Benefits & CTA */}
      <div className="max-w-5xl mx-auto px-4 py-24">
         <div className="bg-help-red/5 border border-help-red/10 rounded-[3rem] p-10 md:p-16 text-center">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">{t.cta_title}</h2>
            <p className="text-slate-600 mb-10 text-lg max-w-2xl mx-auto">
               {t.cta_desc}
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12 text-left max-w-3xl mx-auto">
               <div className="flex items-start">
                  <div className="bg-white p-2 rounded-lg shadow-sm mr-4 text-help-red"><GraduationCap className="w-6 h-6"/></div>
                  <div>
                     <h4 className="font-bold text-slate-900">{t.ben_1}</h4>
                     <p className="text-xs text-slate-500 mt-1">{t.ben_1d}</p>
                  </div>
               </div>
               <div className="flex items-start">
                  <div className="bg-white p-2 rounded-lg shadow-sm mr-4 text-help-red"><Users className="w-6 h-6"/></div>
                  <div>
                     <h4 className="font-bold text-slate-900">{t.ben_2}</h4>
                     <p className="text-xs text-slate-500 mt-1">{t.ben_2d}</p>
                  </div>
               </div>
               <div className="flex items-start">
                  <div className="bg-white p-2 rounded-lg shadow-sm mr-4 text-help-red"><Briefcase className="w-6 h-6"/></div>
                  <div>
                     <h4 className="font-bold text-slate-900">{t.ben_3}</h4>
                     <p className="text-xs text-slate-500 mt-1">{t.ben_3d}</p>
                  </div>
               </div>
            </div>

            <button onClick={() => navigate(['contact'])} className="bg-red-700 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-red-800 transition-all transform hover:scale-105">
               {t.cta_btn}
            </button>
         </div>
      </div>
    </div>
  );
};