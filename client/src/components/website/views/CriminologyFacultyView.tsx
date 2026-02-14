
import React from 'react';
import { 
  Shield, 
  Lock, 
  Search, 
  FileText, 
  Scale, 
  ArrowRight, 
  CheckCircle, 
  Briefcase, 
  Globe, 
  Landmark, 
  Siren, 
  Fingerprint, 
  BookOpen 
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface CriminologyFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const CriminologyFacultyView: React.FC<CriminologyFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Institute of Crime and Criminology',
      title: '犯罪与犯罪学研究所',
      subtitle: <>破译犯罪迷局，捍卫商业正义。<br className="hidden md:block"/>不仅关注传统的街头犯罪，更聚焦于复杂的<span className="text-red-500 font-bold">经济与白领犯罪</span>。</>,
      btn_consult: '预约课程咨询',
      btn_explore: '探索硕士课程',
      intro_title: '当犯罪变得日益复杂，',
      intro_hl: '我们需要更智慧的应对方案',
      intro_p1: '精英大学犯罪与犯罪学研究所（Institute of Crime and Criminology, ICC）是本区域少有的专门从事犯罪学研究与教学的学术机构。',
      intro_p2: '与传统的社会学系不同，我们有着鲜明的<strong>实战导向</strong>。我们的核心使命是应对日益猖獗的“经济犯罪”与“网络犯罪”。随着全球金融体系的数字化，企业与政府急需懂得从管理、法律与心理学角度预防和侦查欺诈行为的专业人才。',
      feat_1_t: '独特的跨学科视角', feat_1_d: '融合犯罪学、心理学、法学与管理学，提供全方位的犯罪管理策略。',
      feat_2_t: '资深从业者授课', feat_2_d: '师资团队包括前高级警官、法务会计师及反洗钱合规专家。',
      why_title: '为什么攻读经济犯罪管理？',
      why_desc: '传统的犯罪正在减少，而涉及智力、数据与金融系统的“白领犯罪”却呈指数级增长。',
      card_1_t: '企业合规刚需', card_1_d: '随着《反洗钱法》(AMLA) 等法规的收紧，银行、保险及上市公司必须设立专门的合规部门，人才缺口巨大。',
      card_2_t: '网络欺诈激增', card_2_d: '从商业电邮诈骗 (BEC) 到加密货币骗局，传统的IT安全手段已不足够，需要懂得犯罪心理与调查技术的专家。',
      card_3_t: '高薪职业前景', card_3_d: '法务会计师 (Forensic Accountant) 与欺诈调查员是当前市场上薪资最高的细分职业之一。',
      career_title: '您的专业技能，将在这些领域大放异彩',
      jobs: [
        { label: '反欺诈调查员', sub: 'Fraud Investigator', icon: <Search/> },
        { label: '反洗钱合规官', sub: 'AML Compliance Officer', icon: <Shield/> },
        { label: '法务会计师', sub: 'Forensic Accountant', icon: <FileText/> },
        { label: '风险控制经理', sub: 'Risk Manager', icon: <Scale/> },
        { label: '企业安全总监', sub: 'Director of Security', icon: <Lock/> },
        { label: '执法机构官员', sub: 'Law Enforcement', icon: <Siren/> },
        { label: '网络安全分析师', sub: 'Cyber Analyst', icon: <Globe/> },
        { label: '犯罪学讲师', sub: 'Academician', icon: <BookOpen/> },
      ],
      cta_title: '准备好成为捍卫正义的专业人士了吗？',
      cta_desc: '加入精英大学犯罪与犯罪学研究所，掌握打击现代犯罪的核心技能。',
      cta_btn1: '立即申请',
      cta_btn2: '查看入学要求'
    },
    en: {
      badge: 'Institute of Crime and Criminology',
      title: 'Institute of Crime and Criminology',
      subtitle: <>Decoding the crime puzzle, defending business justice.<br className="hidden md:block"/>Focusing beyond street crime to complex <span className="text-red-500 font-bold">economic and white-collar crime</span>.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Masters',
      intro_title: 'As Crime Evolves,',
      intro_hl: 'We Need Smarter Solutions',
      intro_p1: 'The Institute of Crime and Criminology (ICC) at HELP University is one of the few academic institutions in the region dedicated to criminology research and teaching.',
      intro_p2: 'Unlike traditional sociology departments, we are distinctively <strong>practice-oriented</strong>. Our core mission is to combat rampant "Economic Crime" and "Cybercrime". As global finance digitizes, there is a dire need for professionals who can prevent and detect fraud from management, legal, and psychological perspectives.',
      feat_1_t: 'Interdisciplinary Approach', feat_1_d: 'Integrating Criminology, Psychology, Law, and Management for comprehensive crime management strategies.',
      feat_2_t: 'Industry Practitioners', feat_2_d: 'Faculty includes former senior police officers, forensic accountants, and AML compliance experts.',
      why_title: 'Why Study Economic Crime?',
      why_desc: 'Traditional crime is decreasing, while "white-collar crime" involving intellect, data, and financial systems is growing exponentially.',
      card_1_t: 'Compliance Demand', card_1_d: 'With tighter regulations like AMLA, banks, insurers, and PLCs must establish compliance departments, creating a huge talent gap.',
      card_2_t: 'Cyber Fraud Surge', card_2_d: 'From BEC scams to crypto fraud, traditional IT security is insufficient. Experts understanding criminal psychology and investigation are needed.',
      card_3_t: 'High Income Potential', card_3_d: 'Forensic Accountants and Fraud Investigators are among the highest-paid niche professions in the market.',
      career_title: 'Your Skills Will Shine In',
      jobs: [
        { label: 'Fraud Investigator', sub: 'Fraud Investigator', icon: <Search/> },
        { label: 'AML Compliance Officer', sub: 'AML Compliance Officer', icon: <Shield/> },
        { label: 'Forensic Accountant', sub: 'Forensic Accountant', icon: <FileText/> },
        { label: 'Risk Manager', sub: 'Risk Manager', icon: <Scale/> },
        { label: 'Director of Security', sub: 'Director of Security', icon: <Lock/> },
        { label: 'Law Enforcement', sub: 'Law Enforcement', icon: <Siren/> },
        { label: 'Cyber Analyst', sub: 'Cyber Analyst', icon: <Globe/> },
        { label: 'Criminology Lecturer', sub: 'Academician', icon: <BookOpen/> },
      ],
      cta_title: 'Ready to Defend Justice Professionally?',
      cta_desc: 'Join the Institute of Crime and Criminology and master the skills to combat modern crime.',
      cta_btn1: 'Apply Now',
      cta_btn2: 'Entry Requirements'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Serious & Investigative */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Ins_crime.webp" 
            alt="Justice and Law" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-blue-950/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-red-800/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-red-500/30">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-red-700 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-red-700 transition-all shadow-xl shadow-red-900/50 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-slate-800/50 backdrop-blur-md border border-slate-600 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-700 transition-all flex items-center justify-center"
            >
              {t.btn_explore}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Institute Overview */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
               <div className="relative">
                  <div className="absolute -inset-4 bg-slate-100 rounded-[2rem] transform -rotate-2"></div>
                  <div className="relative grid grid-cols-2 gap-4">
                     <img src="https://images.help-education.com/helppage/academy/crime_image1.avif" className="rounded-2xl shadow-lg transform translate-y-8" alt="Investigation 1"/>
                     <img src="https://images.help-education.com/helppage/academy/crime_image2.avif" className="rounded-2xl shadow-lg" alt="Investigation 2"/>
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                     <div className="flex items-center mb-2">
                        <Fingerprint className="w-8 h-8 text-red-500 mr-3"/>
                        <span className="font-bold text-lg">Focus Areas</span>
                     </div>
                     <p className="text-sm text-slate-400">Economic Crime, Fraud, AML, Cyber Security</p>
                  </div>
               </div>
            </div>

            <div className="order-1 lg:order-2">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                  {t.intro_title}<br/><span className="text-red-700">{t.intro_hl}</span>
               </h2>
               <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
                  <p>
                     {t.intro_p1}
                  </p>
                  <p dangerouslySetInnerHTML={{__html: t.intro_p2}}/>
               </div>
               
               <div className="space-y-4">
                  <div className="flex items-start">
                     <CheckCircle className="w-6 h-6 text-red-600 mr-3 mt-1 flex-shrink-0"/>
                     <div>
                        <h4 className="font-bold text-slate-900">{t.feat_1_t}</h4>
                        <p className="text-sm text-slate-500">{t.feat_1_d}</p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <CheckCircle className="w-6 h-6 text-red-600 mr-3 mt-1 flex-shrink-0"/>
                     <div>
                        <h4 className="font-bold text-slate-900">{t.feat_2_t}</h4>
                        <p className="text-sm text-slate-500">{t.feat_2_d}</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Why Study Economic Crime? */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/academy/crime_back.webp" className="w-full h-full object-cover" alt="Cyber Security"/>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-blue-900/80"></div>
         </div>
         <div className="max-w-7xl mx-auto px-4 text-center mb-16 relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{t.why_title}</h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-lg">
               {t.why_desc}
            </p>
         </div>

         <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 relative z-10">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-red-500 transition-all group">
               <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-red-900 transition-colors">
                  <Landmark className="w-7 h-7 text-slate-300 group-hover:text-red-400"/>
               </div>
               <h3 className="text-xl font-bold mb-4 text-white">{t.card_1_t}</h3>
               <p className="text-slate-300 text-sm leading-relaxed">
                  {t.card_1_d}
               </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-blue-500 transition-all group">
               <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-900 transition-colors">
                  <Lock className="w-7 h-7 text-slate-300 group-hover:text-blue-400"/>
               </div>
               <h3 className="text-xl font-bold mb-4 text-white">{t.card_2_t}</h3>
               <p className="text-slate-300 text-sm leading-relaxed">
                  {t.card_2_d}
               </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-emerald-500 transition-all group">
               <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                  <Briefcase className="w-7 h-7 text-slate-300 group-hover:text-emerald-400"/>
               </div>
               <h3 className="text-xl font-bold mb-4 text-white">{t.card_3_t}</h3>
               <p className="text-slate-300 text-sm leading-relaxed">
                  {t.card_3_d}
               </p>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="criminology"
        tabs={[
          { key: 'master', labelZh: '硕士学位 (Master)', labelEn: 'Master Degree' },
          { key: 'research', labelZh: '研究型学位 (Research)', labelEn: 'Research Degree' },
        ]}
        titleZh="旗舰课程"
        titleEn="Flagship Programmes"
        descZh="专为在职专业人士与渴望转型的毕业生设计。"
        descEn="Designed for working professionals and graduates seeking a career transition."
      />

      {/* 5. Career Pathways */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 py-20 text-white">
         <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-12 text-center">{t.career_title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {t.jobs.map((job, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-white/10 transition-colors group cursor-default">
                     <div className="mb-4 text-red-400 group-hover:scale-110 transition-transform">{React.cloneElement(job.icon as React.ReactElement<{className?: string}>, { className: 'w-8 h-8' })}</div>
                     <span className="font-bold text-base block">{job.label}</span>
                     <span className="text-xs text-slate-400 mt-1 block">{job.sub}</span>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
         <h2 className="text-3xl font-bold text-slate-900 mb-6">{t.cta_title}</h2>
         <p className="text-slate-500 mb-10 text-lg">
            {t.cta_desc}
         </p>
         <div className="flex justify-center gap-4">
            <button onClick={() => navigate(['contact'])} className="bg-red-700 text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-red-800 transition-all">
               {t.cta_btn1}
            </button>
            <button onClick={() => navigate(['admissions'])} className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-full font-bold hover:border-red-700 hover:text-red-700 transition-all">
               {t.cta_btn2}
            </button>
         </div>
      </div>
    </div>
  );
};
