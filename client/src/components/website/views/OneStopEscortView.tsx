
import React from 'react';
import { 
  Shield, 
  Heart, 
  BookOpen, 
  Users, 
  Activity, 
  FileText, 
  Clock, 
  Phone, 
  CheckCircle, 
  ArrowRight,
  UserCheck,
  Home,
  Stethoscope,
  Gift
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface OneStopEscortViewProps {
  onNavigate?: (path: string[]) => void;
}

export const OneStopEscortView: React.FC<OneStopEscortViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'One-Stop Study Support',
      title: '一站式留学护航计划',
      subtitle: <>留学不只是拿到 Offer，<br/>更是从 <span className="text-white font-bold">“成功留学”</span> 到 <span className="text-white font-bold">“留学成功”</span> 的全过程。</>,
      btn_consult: '咨询托管服务',
      btn_why: '为什么需要护航？',
      pain_title: '直击留学三大痛点',
      pain_sub: '许多学生初次出国，面临的挑战往往超出预期。我们不仅解决问题，更预防问题。',
      p1_t: '学业掉队', p1_d: '不适应全英文授课与自主学习模式，导致挂科、出勤率不足，甚至面临退学风险。',
      p2_t: '生活孤单', p2_d: '文化差异导致社交圈狭窄，生病无人照顾，遇到紧急情况（如签证过期）手足无措。',
      p3_t: '信息断层', p3_d: '家长在国内无法了解孩子真实情况，只听到“报喜不报忧”，发现问题时往往为时已晚。',
      sol_badge: 'Our Solution',
      sol_title: '首创“双导师”责任制',
      sol_desc: '不仅是行政管理，更是有温度的陪伴。每个学生配备一名学术导师与一名生活导师。',
      men_aca_t: '学术导师', men_aca_s: 'Academic Mentor',
      men_aca_list: ['选课指导：每学期初协助制定选课计划，避免选错课。', '考勤与进度监控：每周跟进出勤率，关键节点强提醒。', '课业辅导对接：发现学科短板时，及时安排针对性补习。'],
      men_life_t: '生活导师', men_life_s: 'Life Mentor',
      men_life_list: ['生活安顿：协助办理银行卡、手机卡、住宿入住。', '医疗协助：生病时提供陪诊支持，协助处理保险理赔。', '签证管理：提前3个月提醒续签，协助准备材料。'],
      mod_title: '四大护航模块详情',
      mod_1_t: '透明化家校互联', mod_1_d: '打破信息差。我们建立了标准化的反馈机制，让家长在国内也能像在身边一样了解孩子的成长轨迹，同时尊重学生的隐私与独立性。',
      mod_1_sub1: '季度成长报告', mod_1_sub1_d: '涵盖出勤、成绩趋势、生活状态及财务建议。',
      mod_1_sub2: '紧急响应专线', mod_1_sub2_d: '快速紧急响应热线，突发情况第一时间介入处理。',
      mod_2_t: '身心健康支持', mod_2_d: '不仅关注身体健康，更关注心理韧性。我们提供全方位的支持网络，帮助学生建立积极的留学心态。',
      mod_2_sub1: '心理疏导', mod_2_sub1_d: '定期心理健康讲座，对接专业心理咨询。',
      mod_2_sub2: '安全住宿', mod_2_sub2_d: '安排入住24小时安保的别墅公寓，定期巡查。',
      flow_title: '护航服务流程',
      steps: [
        { title: '申请建档', desc: '了解学生背景，建立个人成长档案' },
        { title: '导师匹配', desc: '分配专属学术导师与生活导师' },
        { title: '制定计划', desc: '设定学期目标与生活规划' },
        { title: '全程陪伴', desc: '执行监督、反馈与持续优化' },
      ],
      cta_title: '给孩子最好的留学保障',
      cta_desc: '无论是在学业上还是生活上，我们都致力于提供超出预期的支持。',
      ben_1_t: '灵活的辅助时间', ben_1_d: '我们会定期安排额外的辅导与交流时间。配合小组学习与在线支持，确保不影响平日的正课。',
      ben_2_t: '系统化课程架构', ben_2_d: '为期 3 个学期的递进式支持计划。从强化基础英语到巩固学术英语，确保持续进步。',
      ben_3_t: '独家超值福利', ben_3_d: '预付三个学期费用，即可免费获得多门专业在线课程学习权限（有效期一年），助力全面技能提升。',
      card_title: '一站式护航服务',
      card_desc: '这是对未来最好的投资。通过专业的指导与关怀，让留学之路更加顺畅，让家长更加安心。',
      card_btn: '立即申请护航 / 联系顾问详解'
    },
    en: {
      badge: 'One-Stop Study Support',
      title: 'One-Stop Study Support',
      subtitle: <>Studying abroad is not just about getting an Offer,<br/>it's the journey from <span className="text-white font-bold">"Getting In"</span> to <span className="text-white font-bold">"Graduating Successfully"</span>.</>,
      btn_consult: 'Enquire Service',
      btn_why: 'Why Do You Need It?',
      pain_title: 'Addressing 3 Major Pain Points',
      pain_sub: 'Many students face unexpected challenges when studying abroad for the first time. We prevent problems before they arise.',
      p1_t: 'Academic Struggles', p1_d: 'Difficulty adapting to English instruction and independent learning, leading to failed subjects or low attendance.',
      p2_t: 'Loneliness', p2_d: 'Narrow social circle due to culture gap, helplessness during illness or emergencies.',
      p3_t: 'Information Gap', p3_d: 'Parents back home only hear "good news", often discovering issues when it is too late.',
      sol_badge: 'Our Solution',
      sol_title: 'Double Mentor System',
      sol_desc: 'More than administration, it is compassionate companionship. Every student gets an Academic Mentor and a Life Mentor.',
      men_aca_t: 'Academic Mentor', men_aca_s: 'Academic Mentor',
      men_aca_list: ['Subject Selection: Plan courses early to avoid mistakes.', 'Progress Monitoring: Weekly attendance check & assignment reminders.', 'Tutoring: Arrange specific help for weak subjects.'],
      men_life_t: 'Life Mentor', men_life_s: 'Life Mentor',
      men_life_list: ['Settling In: Bank account, SIM card, accommodation setup.', 'Medical Aid: Hospital accompaniment & insurance claims.', 'Visa Mgmt: Renewal reminders 3 months prior.'],
      mod_title: '4 Core Support Modules',
      mod_1_t: 'Home-School Connection', mod_1_d: 'Bridging the gap. Standardized feedback mechanism keeps parents informed while respecting student privacy.',
      mod_1_sub1: 'Quarterly Reports', mod_1_sub1_d: 'Attendance, grades, lifestyle & financial advice.',
      mod_1_sub2: 'Emergency Line', mod_1_sub2_d: 'Rapid response hotline for immediate intervention.',
      mod_2_t: 'Health & Wellness', mod_2_d: 'Focusing on physical health and mental resilience. Building a positive study abroad mindset.',
      mod_2_sub1: 'Counseling', mod_2_sub1_d: 'Mental health talks & professional counseling access.',
      mod_2_sub2: 'Safe Housing', mod_2_sub2_d: '24/7 guarded villa apartments with regular checks.',
      flow_title: 'Service Workflow',
      steps: [
        { title: 'Profiling', desc: 'Understand background, create profile' },
        { title: 'Matching', desc: 'Assign Academic & Life Mentors' },
        { title: 'Planning', desc: 'Set semester goals & life plans' },
        { title: 'Support', desc: 'Monitor, feedback & optimize' },
      ],
      cta_title: 'Best Assurance for Your Child',
      cta_desc: 'We are committed to providing support that exceeds expectations in both academics and life.',
      ben_1_t: 'Flexible Timing', ben_1_d: 'Extra coaching sessions scheduled without clashing with main classes.',
      ben_2_t: 'Systematic Structure', ben_2_d: '3-semester progressive plan. From basic to academic English reinforcement.',
      ben_3_t: 'Exclusive Bonus', ben_3_d: 'Pre-pay 3 semesters to get free access to professional online courses for one year.',
      card_title: 'One-Stop Service',
      card_desc: 'The best investment for the future. Professional guidance makes the journey smoother and parents more assured.',
      card_btn: 'Apply Now / Contact Advisor'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/home/funeng_reception.jpg" 
            alt="Mentorship Support" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-blue-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-white/80 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-blue-500 pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('why-need')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_why}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Pain Points (Why Need) */}
      <div id="why-need" className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.pain_title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
               {t.pain_sub}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-red-50 p-8 rounded-3xl border border-red-100 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-red-500 shadow-sm">
                  <Activity className="w-8 h-8"/>
               </div>
               <h3 className="font-bold text-xl text-red-800 mb-3">{t.p1_t}</h3>
               <p className="text-sm text-red-700/80 leading-relaxed">
                  {t.p1_d}
               </p>
            </div>
            <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-orange-500 shadow-sm">
                  <Heart className="w-8 h-8"/>
               </div>
               <h3 className="font-bold text-xl text-orange-800 mb-3">{t.p2_t}</h3>
               <p className="text-sm text-orange-700/80 leading-relaxed">
                  {t.p2_d}
               </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 text-slate-600 shadow-sm">
                  <FileText className="w-8 h-8"/>
               </div>
               <h3 className="font-bold text-xl text-slate-800 mb-3">{t.p3_t}</h3>
               <p className="text-sm text-slate-600/80 leading-relaxed">
                  {t.p3_d}
               </p>
            </div>
         </div>
      </div>

      {/* 3. Core Services - Double Mentor System */}
      <div className="bg-blue-900 text-white py-24 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
               <span className="text-blue-300 font-bold tracking-widest text-xs uppercase mb-2 block">{t.sol_badge}</span>
               <h2 className="text-3xl md:text-5xl font-serif font-bold">{t.sol_title}</h2>
               <p className="text-white/90 mt-4 max-w-2xl mx-auto text-lg">
                  {t.sol_desc}
               </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
               {/* Academic Mentor */}
               <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:bg-white/15 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex items-center mb-8">
                     <div className="w-14 h-14 bg-white text-blue-900 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <BookOpen className="w-7 h-7"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold">{t.men_aca_t}</h3>
                        <p className="text-blue-200 text-sm">{t.men_aca_s}</p>
                     </div>
                  </div>
                  <ul className="space-y-4 text-blue-50">
                     {t.men_aca_list.map((item, i) => (
                        <li key={i} className="flex items-start">
                           <CheckCircle className="w-5 h-5 text-blue-400 mr-3 mt-0.5 flex-shrink-0"/>
                           <span>{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Life Mentor */}
               <div className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:bg-white/15 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
                  <div className="flex items-center mb-8">
                     <div className="w-14 h-14 bg-white text-orange-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <Heart className="w-7 h-7"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold">{t.men_life_t}</h3>
                        <p className="text-orange-200 text-sm">{t.men_life_s}</p>
                     </div>
                  </div>
                  <ul className="space-y-4 text-blue-50">
                     {t.men_life_list.map((item, i) => (
                        <li key={i} className="flex items-start">
                           <CheckCircle className="w-5 h-5 text-orange-400 mr-3 mt-0.5 flex-shrink-0"/>
                           <span>{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Detailed Service Modules */}
      <div className="bg-slate-50 py-24">
         <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">{t.mod_title}</h2>
            
            <div className="space-y-8">
               {/* Module 1: Home-School Connection */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-full md:w-1/3 flex justify-center">
                     <div className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center relative">
                        <Users className="w-20 h-20 text-blue-600"/>
                        <div className="absolute top-0 right-0 bg-white p-2 rounded-lg shadow-md border border-blue-100">
                           <FileText className="w-6 h-6 text-slate-500"/>
                        </div>
                     </div>
                  </div>
                  <div className="w-full md:w-2/3">
                     <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.mod_1_t}</h3>
                     <p className="text-slate-600 leading-relaxed mb-6">
                        {t.mod_1_d}
                     </p>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-4 rounded-xl">
                           <h4 className="font-bold text-slate-800 text-sm mb-1">{t.mod_1_sub1}</h4>
                           <p className="text-xs text-slate-500">{t.mod_1_sub1_d}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                           <h4 className="font-bold text-slate-800 text-sm mb-1">{t.mod_1_sub2}</h4>
                           <p className="text-xs text-slate-500">{t.mod_1_sub2_d}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Module 2: Health & Safety */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row-reverse gap-8 items-center">
                  <div className="w-full md:w-1/3 flex justify-center">
                     <div className="w-48 h-48 bg-green-50 rounded-full flex items-center justify-center relative">
                        <Shield className="w-20 h-20 text-green-600"/>
                        <div className="absolute top-0 left-0 bg-white p-2 rounded-lg shadow-md border border-green-100">
                           <Stethoscope className="w-6 h-6 text-slate-500"/>
                        </div>
                     </div>
                  </div>
                  <div className="w-full md:w-2/3">
                     <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.mod_2_t}</h3>
                     <p className="text-slate-600 leading-relaxed mb-6">
                        {t.mod_2_d}
                     </p>
                     <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-50 p-4 rounded-xl">
                           <h4 className="font-bold text-slate-800 text-sm mb-1">{t.mod_2_sub1}</h4>
                           <p className="text-xs text-slate-500">{t.mod_2_sub1_d}</p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-xl">
                           <h4 className="font-bold text-slate-800 text-sm mb-1">{t.mod_2_sub2}</h4>
                           <p className="text-xs text-slate-500">{t.mod_2_sub2_d}</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Service Flow */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <h2 className="text-2xl font-bold text-center mb-12 text-slate-900">{t.flow_title}</h2>
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 -z-10"></div>
            
            {t.steps.map((step, i) => (
               <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-sm hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                     {i+1}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-slate-500">{step.desc}</p>
               </div>
            ))}
         </div>
      </div>

      {/* 6. CTA & Benefits */}
      <div className="bg-slate-900 py-20 text-white">
         <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
               <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                  {t.cta_desc}
               </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
               
               {/* Left: Benefits List */}
               <div className="space-y-8">
                  <div className="flex items-start">
                     <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 text-help-gold">
                        <Clock className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="text-xl font-bold mb-2">{t.ben_1_t}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                           {t.ben_1_d}
                        </p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 text-help-gold">
                        <Activity className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="text-xl font-bold mb-2">{t.ben_2_t}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                           {t.ben_2_d}
                        </p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mr-6 text-help-gold">
                        <Gift className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="text-xl font-bold mb-2">{t.ben_3_t}</h4>
                        <p className="text-slate-400 text-sm leading-relaxed">
                           {t.ben_3_d}
                        </p>
                     </div>
                  </div>
               </div>

               {/* Right: Pricing Card */}
               <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden text-center border border-white/20">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                  <h3 className="text-3xl font-bold mb-6 text-white pt-8">{t.card_title}</h3>
                  
                  <p className="text-sm text-white/90 mb-10 leading-relaxed px-4">
                     {t.card_desc}
                  </p>
                  
                  <div className="space-y-4">
                     <button onClick={() => navigate(['contact'])} className="w-full bg-white text-blue-700 px-6 py-4 rounded-xl font-bold shadow-lg hover:bg-blue-50 transition-all">
                        {t.card_btn}
                     </button>
                  </div>
               </div>

            </div>
         </div>
      </div>
    </div>
  );
};
