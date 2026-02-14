import React, { useState } from 'react';
import { 
  Award, 
  MapPin, 
  CheckCircle, 
  ArrowRight, 
  Globe, 
  PenTool, 
  Mic, 
  Headphones,
  BookOpen,
  Calendar,
  Star,
  Users
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface LanguageSupportViewProps {
  onNavigate?: (path: string[]) => void;
}

export const LanguageSupportView: React.FC<LanguageSupportViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'muet' | 'ielts'>('muet');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Official Test Centre',
      title: 'MUET / IELTS 英语提升中心',
      subtitle: <>你的英语通关之路，从这里开始。<br/><span className="text-white font-bold">官方授权考点</span> + <span className="text-white font-bold">考官级师资</span> = 稳操胜券。</>,
      btn_consult: '预约备考咨询',
      btn_details: '查看课程详情',
      why_title: '我们的核心优势：主场作战',
      why_desc: <>作为 <span className="font-bold text-teal-600">MUET 官方考点</span> 及 <span className="font-bold text-red-600">IDP IELTS 官方合作伙伴</span>，精英大学为您提供从培训、报名到考试的一站式服务。</>,
      adv_1_t: '原场考试', adv_1_d: '在熟悉的校园环境参加考试，消除对考场的陌生感与紧张情绪，发挥出最佳水平。',
      adv_2_t: '考官级导师', adv_2_d: '我们的培训团队包含现任或前任考官。深度解析评分标准，精准打击考试痛点。',
      adv_3_t: '高通过率保障', adv_3_d: '经过系统培训的学生，MUET Band 4 及 IELTS 6.0 以上的达标率远高于平均水平。',
      area_title: '备考专区',
      tab_muet: 'MUET 强化班',
      tab_ielts: 'IELTS 雅思冲刺',
      
      muet_badge: '校内考试首选',
      muet_title: 'MUET 备考强化课程',
      muet_desc: 'MUET (Malaysian University English Test) 是马来西亚公立大学及部分私立大学（包括精英大学）认可的英语水平测试。相比雅思，MUET 费用更低，且同样受认可。',
      hl_title: '课程亮点',
      hl_1: '针对听说读写四项的专项训练',
      hl_2: '历年真题全真模拟 (Mock Exam)',
      hl_3: '独家口语高分模板与写作框架',
      exam_struct: '考试结构解析',
      struct_l: '听力 (Listening)', struct_l_d: '50 分钟 / 90 分',
      struct_s: '口语 (Speaking)', struct_s_d: '30 分钟 / 90 分',
      struct_r: '阅读 (Reading)', struct_r_d: '75 分钟 / 90 分',
      struct_w: '写作 (Writing)', struct_w_d: '75 分钟 / 90 分',
      goal: '目标分数',
      schedule_t: '近期开课时间',
      schedule_d: '配合 MUET 官方考试日期（Session 1, 2, 3）滚动开班。通常在考前 2 个月开始。',
      btn_schedule: '获取最新课表',

      ielts_badge: 'IDP 官方合作',
      ielts_title: 'IELTS 雅思冲刺班',
      ielts_desc: '专为计划通过“双联课程”前往英、美、澳、加深造的学生设计。我们与 IDP 紧密合作，提供最权威的备考资源。',
      ielts_hl_1: '专注于 Academic (学术类) 雅思',
      ielts_hl_2: '1对1 作文精细批改',
      ielts_hl_3: '口语全真模考 (Mock Interview)',
      mod_title: '课程模块',
      mod_w_t: '学术写作突破', mod_w_d: '攻克图表题 (Task 1) 与大作文 (Task 2) 的逻辑结构。',
      mod_s_t: '口语自信表达', mod_s_d: '纠正发音，拓展词汇，提升流利度与连贯性。',
      mod_r_t: '阅读提速技巧', mod_r_d: '掌握 Skimming & Scanning，快速定位答案。',
      ielts_conv_t: '校内考点便利',
      ielts_conv_d: '精英大学定期举办 IDP 雅思考试。学生可直接在校内报名并参加笔试。',
      btn_ielts_date: '查询考试日期',

      comp_title: '我该选择哪一个？',
      comp_h_item: '比较项目', comp_h_muet: 'MUET', comp_h_ielts: 'IELTS (Academic)',
      comp_row1_t: '适用范围', comp_row1_m: '主要用于马来西亚及新加坡大学入学/毕业', comp_row1_i: '全球通用（英、美、澳、加及所有国际学校）',
      comp_row2_t: '考试费用', comp_row2_m: '较低', comp_row2_i: '较高',
      comp_row3_t: '成绩有效期', comp_row3_m: '5 年', comp_row3_i: '2 年',
      comp_row4_t: '难度侧重', comp_row4_m: '偏重学术英语与马来西亚本土语境', comp_row4_i: '国际化标准，考察综合语言运用能力',
      comp_row5_t: '推荐人群', comp_row5_m: '计划在精英大学完成本科学位的学生', comp_row5_i: '计划转学分至海外或申请全球名校硕士的学生',
      
      bottom_cta_title: '不确定您的语言成绩是否达标？',
      bottom_cta_desc: '您可以将现有的成绩单发送给我们，招生老师将为您进行免费评估。',
      bottom_cta_btn: '联系我们进行评估'
    },
    en: {
      badge: 'Official Test Centre',
      title: 'MUET / IELTS Mastery Centre',
      subtitle: <>Your path to English proficiency starts here.<br/><span className="text-white font-bold">Official Test Centre</span> + <span className="text-white font-bold">Examiner-Level Tutors</span> = Guaranteed Success.</>,
      btn_consult: 'Book Consultation',
      btn_details: 'View Course Details',
      why_title: 'Our Core Advantage: Home Ground',
      why_desc: <>As a <span className="font-bold text-teal-600">MUET Official Test Centre</span> and <span className="font-bold text-red-600">IDP IELTS Partner</span>, HELP University offers one-stop service from training to exam registration.</>,
      adv_1_t: 'On-Campus Exam', adv_1_d: 'Take exams in a familiar environment to reduce anxiety and perform at your best.',
      adv_2_t: 'Examiner Tutors', adv_2_d: 'Our training team includes current or former examiners. Deep dive into scoring criteria.',
      adv_3_t: 'High Pass Rate', adv_3_d: 'Students undergoing systematic training have a much higher rate of achieving MUET Band 4 and IELTS 6.0+.',
      area_title: 'Prep Zone',
      tab_muet: 'MUET Intensive',
      tab_ielts: 'IELTS Sprint',
      
      muet_badge: 'Preferred for Local Grad',
      muet_title: 'MUET Intensive Prep Course',
      muet_desc: 'MUET (Malaysian University English Test) is recognized by Malaysian public and private universities. It is more cost-effective than IELTS and widely accepted locally.',
      hl_title: 'Course Highlights',
      hl_1: 'Targeted training for Listening, Speaking, Reading, Writing',
      hl_2: 'Full Mock Exams with past papers',
      hl_3: 'Exclusive high-score templates for Speaking & Writing',
      exam_struct: 'Exam Structure',
      struct_l: 'Listening', struct_l_d: '50 mins / 90 marks',
      struct_s: 'Speaking', struct_s_d: '30 mins / 90 marks',
      struct_r: 'Reading', struct_r_d: '75 mins / 90 marks',
      struct_w: 'Writing', struct_w_d: '75 mins / 90 marks',
      goal: 'Target Score',
      schedule_t: 'Upcoming Intakes',
      schedule_d: 'Rolling intakes aligning with official MUET Session 1, 2, 3 dates. Usually starts 2 months before exams.',
      btn_schedule: 'Get Latest Schedule',

      ielts_badge: 'IDP Official Partner',
      ielts_title: 'IELTS Sprint Class',
      ielts_desc: 'Designed for students planning to transfer to UK, US, Aus, Canada via twinning programs. We partner with IDP to provide authoritative resources.',
      ielts_hl_1: 'Focus on Academic IELTS',
      ielts_hl_2: '1-on-1 Writing Correction',
      ielts_hl_3: 'Full Mock Interview',
      mod_title: 'Course Modules',
      mod_w_t: 'Academic Writing', mod_w_d: 'Master logic for Task 1 (Charts) and Task 2 (Essays).',
      mod_s_t: 'Confident Speaking', mod_s_d: 'Correct pronunciation, expand vocabulary, improve fluency.',
      mod_r_t: 'Reading Speed', mod_r_d: 'Master Skimming & Scanning to locate answers quickly.',
      ielts_conv_t: 'On-Campus Convenience',
      ielts_conv_d: 'HELP hosts IDP IELTS exams regularly. Students can register and take the test on campus.',
      btn_ielts_date: 'Check Exam Dates',

      comp_title: 'Which One Should I Choose?',
      comp_h_item: 'Item', comp_h_muet: 'MUET', comp_h_ielts: 'IELTS (Academic)',
      comp_row1_t: 'Recognition', comp_row1_m: 'Mainly Malaysia & Singapore Universities', comp_row1_i: 'Global (UK, US, Aus, CA & International Schools)',
      comp_row2_t: 'Cost', comp_row2_m: 'Lower', comp_row2_i: 'Higher',
      comp_row3_t: 'Validity', comp_row3_m: '5 Years', comp_row3_i: '2 Years',
      comp_row4_t: 'Focus', comp_row4_m: 'Academic English & Local Context', comp_row4_i: 'International Standard, Comprehensive Skills',
      comp_row5_t: 'Recommended For', comp_row5_m: 'Students completing degree at HELP', comp_row5_i: 'Students transferring overseas or applying for global masters',
      
      bottom_cta_title: 'Unsure if your English results meet the requirements?',
      bottom_cta_desc: 'Send us your current transcripts or test results, and our admissions team will provide a free assessment for you.',
      bottom_cta_btn: 'Contact us for Assessment'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Focus on Exams */}
      <div className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/home/funeng_eng.jpg" 
            alt="Exam Preparation" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-slate-900/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-teal-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-white/80 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-teal-500 pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-teal-500 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-teal-600 transition-all shadow-xl shadow-teal-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_details}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Official Status & Why Us */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.why_title}</h2>
            <p className="text-slate-600 max-w-3xl mx-auto text-lg">
               {t.why_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-1">
               <div className="w-14 h-14 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 mb-6 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <MapPin className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.adv_1_t}</h3>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.adv_1_d}
               </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-1">
               <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Users className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.adv_2_t}</h3>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.adv_2_d}
               </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-1">
               <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <Award className="w-7 h-7"/>
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-3">{t.adv_3_t}</h3>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.adv_3_d}
               </p>
            </div>
         </div>
      </div>

      {/* 3. Course Tabs - Updated Background Gradient */}
      <div id="courses" className="bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900 py-24 text-white relative overflow-hidden">
         {/* Decorative Elements */}
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] -mr-40 -mt-40 pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[80px] -ml-20 -mb-20 pointer-events-none"></div>

         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 md:mb-0">{t.area_title}</h2>
               <div className="flex bg-white/10 p-1 rounded-xl backdrop-blur-sm border border-white/10">
                  <button 
                     onClick={() => setActiveTab('muet')}
                     className={`px-8 py-3 rounded-lg text-base font-bold transition-all ${activeTab === 'muet' ? 'bg-teal-500 text-white shadow-lg' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                  >
                     {t.tab_muet}
                  </button>
                  <button 
                     onClick={() => setActiveTab('ielts')}
                     className={`px-8 py-3 rounded-lg text-base font-bold transition-all ${activeTab === 'ielts' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}
                  >
                     {t.tab_ielts}
                  </button>
               </div>
            </div>

            {/* MUET CONTENT */}
            {activeTab === 'muet' && (
               <div className="animate-fade-in">
                  <div className="flex flex-col lg:flex-row gap-12 mb-16">
                     <div className="lg:w-1/2">
                        <div className="inline-block bg-teal-900/80 text-teal-300 border border-teal-500/50 text-xs font-bold px-3 py-1 rounded mb-4">{t.muet_badge}</div>
                        <h2 className="text-3xl font-serif font-bold text-white mb-6">{t.muet_title}</h2>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                           {t.muet_desc}
                        </p>
                        <div className="bg-white/10 rounded-xl p-6 border border-white/10 backdrop-blur-sm">
                           <h4 className="font-bold text-teal-300 mb-4 flex items-center"><Star className="w-5 h-5 mr-2"/> {t.hl_title}</h4>
                           <ul className="space-y-3 text-sm text-slate-200">
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-teal-400 mr-3 mt-0.5"/> {t.hl_1}</li>
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-teal-400 mr-3 mt-0.5"/> {t.hl_2}</li>
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-teal-400 mr-3 mt-0.5"/> {t.hl_3}</li>
                           </ul>
                        </div>
                     </div>
                     <div className="lg:w-1/2">
                        <div className="bg-white text-slate-900 p-8 rounded-3xl shadow-2xl">
                           <h3 className="text-xl font-bold mb-6 text-teal-800">{t.exam_struct}</h3>
                           <div className="grid grid-cols-2 gap-4">
                              <div className="bg-teal-50 p-4 rounded-xl text-center">
                                 <Headphones className="w-8 h-8 text-teal-600 mx-auto mb-2"/>
                                 <h4 className="font-bold">{t.struct_l}</h4>
                                 <p className="text-xs text-slate-500">{t.struct_l_d}</p>
                              </div>
                              <div className="bg-teal-50 p-4 rounded-xl text-center">
                                 <Mic className="w-8 h-8 text-teal-600 mx-auto mb-2"/>
                                 <h4 className="font-bold">{t.struct_s}</h4>
                                 <p className="text-xs text-slate-500">{t.struct_s_d}</p>
                              </div>
                              <div className="bg-teal-50 p-4 rounded-xl text-center">
                                 <BookOpen className="w-8 h-8 text-teal-600 mx-auto mb-2"/>
                                 <h4 className="font-bold">{t.struct_r}</h4>
                                 <p className="text-xs text-slate-500">{t.struct_r_d}</p>
                              </div>
                              <div className="bg-teal-50 p-4 rounded-xl text-center">
                                 <PenTool className="w-8 h-8 text-teal-600 mx-auto mb-2"/>
                                 <h4 className="font-bold">{t.struct_w}</h4>
                                 <p className="text-xs text-slate-500">{t.struct_w_d}</p>
                              </div>
                           </div>
                           <div className="mt-6 text-center">
                              <span className="text-xs font-bold text-slate-400 uppercase">{t.goal}</span>
                              <div className="text-2xl font-black text-teal-700">Band 4.0 - 5.0</div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  {/* Schedule */}
                  <div className="bg-teal-900/40 border border-teal-500/30 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
                     <div className="flex items-center">
                        <Calendar className="w-10 h-10 text-teal-400 mr-4"/>
                        <div>
                           <h4 className="font-bold text-white text-lg">{t.schedule_t}</h4>
                           <p className="text-slate-300 text-sm">{t.schedule_d}</p>
                        </div>
                     </div>
                     <button onClick={() => navigate(['contact'])} className="bg-teal-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-400 transition-colors shadow-lg whitespace-nowrap">
                        {t.btn_schedule}
                     </button>
                  </div>
               </div>
            )}

            {/* IELTS CONTENT */}
            {activeTab === 'ielts' && (
               <div className="animate-fade-in">
                  <div className="flex flex-col lg:flex-row gap-12 mb-16">
                     <div className="lg:w-1/2">
                        <div className="inline-block bg-red-900/80 text-red-300 border border-red-700/50 text-xs font-bold px-3 py-1 rounded mb-4">{t.ielts_badge}</div>
                        <h2 className="text-3xl font-serif font-bold text-white mb-6">{t.ielts_title}</h2>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                           {t.ielts_desc}
                        </p>
                        <div className="bg-white/10 rounded-xl p-6 border border-white/10 backdrop-blur-sm">
                           <h4 className="font-bold text-red-300 mb-4 flex items-center"><Star className="w-5 h-5 mr-2"/> {t.hl_title}</h4>
                           <ul className="space-y-3 text-sm text-slate-200">
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-red-400 mr-3 mt-0.5"/> {t.ielts_hl_1}</li>
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-red-400 mr-3 mt-0.5"/> {t.ielts_hl_2}</li>
                              <li className="flex items-start"><CheckCircle className="w-4 h-4 text-red-400 mr-3 mt-0.5"/> {t.ielts_hl_3}</li>
                           </ul>
                        </div>
                     </div>
                     <div className="lg:w-1/2">
                        <div className="bg-white text-slate-900 p-8 rounded-3xl shadow-2xl border-t-8 border-red-600">
                           <h3 className="text-xl font-bold mb-6 text-red-800">{t.mod_title}</h3>
                           <div className="space-y-4">
                              <div className="flex items-start">
                                 <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold mr-4 shrink-0">W</div>
                                 <div>
                                    <h4 className="font-bold text-sm">{t.mod_w_t}</h4>
                                    <p className="text-xs text-slate-500">{t.mod_w_d}</p>
                                 </div>
                              </div>
                              <div className="flex items-start">
                                 <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold mr-4 shrink-0">S</div>
                                 <div>
                                    <h4 className="font-bold text-sm">{t.mod_s_t}</h4>
                                    <p className="text-xs text-slate-500">{t.mod_s_d}</p>
                                 </div>
                              </div>
                              <div className="flex items-start">
                                 <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold mr-4 shrink-0">R</div>
                                 <div>
                                    <h4 className="font-bold text-sm">{t.mod_r_t}</h4>
                                    <p className="text-xs text-slate-500">{t.mod_r_d}</p>
                                 </div>
                              </div>
                           </div>
                           <div className="mt-6 text-center border-t border-slate-100 pt-4">
                              <span className="text-xs font-bold text-slate-400 uppercase">{t.goal}</span>
                              <div className="text-2xl font-black text-red-700">Band 6.0 - 7.5</div>
                           </div>
                        </div>
                     </div>
                  </div>
                  
                  {/* Schedule */}
                  <div className="bg-red-900/40 border border-red-500/30 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
                     <div className="flex items-center">
                        <Globe className="w-10 h-10 text-red-400 mr-4"/>
                        <div>
                           <h4 className="font-bold text-white text-lg">{t.ielts_conv_t}</h4>
                           <p className="text-slate-300 text-sm">{t.ielts_conv_d}</p>
                        </div>
                     </div>
                     <button onClick={() => navigate(['contact'])} className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-500 transition-colors shadow-lg whitespace-nowrap">
                        {t.btn_ielts_date}
                     </button>
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* 4. Comparison Table */}
      <div className="max-w-5xl mx-auto px-4 py-24">
         <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-12">{t.comp_title}</h2>
         <div className="overflow-x-auto rounded-3xl shadow-lg border border-slate-200">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                     <th className="p-6 text-slate-500 font-medium text-sm uppercase tracking-wider">{t.comp_h_item}</th>
                     <th className="p-6 text-teal-700 font-black text-lg">{t.comp_h_muet}</th>
                     <th className="p-6 text-red-700 font-black text-lg">{t.comp_h_ielts}</th>
                  </tr>
               </thead>
               <tbody className="text-sm text-slate-600">
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                     <td className="p-6 font-bold text-slate-800">{t.comp_row1_t}</td>
                     <td className="p-6">{t.comp_row1_m}</td>
                     <td className="p-6">{t.comp_row1_i}</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                     <td className="p-6 font-bold text-slate-800">{t.comp_row2_t}</td>
                     <td className="p-6 font-bold text-green-600">{t.comp_row2_m}</td>
                     <td className="p-6 text-slate-600 font-bold">{t.comp_row2_i}</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                     <td className="p-6 font-bold text-slate-800">{t.comp_row3_t}</td>
                     <td className="p-6">{t.comp_row3_m}</td>
                     <td className="p-6">{t.comp_row3_i}</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50">
                     <td className="p-6 font-bold text-slate-800">{t.comp_row4_t}</td>
                     <td className="p-6">{t.comp_row4_m}</td>
                     <td className="p-6">{t.comp_row4_i}</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                     <td className="p-6 font-bold text-slate-800">{t.comp_row5_t}</td>
                     <td className="p-6">{t.comp_row5_m}</td>
                     <td className="p-6">{t.comp_row5_i}</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

      {/* 5. CTA */}
      <div className="bg-slate-50 border-t border-slate-200 py-20 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{t.bottom_cta_title}</h2>
            <p className="text-slate-500 mb-8">
               {t.bottom_cta_desc}
            </p>
            <button onClick={() => navigate(['contact'])} className="bg-teal-600 text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-teal-700 transition-all">
               {t.bottom_cta_btn}
            </button>
         </div>
      </div>
    </div>
  );
};