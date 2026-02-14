
import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Globe, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  FileText,
  Languages,
  School,
  Calculator
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AdmissionRequirementsViewProps {
  onNavigate?: (path: string[]) => void;
}

export const AdmissionRequirementsView: React.FC<AdmissionRequirementsViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'foundation' | 'diploma' | 'degree' | 'postgrad'>('degree');
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/internal/application.webp');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Entry Requirements',
      title: '入学资格要求',
      subtitle: '我们欢迎来自不同教育背景的学生。无论您是高中生、大专毕业生还是职场人士，这里都有适合您的升学路径。',
      btn_assess: '免费成绩评估',
      btn_english: '查看语言要求',
      tab_foundation: '大学预科 (Foundation)',
      tab_diploma: '文凭课程 (Diploma)',
      tab_degree: '本科学位 (Degree)',
      tab_postgrad: '研究生 (Master/PhD)',
      
      // Foundation
      f_title: '大学预科入学要求',
      f_sub: '适合高二完成或高三毕业的学生',
      f_acad: '学术要求 (中国学历)',
      f_item1: <><strong>高二完成：</strong>相关科目平均分达到 <strong>70%</strong> 以上。</>,
      f_item2: <><strong>高三毕业：</strong>相关科目平均分达到 <strong>60%</strong> 以上。</>,
      f_item3: <><strong>O-Level / IGCSE：</strong>至少 <strong>5门</strong> 科目获得 Credit (C及以上)。</>,
      f_subj_t: '科目特定要求',
      f_subj_sub: '根据您未来想衔接的本科方向：',
      f_subj_sci: '理科预科 (Foundation in Science):',
      f_subj_sci_d: '数学及2门理科科目（物理/化学/生物）需及格/达标。',
      f_subj_arts: '文科预科 (Foundation in Arts):',
      f_subj_arts_d: '通常无特定科目限制，建议英语与数学及格。',

      // Diploma
      d_title: '文凭课程入学要求',
      d_sub: '技能型导向，门槛相对灵活',
      d_acad: '学术要求 (中国学历)',
      d_item1: <><strong>高三毕业：</strong>至少 <strong>3门</strong> 科目及格（或平均分 50%-60%）。</>,
      d_item2: <><strong>职高/中专：</strong>相关专业毕业，成绩单需经审核。</>,
      d_item3: <><strong>O-Level / IGCSE：</strong>至少 <strong>3门</strong> 科目获得 Credit (C及以上)。</>,
      d_extra_t: '附加说明',
      d_extra_1: <><strong>IT/计算机文凭：</strong>通常要求数学科目必须及格（Credit）。</>,
      d_extra_2: <><strong>会计文凭：</strong>通常要求数学科目及格。</>,
      d_extra_3: <><strong>大众传播/早期教育：</strong>对英语能力有一定要求（虽无需雅思入学，但需通过校内测试）。</>,

      // Degree
      deg_title: '本科学位入学要求',
      deg_sub: 'Most Popular Choice',
      deg_acad: '学术要求 (中国学历)',
      deg_item1: <><strong>高三毕业：</strong>平均分 <strong>70% - 75%</strong> 以上（视具体专业而定）。</>,
      deg_item2: <><strong>高考成绩：</strong>达到所在省份总分的 <strong>60% - 70%</strong>（部分专业接受）。</>,
      deg_item3: <><strong>大专毕业生：</strong>可申请学分转移 (Credit Transfer)，直接进入大二或大三。</>,
      deg_intl: '国际学历要求',
      deg_special: '热门专业特别要求',
      deg_spec_psy: '心理学 (Psychology)', deg_spec_psy_d: '需高中数学及一门理科科目（物理/化学/生物/普科）及格 (Credit)。',
      deg_spec_it: '计算机/IT (Computing)', deg_spec_it_d: '需高中数学科目及格 (Credit)。数据科学方向要求更高数学成绩。',
      deg_spec_acc: '会计与金融 (Accounting)', deg_spec_acc_d: '需高中数学科目及格 (Credit)。',

      // Postgrad
      pg_title: '研究生入学要求',
      pg_sub: 'Master & PhD',
      pg_mas: '硕士学位 (Master\'s Degree)',
      pg_mas_1: <><strong>标准入学：</strong>拥有受认可的本科学位，CGPA <strong>2.50</strong> 及以上。</>,
      pg_mas_2: <><strong>条件入学：</strong>若 CGPA 在 2.00 - 2.50 之间，需通过内部评估或具有至少5年相关工作经验。</>,
      pg_apel: 'APEL.A 通道 (工作经验入学)',
      pg_apel_d: '年满30岁，拥有STPM/Diploma学历，并具有丰富相关工作经验者，可通过 APEL.A 认证直接申请硕士。',
      pg_phd: '博士学位 (PhD / DBA)',
      pg_phd_1: <>拥有受认可的<strong>硕士学位</strong> (Master's Degree)。</>,
      pg_phd_2: <>需提交初步<strong>研究计划书 (Research Proposal)</strong> (针对 PhD)。</>,
      pg_phd_3: 'DBA 通常要求具有一定年限的管理层工作经验。',

      // English
      eng_title: '英语语言要求',
      eng_desc: '作为全英文授课的大学，我们要求学生具备一定的英语能力。以下是主要课程的最低语言要求参考。',
      eng_found: '预科 / 文凭',
      eng_found_sub: '或 TOEFL iBT 34+ <br/>或 MUET Band 3',
      eng_deg: '本科学位',
      eng_deg_sub: '一般专业 5.5 <br/>传媒/心理学/TESL 通常需 6.0<br/>或 MUET 3.5-4.0',
      eng_pg: '研究生',
      eng_pg_sub: '或 TOEFL iBT 60+ <br/>或 MUET Band 4',
      eng_help_t: '担心语言不达标？',
      eng_help_d: <>别担心！您可以参加精英赋能中心的 <strong>MUET/IELTS 英语提升班</strong>。作为官方授权考点，我们提供考官级导师的针对性备考训练，助您快速通过考试，无缝衔接专业课程。<br/><span className="text-help-gold text-xs mt-2 block hover:underline cursor-pointer font-bold" onClick={() => navigate(['empower', 'language'])}>了解英语提升班详情 →</span></>,

      // CTA
      cta_title: '仍不确定自己是否符合资格？',
      cta_desc: '入学要求可能会随政策微调。最准确的方法是让我们的招生老师为您进行一对一的免费评估。',
      cta_btn1: '联系招生官评估',
      cta_btn2: '浏览申请流程'
    },
    en: {
      badge: 'Entry Requirements',
      title: 'Entry Requirements',
      subtitle: 'We welcome students from diverse educational backgrounds. Whether you are a high school student, diploma graduate, or working professional, there is a pathway for you.',
      btn_assess: 'Free Assessment',
      btn_english: 'View English Reqs',
      tab_foundation: 'Foundation',
      tab_diploma: 'Diploma',
      tab_degree: 'Degree',
      tab_postgrad: 'Postgraduate',
      
      // Foundation
      f_title: 'Foundation Entry Requirements',
      f_sub: 'For Year 11/12 Students',
      f_acad: 'Academic Requirements',
      f_item1: <><strong>Year 11 (High School Year 2):</strong> Average score of <strong>70%</strong> and above in relevant subjects.</>,
      f_item2: <><strong>Year 12 (High School Graduate):</strong> Average score of <strong>60%</strong> and above in relevant subjects.</>,
      f_item3: <><strong>O-Level / IGCSE:</strong> Minimum <strong>5 Credits</strong> (Grade C and above).</>,
      f_subj_t: 'Subject Specifics',
      f_subj_sub: 'Depending on your intended undergraduate stream:',
      f_subj_sci: 'Foundation in Science:',
      f_subj_sci_d: 'Pass in Mathematics and 2 Science subjects (Physics/Chemistry/Biology).',
      f_subj_arts: 'Foundation in Arts:',
      f_subj_arts_d: 'No specific subject restrictions usually; Pass in English and Mathematics recommended.',

      // Diploma
      d_title: 'Diploma Entry Requirements',
      d_sub: 'Skills-oriented, flexible entry',
      d_acad: 'Academic Requirements',
      d_item1: <><strong>High School Graduate:</strong> Pass in at least <strong>3 subjects</strong> (or avg 50%-60%).</>,
      d_item2: <><strong>Vocational/Technical School:</strong> Relevant qualification, subject to transcript review.</>,
      d_item3: <><strong>O-Level / IGCSE:</strong> Minimum <strong>3 Credits</strong> (Grade C and above).</>,
      d_extra_t: 'Additional Notes',
      d_extra_1: <><strong>IT/Computing Diploma:</strong> Usually requires a Credit in Mathematics.</>,
      d_extra_2: <><strong>Accounting Diploma:</strong> Usually requires a pass in Mathematics.</>,
      d_extra_3: <><strong>Mass Comm/ECE:</strong> English proficiency required (Internal placement test available).</>,

      // Degree
      deg_title: 'Bachelor Degree Entry Requirements',
      deg_sub: 'Most Popular Choice',
      deg_acad: 'Academic Requirements',
      deg_item1: <><strong>High School Graduate:</strong> Average <strong>70% - 75%</strong>+ (Depends on program).</>,
      deg_item2: <><strong>Gaokao (China):</strong> <strong>60% - 70%</strong> of total score (Accepted by some programs).</>,
      deg_item3: <><strong>Diploma Graduates:</strong> Can apply for Credit Transfer into Year 2 or Year 3.</>,
      deg_intl: 'International Qualifications',
      deg_special: 'Specific Programme Requirements',
      deg_spec_psy: 'Psychology', deg_spec_psy_d: 'Credit in Math and one Science subject (Physics/Chem/Bio/Gen Science).',
      deg_spec_it: 'Computing/IT', deg_spec_it_d: 'Credit in Mathematics. Data Science requires higher Math score.',
      deg_spec_acc: 'Accounting & Finance', deg_spec_acc_d: 'Credit in Mathematics required.',

      // Postgrad
      pg_title: 'Postgraduate Entry Requirements',
      pg_sub: 'Master & PhD',
      pg_mas: 'Master\'s Degree',
      pg_mas_1: <><strong>Standard Entry:</strong> Recognized Bachelor’s degree with CGPA <strong>2.50</strong> and above.</>,
      pg_mas_2: <><strong>Conditional Entry:</strong> CGPA 2.00 - 2.50 requires internal assessment or min. 5 years relevant work experience.</>,
      pg_apel: 'APEL.A (Prior Experiential Learning)',
      pg_apel_d: 'Age 30+, STPM/Diploma, and relevant work experience. Can apply for Master’s directly via APEL.A.',
      pg_phd: 'Doctoral Degree (PhD / DBA)',
      pg_phd_1: <>Recognized <strong>Master's Degree</strong>.</>,
      pg_phd_2: <><strong>Research Proposal</strong> required (for PhD).</>,
      pg_phd_3: 'DBA usually requires several years of managerial experience.',

      // English
      eng_title: 'English Language Requirements',
      eng_desc: 'As an English-medium university, students must meet english proficiency standards. Below are the minimum requirements.',
      eng_found: 'Foundation / Diploma',
      eng_found_sub: 'or TOEFL iBT 34+ <br/>or MUET Band 3',
      eng_deg: 'Bachelor Degree',
      eng_deg_sub: 'General: 5.5 <br/>Comm/Psych/TESL: 6.0<br/>or MUET 3.5-4.0',
      eng_pg: 'Postgraduate',
      eng_pg_sub: 'or TOEFL iBT 60+ <br/>or MUET Band 4',
      eng_help_t: 'Worried about English?',
      eng_help_d: <>Don't worry! Join our <strong>MUET/IELTS Intensive Class</strong> at the Elite Empowerment Centre. As an official test centre, we provide targeted training to help you pass quickly.<br/><span className="text-help-gold text-xs mt-2 block hover:underline cursor-pointer font-bold" onClick={() => navigate(['empower', 'language'])}>View English Class Details →</span></>,

      // CTA
      cta_title: 'Still Unsure?',
      cta_desc: 'Requirements may vary slightly. The most accurate way is to get a free 1-on-1 assessment from our admissions team.',
      cta_btn1: 'Contact Admissions',
      cta_btn2: 'View Process'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Admission Requirements" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-200 max-w-2xl leading-relaxed font-light drop-shadow-md mb-10">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_assess} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => document.getElementById('english-req')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_english}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Content - Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="flex flex-col md:flex-row justify-center mb-16 gap-4">
            {[
               { id: 'foundation', label: t.tab_foundation },
               { id: 'diploma', label: t.tab_diploma },
               { id: 'degree', label: t.tab_degree },
               { id: 'postgrad', label: t.tab_postgrad }
            ].map((tab) => (
               <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-xl font-bold text-sm md:text-base transition-all duration-300 border-2 ${
                     activeTab === tab.id 
                     ? 'bg-white border-help-red text-slate-900 shadow-lg scale-105' 
                     : 'bg-white border-slate-100 text-slate-500 hover:border-help-red/30 hover:text-help-red'
                  }`}
               >
                  {tab.label}
               </button>
            ))}
         </div>

         {/* TAB CONTENT */}
         <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-200 shadow-inner min-h-[500px]">
            
            {/* 1. FOUNDATION */}
            {activeTab === 'foundation' && (
               <div className="animate-fade-in">
                  <div className="flex items-center mb-8">
                     <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 mr-4">
                        <School className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.f_title}</h3>
                        <p className="text-slate-500 text-sm">{t.f_sub}</p>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-teal-500">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 text-teal-500"/> {t.f_acad}</h4>
                        <ul className="space-y-4 text-slate-600">
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.f_item1}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.f_item2}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-teal-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.f_item3}</span>
                           </li>
                        </ul>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-blue-500">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><Calculator className="w-5 h-5 mr-2 text-blue-500"/> {t.f_subj_t}</h4>
                        <p className="text-sm text-slate-500 mb-4">{t.f_subj_sub}</p>
                        <ul className="space-y-3 text-slate-600 text-sm">
                           <li className="p-3 bg-slate-50 rounded-lg">
                              <span className="font-bold text-slate-800 block mb-1">{t.f_subj_sci}</span>
                              {t.f_subj_sci_d}
                           </li>
                           <li className="p-3 bg-slate-50 rounded-lg">
                              <span className="font-bold text-slate-800 block mb-1">{t.f_subj_arts}</span>
                              {t.f_subj_arts_d}
                           </li>
                        </ul>
                     </div>
                  </div>
               </div>
            )}

            {/* 2. DIPLOMA */}
            {activeTab === 'diploma' && (
               <div className="animate-fade-in">
                  <div className="flex items-center mb-8">
                     <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mr-4">
                        <FileText className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.d_title}</h3>
                        <p className="text-slate-500 text-sm">{t.d_sub}</p>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-orange-500">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 text-orange-500"/> {t.d_acad}</h4>
                        <ul className="space-y-4 text-slate-600">
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.d_item1}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.d_item2}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.d_item3}</span>
                           </li>
                        </ul>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-slate-500">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><AlertCircle className="w-5 h-5 mr-2 text-slate-500"/> {t.d_extra_t}</h4>
                        <ul className="space-y-3 text-slate-600 text-sm">
                           <li className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              <span>{t.d_extra_1}</span>
                           </li>
                           <li className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              <span>{t.d_extra_2}</span>
                           </li>
                           <li className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              <span>{t.d_extra_3}</span>
                           </li>
                        </ul>
                     </div>
                  </div>
               </div>
            )}

            {/* 3. DEGREE */}
            {activeTab === 'degree' && (
               <div className="animate-fade-in">
                  <div className="flex items-center mb-8">
                     <div className="w-12 h-12 bg-help-red/10 rounded-full flex items-center justify-center text-help-red mr-4">
                        <GraduationCap className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.deg_title}</h3>
                        <p className="text-slate-500 text-sm">{t.deg_sub}</p>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8 mb-8">
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-help-red">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 text-help-red"/> {t.deg_acad}</h4>
                        <ul className="space-y-4 text-slate-600">
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-help-red mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.deg_item1}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-help-red mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.deg_item2}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-help-red mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.deg_item3}</span>
                           </li>
                        </ul>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-indigo-500">
                        <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center"><Globe className="w-5 h-5 mr-2 text-indigo-500"/> {t.deg_intl}</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                           <div className="p-3 bg-indigo-50 rounded-lg">
                              <span className="font-bold block text-indigo-900">A-Levels</span>
                              <span className="text-indigo-700">Min 2 Es</span>
                           </div>
                           <div className="p-3 bg-indigo-50 rounded-lg">
                              <span className="font-bold block text-indigo-900">STPM</span>
                              <span className="text-indigo-700">Min 2 Es (CGPA 2.0)</span>
                           </div>
                           <div className="p-3 bg-indigo-50 rounded-lg">
                              <span className="font-bold block text-indigo-900">UEC</span>
                              <span className="text-indigo-700">5Bs</span>
                           </div>
                           <div className="p-3 bg-indigo-50 rounded-lg">
                              <span className="font-bold block text-indigo-900">CPU / CIMP</span>
                              <span className="text-indigo-700">Avg 50% - 60%</span>
                           </div>
                        </div>
                     </div>
                  </div>

                  <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl">
                     <h4 className="font-bold text-amber-900 mb-3 flex items-center"><AlertCircle className="w-5 h-5 mr-2"/> {t.deg_special}</h4>
                     <div className="grid md:grid-cols-3 gap-6 text-sm">
                        <div>
                           <span className="font-bold text-slate-800 block">{t.deg_spec_psy}</span>
                           <p className="text-slate-600 mt-1">{t.deg_spec_psy_d}</p>
                        </div>
                        <div>
                           <span className="font-bold text-slate-800 block">{t.deg_spec_it}</span>
                           <p className="text-slate-600 mt-1">{t.deg_spec_it_d}</p>
                        </div>
                        <div>
                           <span className="font-bold text-slate-800 block">{t.deg_spec_acc}</span>
                           <p className="text-slate-600 mt-1">{t.deg_spec_acc_d}</p>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {/* 4. POSTGRADUATE */}
            {activeTab === 'postgrad' && (
               <div className="animate-fade-in">
                  <div className="flex items-center mb-8">
                     <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mr-4">
                        <BookOpen className="w-6 h-6"/>
                     </div>
                     <div>
                        <h3 className="text-2xl font-bold text-slate-900">{t.pg_title}</h3>
                        <p className="text-slate-500 text-sm">{t.pg_sub}</p>
                     </div>
                  </div>

                  <div className="space-y-8">
                     {/* Master */}
                     <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">{t.pg_mas}</h4>
                        <div className="grid md:grid-cols-2 gap-8">
                           <ul className="space-y-3 text-slate-600">
                              <li className="flex items-start">
                                 <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5"/>
                                 <span>{t.pg_mas_1}</span>
                              </li>
                              <li className="flex items-start">
                                 <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5"/>
                                 <span>{t.pg_mas_2}</span>
                              </li>
                           </ul>
                           <div className="bg-slate-50 p-4 rounded-xl border-l-4 border-purple-500">
                              <p className="font-bold text-slate-800 mb-1">{t.pg_apel}</p>
                              <p className="text-sm text-slate-600">
                                 {t.pg_apel_d}
                              </p>
                           </div>
                        </div>
                     </div>

                     {/* PhD */}
                     <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <h4 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">{t.pg_phd}</h4>
                        <ul className="space-y-3 text-slate-600">
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.pg_phd_1}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.pg_phd_2}</span>
                           </li>
                           <li className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5"/>
                              <span>{t.pg_phd_3}</span>
                           </li>
                        </ul>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* 3. English Requirements Section */}
      <div id="english-req" className="max-w-7xl mx-auto px-4 py-12">
         <div className="relative rounded-[2.5rem] p-8 md:p-16 overflow-hidden text-white group">
            {/* Image Background */}
            <div className="absolute inset-0">
               <img src="https://images.help-education.com/helppage/internal/students.jpeg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Students Talking"/>
               <div className="absolute inset-0 bg-slate-900/80 group-hover:bg-slate-900/70 transition-colors"></div>
            </div>
            
            <div className="relative z-10">
               <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                  <div>
                     <h2 className="text-3xl font-serif font-bold mb-4">{t.eng_title}</h2>
                     <p className="text-slate-300 max-w-xl">
                        {t.eng_desc}
                     </p>
                  </div>
                  <div className="mt-6 md:mt-0 flex gap-3">
                     <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 text-sm font-bold">IELTS</div>
                     <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 text-sm font-bold">TOEFL</div>
                     <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 text-sm font-bold">MUET</div>
                  </div>
               </div>

               <div className="grid md:grid-cols-3 gap-6">
                  {/* Card 1 */}
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors backdrop-blur-sm">
                     <h3 className="text-xl font-bold text-help-gold mb-2">{t.eng_found}</h3>
                     <div className="text-4xl font-black mb-1">5.0</div>
                     <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">IELTS Band</p>
                     <p className="text-sm text-slate-300 border-t border-white/10 pt-4" dangerouslySetInnerHTML={{ __html: t.eng_found_sub }} />
                  </div>

                  {/* Card 2 */}
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors transform md:-translate-y-4 shadow-xl border-t-4 border-t-help-red backdrop-blur-sm">
                     <h3 className="text-xl font-bold text-white mb-2">{t.eng_deg}</h3>
                     <div className="text-4xl font-black mb-1">5.5 - 6.0</div>
                     <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">IELTS Band</p>
                     <p className="text-sm text-slate-300 border-t border-white/10 pt-4" dangerouslySetInnerHTML={{ __html: t.eng_deg_sub }} />
                  </div>

                  {/* Card 3 */}
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors backdrop-blur-sm">
                     <h3 className="text-xl font-bold text-help-gold mb-2">{t.eng_pg}</h3>
                     <div className="text-4xl font-black mb-1">6.0</div>
                     <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">IELTS Band</p>
                     <p className="text-sm text-slate-300 border-t border-white/10 pt-4" dangerouslySetInnerHTML={{ __html: t.eng_pg_sub }} />
                  </div>
               </div>

               <div className="mt-10 bg-help-red/80 p-6 rounded-xl border border-help-red/30 flex items-start gap-4 backdrop-blur-md">
                  <Languages className="w-8 h-8 text-white flex-shrink-0"/>
                  <div>
                     <h4 className="font-bold text-lg mb-1 text-white">{t.eng_help_t}</h4>
                     <p className="text-slate-100 text-sm leading-relaxed">
                        {t.eng_help_d}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. FAQ & CTA */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
         <h2 className="text-3xl font-bold text-slate-900 mb-8">{t.cta_title}</h2>
         <p className="text-slate-600 mb-10 text-lg">
            {t.cta_desc}
         </p>
         <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
               onClick={() => navigate(['contact'])}
               className="bg-white border-2 border-slate-200 text-slate-900 px-10 py-4 rounded-full font-bold shadow-xl hover:bg-slate-50 transition-all"
            >
               {t.cta_btn1}
            </button>
            <button 
               onClick={() => navigate(['admissions', 'how-to-apply'])}
               className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-full font-bold hover:border-help-red hover:text-help-red transition-all"
            >
               {t.cta_btn2}
            </button>
         </div>
      </div>
    </div>
  );
};
