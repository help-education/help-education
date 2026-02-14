import React, { useState } from 'react';
import { 
  Globe, 
  Home, 
  Users, 
  Bus, 
  Shield, 
  Heart, 
  MapPin, 
  Smile, 
  ArrowRight, 
  Plane, 
  Coffee, 
  Music, 
  CheckCircle,
  Star
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface InternationalStudentLifeViewProps {
  onNavigate?: (path: string[]) => void;
}

export const InternationalStudentLifeView: React.FC<InternationalStudentLifeViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  
  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Student Life @ HELP',
      title: '多元校园，精彩生活',
      subtitle: <>来自全球 <span className="text-white font-bold">80+</span> 国家的 <span className="text-white font-bold">2,000+</span> 名国际学生汇聚于此。<br className="hidden md:block"/>在这里，世界就是你的课堂，每一天都充满无限可能。</>,
      btn_explore: '探索校园生活',
      btn_guide: '国际生申请指南',
      hub_title: '全方位的生活支持体系',
      hub_desc: '从舒适居住到多彩活动，我们为您打造理想的留学环境。',
      card_accom: '住宿与居住',
      card_accom_sub: 'Accommodation',
      card_accom_d: '提供校内宿舍、城市公寓及高端别墅等多种选择。安全舒适，设施齐全。',
      card_accom_btn: '查看房型',
      card_act: '学生活动',
      card_act_sub: 'Clubs & Events',
      card_act_d: '50+ 学生社团，年度舞会、体育嘉年华及文化之夜。发展兴趣，结识挚友。',
      card_act_btn: '浏览社团列表',
      card_serv: '校园服务',
      card_serv_sub: 'Campus Services',
      card_serv_d: '免费穿梭巴士、多元餐饮选择、IT 支持及运动设施。一站式满足生活所需。',
      card_serv_btn: '查看服务指南',
      card_safe: '安全与支持',
      card_safe_sub: 'Safety & Support',
      card_safe_d: '24小时校园安保、心理咨询中心 (CPCS) 及完善的医疗支持网络。',
      card_safe_btn: '获取紧急联系方式',
      iss_badge: 'Dedicated Support',
      iss_title: '国际学生服务中心 (ISSD)',
      iss_desc: 'ISSD 团队是您在海外的“娘家人”。我们提供中文支持，协助您处理从签证申请、机场接机到适应本地生活的一系列事务。',
      iss_visa: '签证与入境协助', iss_visa_d: '全程跟进 EMGS 签证申请进度，提供入境接机服务。',
      iss_buddy: '迎新与伙伴计划', iss_buddy_d: '安排“学长伙伴” (Buddy) 协助新生熟悉校园，融入本地文化。',
      iss_btn_visa: '查看签证指南',
      iss_btn_contact: '联系 ISSD 团队',
      iss_quote: '"ISSD 团队不仅专业，更像家人一样温暖。他们帮我解决了初到大马的所有难题。"',
      kl_title: '留学吉隆坡：亚洲魅力之都',
      kl_desc: '高性价比的生活成本，多元融合的文化氛围，便捷的现代化都市生活。',
      kl_food: '美食天堂', kl_food_d: '汇聚马来、中式、印度及西式美食。从街头小吃到精致餐厅，满足你的“中国胃”。',
      kl_trans: '便捷交通', kl_trans_d: 'MRT 地铁网络覆盖全城。精英大学校区临近 MRT 站，轻松抵达双子塔 (KLCC) 等地标。',
      kl_lang: '语言环境', kl_lang_d: '英语是通用语言。多元文化环境让你在潜移默化中提升跨文化交流能力。',
      cta_title: '准备好开启您的精英之旅了吗？',
      cta_desc: '加入我们的国际大家庭，体验独一无二的校园生活。',
      cta_btn_apply: '开始申请',
      cta_btn_contact: '联系招生顾问'
    },
    en: {
      badge: 'Student Life @ HELP',
      title: 'Diverse Campus, Exciting Life',
      subtitle: <> <span className="text-white font-bold">2,000+</span> international students from <span className="text-white font-bold">80+</span> countries gather here.<br className="hidden md:block"/>Here, the world is your classroom, and every day holds infinite possibilities.</>,
      btn_explore: 'Explore Campus Life',
      btn_guide: 'Application Guide',
      hub_title: 'Comprehensive Support System',
      hub_desc: 'From comfortable living to vibrant activities, we create the ideal study abroad environment for you.',
      card_accom: 'Accommodation',
      card_accom_sub: 'Accommodation',
      card_accom_d: 'Offering on-campus hostels, city apartments, and premium villas. Safe, comfortable, and fully furnished.',
      card_accom_btn: 'View Rooms',
      card_act: 'Student Activities',
      card_act_sub: 'Clubs & Events',
      card_act_d: '50+ student clubs, annual prom, sports carnivals, and cultural nights. Develop interests and make friends.',
      card_act_btn: 'Browse Clubs',
      card_serv: 'Campus Services',
      card_serv_sub: 'Campus Services',
      card_serv_d: 'Free shuttle buses, diverse dining options, IT support, and sports facilities. One-stop life needs.',
      card_serv_btn: 'View Services',
      card_safe: 'Safety & Support',
      card_safe_sub: 'Safety & Support',
      card_safe_d: '24-hour campus security, psychological counseling (CPCS), and comprehensive medical support network.',
      card_safe_btn: 'Emergency Contacts',
      iss_badge: 'Dedicated Support',
      iss_title: 'Intl Student Services Dept (ISSD)',
      iss_desc: 'The ISSD team is your "family away from home". We provide support for visa applications, airport pickup, and adapting to local life.',
      iss_visa: 'Visa & Arrival Assistance', iss_visa_d: 'Tracking EMGS visa progress and providing airport pickup services.',
      iss_buddy: 'Orientation & Buddy Program', iss_buddy_d: 'Assigning "Buddies" to help freshers familiarize themselves with the campus and culture.',
      iss_btn_visa: 'Visa Guide',
      iss_btn_contact: 'Contact ISSD',
      iss_quote: '"The ISSD team is not only professional but warm like family. They solved all my initial challenges in Malaysia."',
      kl_title: 'Study in KL: Asia\'s Charismatic Capital',
      kl_desc: 'Affordable living costs, diverse cultural atmosphere, and convenient modern urban life.',
      kl_food: 'Food Paradise', kl_food_d: 'A fusion of Malay, Chinese, Indian, and Western cuisines. From street food to fine dining.',
      kl_trans: 'Convenient Transport', kl_trans_d: 'MRT network covers the city. HELP campuses are near MRT stations, easily reaching landmarks like KLCC.',
      kl_lang: 'Language Environment', kl_lang_d: 'English is widely spoken. The multicultural environment naturally enhances your cross-cultural communication skills.',
      cta_title: 'Ready to Start Your Elite Journey?',
      cta_desc: 'Join our international family and experience a unique campus life.',
      cta_btn_apply: 'Apply Now',
      cta_btn_contact: 'Contact Advisor'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Global & Welcoming */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/home/Subang_Campus.webp" 
            alt="International Student Community" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-blue-900/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-blue-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('hub')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_explore} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => navigate(['admissions', 'how-to-apply'])}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_guide}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Campus Life Hub (The 4 Pillars) */}
      <div id="hub" className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.hub_title}</h2>
            <p className="text-slate-500 text-lg">{t.hub_desc}</p>
         </div>

         <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            
            {/* Accommodation */}
            <div 
               onClick={() => navigate(['campus', 'life'])}
               className="group relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
            >
               <img src="https://images.help-education.com/helppage/life/living_cover.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Accommodation"/>
               <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-900/20 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex items-center mb-2 text-emerald-300">
                     <Home className="w-6 h-6 mr-2"/>
                     <span className="text-xs font-bold uppercase tracking-wider">{t.card_accom_sub}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">{t.card_accom}</h3>
                  <p className="text-emerald-100/80 text-sm line-clamp-2 mb-4">
                     {t.card_accom_d}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_accom_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>

            {/* Activities */}
            <div 
               onClick={() => navigate(['campus', 'activities'])}
               className="group relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
            >
               <img src="https://images.help-education.com/helppage/life/club_cover.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Activities"/>
               <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/20 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex items-center mb-2 text-purple-300">
                     <Music className="w-6 h-6 mr-2"/>
                     <span className="text-xs font-bold uppercase tracking-wider">{t.card_act_sub}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">{t.card_act}</h3>
                  <p className="text-purple-100/80 text-sm line-clamp-2 mb-4">
                     {t.card_act_d}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_act_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>

            {/* Services */}
            <div 
               onClick={() => navigate(['campus', 'services'])}
               className="group relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
            >
               <img src="https://images.help-education.com/helppage/life/facility_banner.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Services"/>
               <div className="absolute inset-0 bg-gradient-to-t from-orange-900/90 via-orange-900/20 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex items-center mb-2 text-orange-300">
                     <Bus className="w-6 h-6 mr-2"/>
                     <span className="text-xs font-bold uppercase tracking-wider">{t.card_serv_sub}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-300 transition-colors">{t.card_serv}</h3>
                  <p className="text-orange-100/80 text-sm line-clamp-2 mb-4">
                     {t.card_serv_d}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_serv_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>

            {/* Safety */}
            <div 
               onClick={() => navigate(['campus', 'safety'])}
               className="group relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all"
            >
               <img src="https://images.help-education.com/helppage/internal/visa_banner.jpeg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Safety"/>
               <div className="absolute inset-0 bg-gradient-to-t from-red-900/90 via-red-900/20 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="flex items-center mb-2 text-red-300">
                     <Shield className="w-6 h-6 mr-2"/>
                     <span className="text-xs font-bold uppercase tracking-wider">{t.card_safe_sub}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-red-300 transition-colors">{t.card_safe}</h3>
                  <p className="text-red-100/80 text-sm line-clamp-2 mb-4">
                     {t.card_safe_d}
                  </p>
                  <span className="text-white font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_safe_btn} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>
            </div>

         </div>
      </div>

      {/* 3. ISS (International Student Services) Spotlight */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-12 items-center">
               <div className="md:w-1/2">
                  <span className="text-blue-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.iss_badge}</span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">
                     {t.iss_title}
                  </h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                     {t.iss_desc}
                  </p>
                  
                  <div className="space-y-6">
                     <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4 text-blue-600 flex-shrink-0"><Plane className="w-6 h-6"/></div>
                        <div>
                           <h4 className="font-bold text-slate-900">{t.iss_visa}</h4>
                           <p className="text-sm text-slate-500 mt-1">{t.iss_visa_d}</p>
                        </div>
                     </div>
                     <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <div className="bg-blue-100 p-2 rounded-lg mr-4 text-blue-600 flex-shrink-0"><Smile className="w-6 h-6"/></div>
                        <div>
                           <h4 className="font-bold text-slate-900">{t.iss_buddy}</h4>
                           <p className="text-sm text-slate-500 mt-1">{t.iss_buddy_d}</p>
                        </div>
                     </div>
                  </div>

                  <div className="mt-8 flex gap-4">
                     <button onClick={() => navigate(['admissions', 'visa'])} className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors">
                        {t.iss_btn_visa}
                     </button>
                     <button onClick={() => navigate(['contact'])} className="bg-white border border-slate-300 text-slate-700 px-6 py-3 rounded-full font-bold hover:border-blue-600 hover:border-blue-600 transition-colors">
                        {t.iss_btn_contact}
                     </button>
                  </div>
               </div>
               
               <div className="md:w-1/2 relative">
                  <div className="absolute inset-0 bg-blue-200 rounded-[3rem] transform rotate-3 scale-95"></div>
                  <img 
                     src="https://images.help-education.com/helppage/life/issd.webp" 
                     alt="ISS Team" 
                     className="relative rounded-[3rem] shadow-2xl object-cover w-full h-[500px]"
                  />
                  <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur p-6 rounded-2xl shadow-lg border-l-4 border-blue-500 max-w-xs">
                     <div className="flex items-center mb-2">
                        <Star className="w-5 h-5 text-help-gold fill-current mr-2"/>
                        <span className="font-bold text-slate-900">5-Star Service</span>
                     </div>
                     <p className="text-xs text-slate-600">
                        {t.iss_quote}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Living in KL Section */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.kl_title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
               {t.kl_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 text-orange-500">
                  <Coffee className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.kl_food}</h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.kl_food_d}
               </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-500">
                  <MapPin className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.kl_trans}</h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.kl_trans_d}
               </p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:-translate-y-2 transition-transform">
               <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                  <Globe className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.kl_lang}</h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                  {t.kl_lang_d}
               </p>
            </div>
         </div>
      </div>

      {/* 5. CTA */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 py-20 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-10 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <button onClick={() => navigate(['admissions', 'how-to-apply'])} className="bg-white text-blue-700 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-all">
                  {t.cta_btn_apply}
               </button>
               <button onClick={() => navigate(['contact'])} className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                  {t.cta_btn_contact}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};