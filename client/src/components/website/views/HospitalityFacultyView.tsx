
import React from 'react';
import { 
  BedDouble, 
  Star, 
  Users, 
  Globe, 
  ArrowRight, 
  Briefcase,
  Calendar,
  Smile,
  Compass,
  Utensils,
  Plane,
  Map
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface HospitalityFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const HospitalityFacultyView: React.FC<HospitalityFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'School of Hospitality & Tourism',
      title: '酒店与旅游学院',
      subtitle: <>不仅是服务，更是一种艺术。<br className="hidden md:block"/>开启您的<span className="text-sky-300 font-bold">全球职业旅程</span>，定义五星级卓越标准。</>,
      btn_consult: '预约课程咨询',
      btn_explore: '探索专业课程',
      intro_title: '全球最大产业之一，',
      intro_hl: '蕴藏无限机遇',
      intro_p1: '旅游与酒店业是全球经济的重要支柱。随着后疫情时代旅游业的报复性反弹，对受过专业训练、具备国际视野的管理人才需求激增。',
      intro_p2: '精英大学酒店与旅游学院注重“实战教学”。我们拥有校内模拟五星级酒店客房、高级西餐厅及专业厨房。通过与 Hilton、Marriott、Shangri-La 等顶级品牌的深度合作，确保学生毕业前即拥有丰富的行业履历。',
      tag_intern: '100% 实习安置',
      tag_global: '全球就业机会',
      why_badge: 'Why HELP Hospitality?',
      why_title: '学院核心优势',
      adv_1_t: '一流实训设施', adv_1_d: '校内设有模拟前台、高级餐饮实训室及烹饪示范厨房，让学生在真实环境中磨练技能。',
      adv_2_t: '带薪实习项目', adv_2_d: '所有学位课程均包含必修的行业实习环节。我们与吉隆坡及全球的五星级酒店保持长期人才输送合作。',
      adv_3_t: '会展与活动管理', adv_3_d: '不仅限于酒店，我们强化活动策划 (Events Management) 技能，培养能驾驭大型国际会议与婚庆活动的专才。',
      adv_4_t: '国际学分转移', adv_4_d: '提供前往英国、澳洲、瑞士等旅游强国的学分转移机会，获得双重国际视野。',
      career_title: '不仅是酒店，更是无限可能',
      jobs: [
        { label: '酒店总经理', icon: <BedDouble/> },
        { label: '活动与会议策划', icon: <Calendar/> },
        { label: '航空公司空乘/地勤', icon: <Plane/> },
        { label: '餐饮部总监 (F&B)', icon: <Utensils/> },
        { label: '高端旅游定制师', icon: <Compass/> },
        { label: '客户关系经理', icon: <Smile/> },
        { label: '主题乐园运营', icon: <Globe/> },
        { label: '邮轮服务管理', icon: <Map/> },
      ],
      fac_title: '行业合作伙伴与实训环境',
      fac_res: '校内高级餐厅', fac_res_d: '全真模拟 Fine Dining 服务流程',
      fac_kit: '烹饪艺术实验室', fac_kit_d: '符合 HACCP 标准的专业厨房设施',
      fac_room: '模拟五星级客房', fac_room_d: 'Housekeeping 与前厅管理实训基地'
    },
    en: {
      badge: 'School of Hospitality & Tourism',
      title: 'School of Hospitality & Tourism',
      subtitle: <>More than service, it is an art.<br className="hidden md:block"/>Start your <span className="text-sky-300 font-bold">global career journey</span> and define excellence.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      intro_title: 'One of the World\'s Largest Industries,',
      intro_hl: 'Full of Opportunities',
      intro_p1: 'Tourism and Hospitality is a pillar of the global economy. With the post-pandemic travel rebound, the demand for professionally trained managers with a global perspective is surging.',
      intro_p2: 'HELP University School of Hospitality & Tourism emphasizes "practical training". We have on-campus mock 5-star hotel rooms, fine dining restaurants, and professional kitchens. Deep partnerships with Hilton, Marriott, Shangri-La ensure students have rich industry experience before graduation.',
      tag_intern: '100% Internship Placement',
      tag_global: 'Global Opportunities',
      why_badge: 'Why HELP Hospitality?',
      why_title: 'Core Strengths',
      adv_1_t: 'Top-Tier Facilities', adv_1_d: 'Features mock front desk, fine dining training room, and culinary demo kitchen for skills honing in a real environment.',
      adv_2_t: 'Paid Internships', adv_2_d: 'All degree programs include compulsory industry internships. We supply talent to 5-star hotels in KL and globally.',
      adv_3_t: 'Events Management', adv_3_d: 'Beyond hotels, we emphasize Events Management skills, grooming specialists for international conferences and weddings.',
      adv_4_t: 'Global Credit Transfer', adv_4_d: 'Offers credit transfer opportunities to tourism powerhouses like UK, Australia, and Switzerland for dual international exposure.',
      career_title: 'Beyond Hotels, Infinite Possibilities',
      jobs: [
        { label: 'Hotel GM', icon: <BedDouble/> },
        { label: 'Event Planner', icon: <Calendar/> },
        { label: 'Flight Attendant', icon: <Plane/> },
        { label: 'F&B Director', icon: <Utensils/> },
        { label: 'Luxury Travel Designer', icon: <Compass/> },
        { label: 'Guest Relations Manager', icon: <Smile/> },
        { label: 'Theme Park Operations', icon: <Globe/> },
        { label: 'Cruise Management', icon: <Map/> },
      ],
      fac_title: 'Industry Partners & Facilities',
      fac_res: 'Training Restaurant', fac_res_d: 'Simulated Fine Dining Service',
      fac_kit: 'Culinary Arts Lab', fac_kit_d: 'HACCP Standard Kitchen Facilities',
      fac_room: 'Mock Hotel Room', fac_room_d: 'Housekeeping & Front Office Lab'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Luxury & Travel Vibe */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Fac_tour.webp" 
            alt="Luxury Hotel Resort" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-sky-900/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-yellow-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-yellow-100 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-yellow-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-yellow-600 transition-all shadow-xl shadow-yellow-600/30 flex items-center justify-center transform hover:-translate-y-1"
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

      {/* 2. Industry Intro */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
               <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.help-education.com/helppage/academy/tour_1.webp" className="rounded-2xl shadow-lg transform translate-y-8" alt="Restaurant Service"/>
                  <img src="https://images.help-education.com/helppage/academy/tour_2.webp" className="rounded-2xl shadow-lg" alt="Hotel Lobby"/>
               </div>
            </div>

            <div className="order-1 lg:order-2">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800 mb-6 leading-tight">
                  {t.intro_title}<br/><span className="text-yellow-600">{t.intro_hl}</span>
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
                  <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                     <Star className="w-4 h-4 text-yellow-500 mr-2 fill-current"/> {t.tag_intern}
                  </div>
                  <div className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
                     <Globe className="w-4 h-4 text-sky-500 mr-2"/> {t.tag_global}
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Key Advantages (Why Us) */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-yellow-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.why_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-800">{t.why_title}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
               {/* Advantage 1 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-yellow-500">
                  <div className="w-14 h-14 bg-yellow-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors">
                     <Utensils className="w-7 h-7 text-yellow-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_1_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_1_d}
                  </p>
               </div>

               {/* Advantage 2 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-sky-500">
                  <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-sky-500 transition-colors">
                     <Briefcase className="w-7 h-7 text-sky-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_2_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_2_d}
                  </p>
               </div>

               {/* Advantage 3 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-emerald-500">
                  <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors">
                     <Calendar className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-3">{t.adv_3_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_3_d}
                  </p>
               </div>

               {/* Advantage 4 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all group border-b-4 border-b-transparent hover:border-b-purple-500">
                  <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500 transition-colors">
                     <Users className="w-7 h-7 text-purple-600 group-hover:text-white transition-colors"/>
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
        faculty="hospitality"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Degree)', labelEn: 'Degree' },
          { key: 'diploma', labelZh: '文凭课程 (Diploma)', labelEn: 'Diploma' },
        ]}
        titleZh="专业课程体系"
        titleEn="Professional Curriculum"
        descZh="融合管理理论与服务技能，打造全能型行业领袖。"
        descEn="Blending management theory with service skills to forge versatile industry leaders."
      />

      {/* 5. Career Pathways */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/academy/tour_spa.avif" className="w-full h-full object-cover" alt="Hospitality Service"/>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-yellow-900/60"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-serif font-bold mb-12 text-center">{t.career_title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {t.jobs.map((job, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white/10 transition-colors group">
                     <div className="mb-4 text-yellow-400 group-hover:scale-110 transition-transform">{React.cloneElement(job.icon as React.ReactElement<{className?: string}>, { className: 'w-8 h-8' })}</div>
                     <span className="font-bold text-sm md:text-base">{job.label}</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. Facilities & Partners Showcase */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">{t.fac_title}</h2>
         <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/tour_dining.avif" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Training Restaurant"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_res}</h4>
                     <p className="text-xs opacity-80">{t.fac_res_d}</p>
                  </div>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/tour_cook.avif" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Training Kitchen"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_kit}</h4>
                     <p className="text-xs opacity-80">{t.fac_kit_d}</p>
                  </div>
               </div>
            </div>
            <div className="relative group overflow-hidden rounded-2xl h-64">
               <img src="https://images.help-education.com/helppage/academy/tour_hotel.avif" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Mock Hotel Room"/>
               <div className="absolute inset-0 bg-black/40 flex items-end p-6">
                  <div className="text-white">
                     <h4 className="font-bold text-lg">{t.fac_room}</h4>
                     <p className="text-xs opacity-80">{t.fac_room_d}</p>
                  </div>
               </div>
            </div>
         </div>
         
         {/* Partners Logo Strip (Simplified representation) */}
         <div className="bg-slate-50 rounded-xl p-8 text-center">
            <p className="text-slate-500 text-sm font-bold uppercase tracking-widest mb-6">Our Industry Partners</p>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
               <span className="text-xl font-serif font-bold text-slate-800">Hilton</span>
               <span className="text-xl font-serif font-bold text-slate-800">Marriott</span>
               <span className="text-xl font-serif font-bold text-slate-800">Shangri-La</span>
               <span className="text-xl font-serif font-bold text-slate-800">AirAsia</span>
               <span className="text-xl font-serif font-bold text-slate-800">Grand Hyatt</span>
               <span className="text-xl font-serif font-bold text-slate-800">Genting</span>
            </div>
         </div>
      </div>
    </div>
  );
};
