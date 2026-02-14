
import React, { useState } from 'react';
import { 
  Globe, 
  Award, 
  Users, 
  Monitor, 
  ArrowRight, 
  Briefcase,
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface BusinessFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const BusinessFacultyView: React.FC<BusinessFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Faculty of Business, Economics and Accounting',
      title: '商业、经济与会计学院',
      subtitle: <>精英大学最大的核心学院，以严谨的学术标准、<br className="hidden md:block"/>前沿的商业洞察与卓越的毕业生就业率享誉业界。</>,
      btn_consult: '预约课程咨询',
      btn_explore: '探索专业课程',
      dean_title: '培养应对 VUCA 时代的',
      dean_hl: '未来商业领袖',
      dean_p1: '商业、经济与会计学院（FBEA）是精英大学历史最悠久、规模最大的学院。三十多年来，我们始终致力于提供高水准的商业教育。',
      dean_p2: '我们的课程设计不仅注重扎实的理论基础，更强调实践应用。通过将数据分析、数字化转型与商业伦理融入教学，我们确保毕业生在面对复杂多变的全球商业环境（VUCA）时，具备敏锐的洞察力与解决问题的能力。',
      stat_hist: '年办学历史',
      stat_ex: 'QS 亚洲交换生排名',
      stat_qs: 'QS 教学评级',
      dean_name: '伍子建 先生',
      dean_role: <>精英大学副校长<br/>商业、经济与会计学院院长</>,
      dean_quote: '"在工业 4.0 时代，商业教育必须超越传统的界限。我们引入彭博终端 (Bloomberg) 实训，加强数据分析能力培养，不仅是为了让学生找到工作，更是为了让他们具备重新定义工作的能力。"',
      dean_focus: '重点关注：数字化与商业分析',
      adv_badge: 'Our Strategic Advantages',
      adv_title: '学院核心优势',
      adv_1_t: '彭博终端实验室', adv_1_d: '全马少数拥有完整 Bloomberg Finance Lab 的私立大学。学生可实时访问全球金融数据，获得与华尔街同步的实战体验。',
      adv_2_t: '行业产教融合', adv_2_d: '拥有由行业高管组成的顾问委员会。通过 Co-op 实习项目，学生有机会进入四大会计师事务所、跨国银行及科技巨头实习。',
      adv_3_t: '顶级专业认证', adv_3_d: '会计课程获 ACCA (9门豁免), CPA Australia, ICAEW, CFA 等全球顶级机构认证。为您节省考证时间与成本。',
      adv_4_t: '全球名校跳板', adv_4_d: '提供 1+2, 2+1 等灵活的学分转移方案。可无缝衔接至澳洲昆士兰大学 (UQ)、英国利兹大学、英国卡夫大学等百强名校。',
      cta_title: '开启您的商业精英之路',
      cta_desc: '无论您的目标是成为注册会计师、金融分析师还是创业家，精英大学 FBEA 学院都将为您提供最坚实的起步平台。',
      cta_btn_apply: '立即申请',
      cta_btn_fees: '查看学费与奖学金',
    },
    en: {
      badge: 'Faculty of Business, Economics and Accounting',
      title: 'Faculty of Business, Economics & Accounting',
      subtitle: <>HELP's largest core faculty, renowned for rigorous academic standards, <br className="hidden md:block"/>cutting-edge business insights, and exceptional graduate employability.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      dean_title: 'Nurturing Future Business Leaders for the',
      dean_hl: 'VUCA Era',
      dean_p1: 'The Faculty of Business, Economics and Accounting (FBEA) is the oldest and largest faculty at HELP University. For over three decades, we have been committed to providing high-standard business education.',
      dean_p2: 'Our curriculum emphasizes both solid theoretical foundations and practical application. By integrating data analytics, digital transformation, and business ethics, we ensure graduates possess the insight and problem-solving skills needed for the complex global business environment.',
      stat_hist: 'Years of Excellence',
      stat_ex: 'No.1 Inbound Exchange',
      stat_qs: 'QS Teaching Rating',
      dean_name: 'Mr. Stephen Wu',
      dean_role: <>Vice-President of HELP University<br/>Dean, Faculty of Business, Economics & Accounting</>,
      dean_quote: '"In the Industry 4.0 era, business education must transcend traditional boundaries. We introduce Bloomberg Terminal training and data analytics not just to help students find jobs, but to equip them to redefine work."',
      dean_focus: 'Focus: Digitalization & Business Analytics',
      adv_badge: 'Our Strategic Advantages',
      adv_title: 'Faculty Core Strengths',
      adv_1_t: 'Bloomberg Finance Lab', adv_1_d: 'One of the few private universities with a full Bloomberg Finance Lab. Students access real-time global financial data, gaining Wall Street-level practical experience.',
      adv_2_t: 'Industry Integration', adv_2_d: 'Advisory board comprising industry executives. Through Co-op internships, students gain access to Big 4 accounting firms, multinational banks, and tech giants.',
      adv_3_t: 'Top Accreditations', adv_3_d: 'Accounting courses granted max exemptions by ACCA (9 papers), CPA Australia, ICAEW, CFA, etc. Saving you time and cost on professional qualifications.',
      adv_4_t: 'Global Transfer Pathway', adv_4_d: 'Flexible 1+2, 2+1 credit transfer options. Seamlessly transfer to Top 100 universities like UQ (Australia), Leeds (UK), and Cardiff (UK).',
      cta_title: 'Start Your Business Elite Journey',
      cta_desc: 'Whether you aim to be a CPA, Financial Analyst, or Entrepreneur, HELP FBEA provides the most solid launchpad.',
      cta_btn_apply: 'Apply Now',
      cta_btn_fees: 'Fees & Scholarships',
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20">
      {/* 1. Hero Section */}
      <div className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/HU-Fac-Business.webp" 
            alt="Business Faculty Building" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-4 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl shadow-help-red/30 flex items-center justify-center transform hover:-translate-y-1"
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

      {/* 2. Intro & Dean's Message */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark mb-6">
               {t.dean_title}<br/><span className="text-help-red">{t.dean_hl}</span>
             </h2>
             <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
               <p>
                 {t.dean_p1}
               </p>
               <p>
                 {t.dean_p2}
               </p>
             </div>
             
             {/* Key Stats */}
             <div className="grid grid-cols-3 gap-6 border-t border-slate-100 pt-8">
                <div>
                   <div className="text-3xl font-black text-help-dark mb-1">30+</div>
                   <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_hist}</div>
                </div>
                <div>
                   <div className="text-3xl font-black text-help-dark mb-1">Top 1</div>
                   <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_ex}</div>
                </div>
                <div>
                   <div className="text-3xl font-black text-help-dark mb-1">5-Star</div>
                   <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_qs}</div>
                </div>
             </div>
          </div>

          <div className="relative">
             <div className="absolute inset-0 bg-help-gold/10 rounded-3xl transform rotate-3"></div>
             <div className="relative bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
                <div className="flex items-start mb-6">
                   <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-slate-50 mr-6 flex-shrink-0">
                      <img src="https://images.help-education.com/helppage/head/head5.jpg" alt="Mr. Stephen Wu" className="w-full h-full object-cover object-top"/>
                   </div>
                   <div>
                      <h4 className="text-xl font-bold text-help-dark font-serif">{t.dean_name}</h4>
                      <p className="text-sm text-help-red font-bold uppercase tracking-wider mb-2">Mr. Stephen Wu</p>
                      <p className="text-xs text-slate-500">{t.dean_role}</p>
                   </div>
                </div>
                <blockquote className="text-slate-600 italic leading-relaxed mb-6">
                   {t.dean_quote}
                </blockquote>
                <div className="flex items-center text-sm font-bold text-help-dark">
                   <Monitor className="w-5 h-5 mr-2 text-help-gold"/> {t.dean_focus}
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 3. Why FBEA (Features) */}
      <div className="bg-slate-50 py-20 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">{t.adv_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark">{t.adv_title}</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                     <Monitor className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-help-dark mb-3">{t.adv_1_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_1_d}
                  </p>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                     <Briefcase className="w-6 h-6 text-amber-500 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-help-dark mb-3">{t.adv_2_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_2_d}
                  </p>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-help-red transition-colors">
                     <Award className="w-6 h-6 text-help-red group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-help-dark mb-3">{t.adv_3_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_3_d}
                  </p>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors">
                     <Globe className="w-6 h-6 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h3 className="font-bold text-lg text-help-dark mb-3">{t.adv_4_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.adv_4_d}
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="business"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Degree)', labelEn: 'Bachelor Degree' },
          { key: 'diploma', labelZh: '文凭课程 (Diploma)', labelEn: 'Diploma' },
        ]}
        titleZh="专业课程设置"
        titleEn="Programme Structure"
        descZh="涵盖商业全领域的多元化课程体系"
        descEn="A diversified curriculum covering the full spectrum of business."
      />

      {/* 5. Accreditations Banner */}
      <div className="bg-gradient-to-r from-slate-800 to-blue-900 py-16 text-white overflow-hidden relative">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
         <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <h3 className="text-2xl font-serif font-bold mb-8 text-help-gold">{language === 'zh' ? '权威认证与行业认可' : 'Professional Accreditations'}</h3>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 items-center opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
               <div className="text-2xl font-black tracking-tighter">ACCA</div>
               <div className="text-2xl font-black tracking-tighter">CPA <span className="text-sm font-normal">Australia</span></div>
               <div className="text-2xl font-black tracking-tighter">ICAEW</div>
               <div className="text-2xl font-black tracking-tighter">CFA Institute</div>
               <div className="text-2xl font-black tracking-tighter">MIA</div>
               <div className="text-2xl font-black tracking-tighter">AACSB <span className="text-xs font-normal align-top">Member</span></div>
            </div>
            <p className="mt-8 text-sm text-slate-400 max-w-2xl mx-auto">
               {language === 'zh' ? '* 具体豁免科目数量与认证状态视学生选修课程及毕业时的最新政策而定。' : '* Exemptions are subject to student module selection and policies upon graduation.'}
            </p>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
         <div className="bg-gradient-to-br from-help-red to-red-700 rounded-3xl p-10 md:p-16 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-help-gold/20 rounded-full blur-3xl -mr-20 -mb-20"></div>
            
            <div className="relative z-10">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{t.cta_title}</h2>
               <p className="text-lg text-red-100 mb-10 max-w-2xl mx-auto">
                  {t.cta_desc}
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                     onClick={() => navigate(['contact'])}
                     className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-all transform hover:scale-105"
                  >
                     {t.cta_btn_apply}
                  </button>
                  <button 
                     onClick={() => navigate(['admissions', 'fees-scholarships'])}
                     className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all"
                  >
                     {t.cta_btn_fees}
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
