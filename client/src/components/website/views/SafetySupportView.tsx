
import React, { useState } from 'react';
import { 
  Shield, 
  Phone, 
  Heart, 
  Ambulance, 
  Lock, 
  Eye, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Bus, 
  Users, 
  Info, 
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface SafetySupportViewProps {
  onNavigate?: (path: string[]) => void;
}

export const SafetySupportView: React.FC<SafetySupportViewProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState<'security' | 'medical' | 'emergency'>('security');
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/internal/visa_banner.jpeg');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Safety & Wellbeing',
      title: '安全与支持',
      subtitle: <>您的安全是我们的首要任务。<br/>精英大学致力打造一个<span className="text-white font-bold">零容忍、全天候</span>的安全校园环境。</>,
      btn_emergency: '获取紧急联系方式',
      btn_services: '了解校园服务',
      hotline_title: '24小时校园安保热线',
      hotline_desc: '如遇紧急情况（事故、火灾、可疑人员），请立即拨打：',
      hotline_police: '马来西亚紧急报警',
      system_title: '全方位的安全保障体系',
      system_desc: '我们采用“人防+技防”相结合的模式，构建多层次的校园安全防护网。',
      card_sec: '校园安保',
      card_sec_1: '专业安保团队24小时巡逻',
      card_sec_2: '高清 CCTV 全覆盖监控',
      card_sec_3: '严格的门禁与访客登记制度',
      card_health: '健康与福祉',
      card_health_1: '合作诊所 (Panel Clinics) 网络',
      card_health_2: '校园急救员 (First Aiders) 驻点',
      card_health_3: '心理咨询中心 (CPCS) 支持',
      card_trans: '交通与出行',
      card_trans_1: 'GPS 定位校园穿梭巴士',
      card_trans_2: '安全且光线充足的候车点',
      card_trans_3: 'MRT 地铁站安保衔接',
      tab_sec: '校园安全守则',
      tab_med: '医疗资源地图',
      tab_emg: '应急处理流程',
      sec_access_t: '校园准入与证件管理',
      sec_access_d: '为确保校园安全，所有在校师生必须时刻佩戴精英大学学生证/职员证 (ID Card)。这是您进出教学楼、图书馆及乘坐校车的唯一凭证。',
      sec_visitor: '访客政策：', sec_visitor_d: '校外人员必须在保安亭进行实名登记，并换取访客证后方可进入。',
      sec_harass_t: '反骚扰与霸凌政策',
      sec_harass_d: <>精英大学对任何形式的骚扰（包括性骚扰）、霸凌及歧视行为持<span className="text-red-600 font-bold">零容忍</span>态度。我们设有专门的投诉与调查委员会，确保投诉者的隐私与安全。</>,
      btn_report: '报告不当行为',
      med_title: '周边医疗资源',
      med_hosp_1: 'Thomson Hospital', med_hosp_1_t: '综合医院', med_hosp_1_l: 'Kota Damansara (距离 Subang 2 校区约 10分钟车程)', med_hosp_1_d: '提供24小时急诊服务，设备齐全的大型私立医院。',
      med_hosp_2: 'Klinik Mediviron', med_hosp_2_t: '合作诊所', med_hosp_2_l: 'Subang Bestari (校区步行距离)', med_hosp_2_d: '处理日常感冒、发烧及轻微外伤。凭学生证可享优惠。',
      med_hosp_3: 'KPJ Damansara', med_hosp_3_t: '专科医院', med_hosp_3_l: 'Damansara Utama (距离 ELM 校区约 10分钟)', med_hosp_3_d: '拥有各科专家门诊，适合专科检查与治疗。',
      med_note: '国际学生注意：', med_note_d: '就医时请携带您的护照及医疗保险卡 (Medical Card)。大多数住院费用可由保险直接赔付 (Cashless)，门诊费用通常需先行垫付后理赔。',
      emg_title: '突发情况处理流程',
      emg_1_t: '保持冷静，评估现场', emg_1_d: '确环境是否安全。如果有火灾或暴力威胁，请立即撤离到安全地带。切勿盲目行动。',
      emg_2_t: '拨打求助电话', emg_2_d: <><strong>校内事件：</strong>拨打校园安保热线 +603-2716 2000。<br/><strong>生命威胁：</strong>直接拨打 999 (警察/救护车/消防)。<br/>通报时请说明：地点、事件类型、受伤人数。</>,
      emg_3_t: '等待救援与后续', emg_3_d: '安保人员会迅速抵达现场。事后，请向学生事务处 (DSA) 提交事故报告，以便学校跟进处理并提供必要的心理或法律支持。',
      cta_title: '不仅关注人身安全，更呵护心理健康',
      cta_desc: '压力、焦虑或思乡？您不孤单。精英大学心理咨询中心 (CPCS) 为所有学生提供保密、专业的心理支持服务。',
      cta_btn: '预约心理咨询'
    },
    en: {
      badge: 'Safety & Wellbeing',
      title: 'Safety & Support',
      subtitle: <>Your safety is our top priority.<br/>HELP University is committed to creating a <span className="text-white font-bold">zero-tolerance, 24/7</span> safe campus environment.</>,
      btn_emergency: 'Emergency Contacts',
      btn_services: 'Campus Services',
      hotline_title: '24-Hour Security Hotline',
      hotline_desc: 'For emergencies (accidents, fire, suspicious persons), please call immediately:',
      hotline_police: 'Malaysia Emergency',
      system_title: 'Comprehensive Safety System',
      system_desc: 'We use a combination of "human patrol + technology" to build a multi-layered campus security network.',
      card_sec: 'Campus Security',
      card_sec_1: '24-hour Professional Patrol Team',
      card_sec_2: 'Full CCTV Surveillance Coverage',
      card_sec_3: 'Strict Access Control & Visitor Log',
      card_health: 'Health & Wellbeing',
      card_health_1: 'Panel Clinics Network',
      card_health_2: 'On-site First Aiders',
      card_health_3: 'CPCS Counseling Support',
      card_trans: 'Transport Safety',
      card_trans_1: 'GPS Tracked Shuttle Buses',
      card_trans_2: 'Safe & Well-lit Waiting Areas',
      card_trans_3: 'MRT Station Security Link',
      tab_sec: 'Security Rules',
      tab_med: 'Medical Map',
      tab_emg: 'Emergency Protocol',
      sec_access_t: 'Access & ID Management',
      sec_access_d: 'For safety, all students/staff must wear HELP ID Cards at all times. It is your only pass for entry, library, and shuttle bus.',
      sec_visitor: 'Visitor Policy:', sec_visitor_d: 'Outsiders must register at the guardhouse and exchange for a visitor pass.',
      sec_harass_t: 'Anti-Harassment & Bullying',
      sec_harass_d: <>HELP has <span className="text-red-600 font-bold">zero tolerance</span> for harassment, bullying, or discrimination. We have a dedicated investigation committee ensuring privacy and safety.</>,
      btn_report: 'Report Misconduct',
      med_title: 'Nearby Medical Resources',
      med_hosp_1: 'Thomson Hospital', med_hosp_1_t: 'General Hospital', med_hosp_1_l: 'Kota Damansara (10 mins from Subang 2)', med_hosp_1_d: '24-hour emergency service, fully equipped private hospital.',
      med_hosp_2: 'Klinik Mediviron', med_hosp_2_t: 'Panel Clinic', med_hosp_2_l: 'Subang Bestari (Walking distance)', med_hosp_2_d: 'For common cold, fever, and minor injuries. Discount with student ID.',
      med_hosp_3: 'KPJ Damansara', med_hosp_3_t: 'Specialist Hospital', med_hosp_3_l: 'Damansara Utama (10 mins from ELM)', med_hosp_3_d: 'Specialist clinics, suitable for specific checkups and treatments.',
      med_note: 'Note for International Students:', med_note_d: 'Bring Passport & Medical Card. Most hospitalization is cashless; outpatient usually requires payment first then claim.',
      emg_title: 'Emergency Response Protocol',
      emg_1_t: 'Stay Calm, Assess', emg_1_d: 'Ensure environment is safe. Evacuate if fire/violence. Do not act blindly.',
      emg_2_t: 'Call for Help', emg_2_d: <><strong>Campus Incident:</strong> Call Security +603-2716 2000.<br/><strong>Life Threatening:</strong> Call 999 (Police/Ambulance/Fire).<br/>State: Location, Type of Incident, Injuries.</>,
      emg_3_t: 'Wait & Follow Up', emg_3_d: 'Security will arrive. Submit incident report to DSA afterwards for follow-up and support.',
      cta_title: 'Caring for Mental Health too',
      cta_desc: 'Stressed or homesick? You are not alone. CPCS provides confidential, professional psychological support to all students.',
      cta_btn: 'Book Counseling'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Safe Campus Environment" 
            className="w-full h-full object-cover opacity-60"
            onError={() => setBgImage('https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&q=80&w=1920')}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-slate-900/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-red-600/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-200 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-red-600 pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('emergency-contacts')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-red-600 transition-all shadow-xl shadow-red-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                <Phone className="mr-2 w-5 h-5"/> {t.btn_emergency}
              </button>
              <button 
                onClick={() => navigate(['campus', 'services'])}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_services}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Emergency Hotline Banner (Sticky concept) */}
      <div id="emergency-contacts" className="bg-slate-50 border-b border-slate-200 py-12">
         <div className="max-w-6xl mx-auto px-4">
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 bg-red-600 h-full"></div>
               
               <div className="flex items-center gap-6 z-10">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-600 animate-pulse">
                     <AlertTriangle className="w-8 h-8"/>
                  </div>
                  <div>
                     <h3 className="text-2xl font-bold text-slate-900 mb-1">{t.hotline_title}</h3>
                     <p className="text-slate-500 text-sm">{t.hotline_desc}</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto z-10">
                  <a href="tel:+60327162000" className="flex-1 bg-red-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-all flex items-center justify-center shadow-lg hover:shadow-red-600/30">
                     <Phone className="w-5 h-5 mr-3"/> +603-2716 2000
                  </a>
                  <div className="flex-1 bg-slate-100 text-slate-700 px-6 py-4 rounded-xl font-bold text-sm flex flex-col justify-center items-center border border-slate-200">
                     <span className="text-xs text-slate-400 uppercase tracking-wider mb-1">{t.hotline_police}</span>
                     <span className="text-xl">999</span>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Core Safety Pillars */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.system_title}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
               {t.system_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            {/* Security */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
               <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Shield className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.card_sec}</h3>
               <ul className="space-y-3 text-slate-600 text-sm">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0"/> {t.card_sec_1}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0"/> {t.card_sec_2}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0"/> {t.card_sec_3}</li>
               </ul>
            </div>

            {/* Health */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
               <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Heart className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.card_health}</h3>
               <ul className="space-y-3 text-slate-600 text-sm">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0"/> {t.card_health_1}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0"/> {t.card_health_2}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0"/> {t.card_health_3}</li>
               </ul>
            </div>

            {/* Transport */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
               <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Bus className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-4">{t.card_trans}</h3>
               <ul className="space-y-3 text-slate-600 text-sm">
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0"/> {t.card_trans_1}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0"/> {t.card_trans_2}</li>
                  <li className="flex items-start"><CheckCircle className="w-5 h-5 text-amber-500 mr-3 flex-shrink-0"/> {t.card_trans_3}</li>
               </ul>
            </div>
         </div>
      </div>

      {/* 4. Detailed Sections (Tabs) */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-center mb-12 gap-4">
               <button
                  onClick={() => setActiveSection('security')}
                  className={`px-8 py-3 rounded-full font-bold transition-all border ${activeSection === 'security' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'}`}
               >
                  {t.tab_sec}
               </button>
               <button
                  onClick={() => setActiveSection('medical')}
                  className={`px-8 py-3 rounded-full font-bold transition-all border ${activeSection === 'medical' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'}`}
               >
                  {t.tab_med}
               </button>
               <button
                  onClick={() => setActiveSection('emergency')}
                  className={`px-8 py-3 rounded-full font-bold transition-all border ${activeSection === 'emergency' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'}`}
               >
                  {t.tab_emg}
               </button>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-200 min-h-[400px]">
               {activeSection === 'security' && (
                  <div className="animate-fade-in space-y-8">
                     <div className="flex items-start gap-6">
                        <Lock className="w-10 h-10 text-slate-700 flex-shrink-0 mt-1"/>
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.sec_access_t}</h3>
                           <p className="text-slate-600 mb-4 leading-relaxed">
                              {t.sec_access_d}
                           </p>
                           <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm text-slate-600">
                              <span className="font-bold block mb-1">{t.sec_visitor}</span>
                              {t.sec_visitor_d}
                           </div>
                        </div>
                     </div>
                     <div className="border-t border-slate-100 pt-8 flex items-start gap-6">
                        <Users className="w-10 h-10 text-slate-700 flex-shrink-0 mt-1"/>
                        <div>
                           <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.sec_harass_t}</h3>
                           <p className="text-slate-600 mb-4 leading-relaxed">
                              {t.sec_harass_d}
                           </p>
                           <button onClick={() => navigate(['contact'])} className="text-blue-600 font-bold hover:underline flex items-center">
                              {t.btn_report} <ArrowRight className="ml-2 w-4 h-4"/>
                           </button>
                        </div>
                     </div>
                  </div>
               )}

               {activeSection === 'medical' && (
                  <div className="animate-fade-in">
                     <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                        <MapPin className="w-6 h-6 mr-3 text-red-500"/> {t.med_title}
                     </h3>
                     <div className="grid md:grid-cols-2 gap-6">
                        <div className="border border-slate-200 p-6 rounded-2xl hover:border-red-200 transition-colors">
                           <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-lg text-slate-800">{t.med_hosp_1}</h4>
                              <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">{t.med_hosp_1_t}</span>
                           </div>
                           <p className="text-slate-500 text-sm mb-4">{t.med_hosp_1_l}</p>
                           <p className="text-slate-600 text-sm">{t.med_hosp_1_d}</p>
                        </div>
                        <div className="border border-slate-200 p-6 rounded-2xl hover:border-red-200 transition-colors">
                           <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-lg text-slate-800">{t.med_hosp_2}</h4>
                              <span className="bg-blue-100 text-blue-600 text-xs font-bold px-2 py-1 rounded">{t.med_hosp_2_t}</span>
                           </div>
                           <p className="text-slate-500 text-sm mb-4">{t.med_hosp_2_l}</p>
                           <p className="text-slate-600 text-sm">{t.med_hosp_2_d}</p>
                        </div>
                        <div className="border border-slate-200 p-6 rounded-2xl hover:border-red-200 transition-colors">
                           <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-lg text-slate-800">{t.med_hosp_3}</h4>
                              <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded">{t.med_hosp_3_t}</span>
                           </div>
                           <p className="text-slate-500 text-sm mb-4">{t.med_hosp_3_l}</p>
                           <p className="text-slate-600 text-sm">{t.med_hosp_3_d}</p>
                        </div>
                     </div>
                     <div className="mt-8 bg-blue-50 p-4 rounded-xl flex items-start">
                        <Info className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0"/>
                        <p className="text-sm text-blue-800">
                           <strong>{t.med_note}</strong> {t.med_note_d}
                        </p>
                     </div>
                  </div>
               )}

               {activeSection === 'emergency' && (
                  <div className="animate-fade-in">
                     <h3 className="text-2xl font-bold text-slate-900 mb-8">{t.emg_title}</h3>
                     <div className="space-y-8 relative">
                        {/* Timeline Line */}
                        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-slate-200 hidden md:block"></div>

                        <div className="relative md:pl-16">
                           <div className="absolute left-0 top-0 w-12 h-12 bg-red-600 rounded-full text-white font-bold flex items-center justify-center z-10 hidden md:flex">1</div>
                           <h4 className="font-bold text-lg text-slate-800 mb-2">{t.emg_1_t}</h4>
                           <p className="text-slate-600 text-sm">
                              {t.emg_1_d}
                           </p>
                        </div>

                        <div className="relative md:pl-16">
                           <div className="absolute left-0 top-0 w-12 h-12 bg-slate-900 rounded-full text-white font-bold flex items-center justify-center z-10 hidden md:flex">2</div>
                           <h4 className="font-bold text-lg text-slate-800 mb-2">{t.emg_2_t}</h4>
                           <p className="text-slate-600 text-sm">
                              {t.emg_2_d}
                           </p>
                        </div>

                        <div className="relative md:pl-16">
                           <div className="absolute left-0 top-0 w-12 h-12 bg-slate-200 rounded-full text-slate-600 font-bold flex items-center justify-center z-10 hidden md:flex">3</div>
                           <h4 className="font-bold text-lg text-slate-800 mb-2">{t.emg_3_t}</h4>
                           <p className="text-slate-600 text-sm">
                              {t.emg_3_d}
                           </p>
                        </div>
                     </div>
                  </div>
               )}
            </div>
         </div>
      </div>

      {/* 5. Mental Health CTA */}
      <div className="max-w-4xl mx-auto px-4 py-20">
         <div className="bg-emerald-50 rounded-[3rem] p-10 md:p-16 text-center border border-emerald-100">
            <Heart className="w-16 h-16 text-emerald-500 mx-auto mb-6"/>
            <h2 className="text-3xl font-serif font-bold text-emerald-900 mb-4">{t.cta_title}</h2>
            <p className="text-emerald-800 mb-8 max-w-xl mx-auto text-lg">
               {t.cta_desc}
            </p>
            <button onClick={() => navigate(['academics', 'learning-support'])} className="bg-emerald-600 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-emerald-700 transition-all">
               {t.cta_btn}
            </button>
         </div>
      </div>
    </div>
  );
};
