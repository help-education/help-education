import React from 'react';
import { CheckCircle, Clock, FileText, ArrowRight, User, Globe, TrendingUp, Award, Calendar, DollarSign } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AccountingViewProps {
  onNavigate?: (path: string[]) => void;
}

export const AccountingView: React.FC<AccountingViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const t = {
    zh: {
      tag: '精英赋能 · 国际化会计人才贯通培养',
      title: '会计专升本硕项目',
      subtitle: <>2年本科 + 1年硕士 + ACCA 证书<br/><span className="text-base md:text-xl opacity-80 mt-2 block font-light">招生对象：2024-2026届大专毕业生</span></>,
      stat_cost: '英美澳费用',
      stat_cert: '拿证',
      stat_cert_sub: '最快可在硕士阶段拿ACCA证书',
      stat_auth: '学历认证',
      stat_job: '就业推荐',
      btn_assess: '立即预约评估',
      vp_title: '通往世界舞台的财会精英通行证',
      vp_desc: '不仅是留学，更是全面赋能。解决就业内卷与学历焦虑的最佳方案。',
      vp_1_t: '全球认可学历', vp_1_d: '获得海外硕士学位，回国可做中留服认证，考公考编无障碍。求职时在跨国企业中脱颖而出。',
      vp_2_t: '顶级职业证书', vp_2_d: '课程获得 ACCA/ISCA 双重认证。本科阶段即可获得 ACCA 9门最高免考、ISCA 5门最高免考，硕士阶段同步考取专业资格。',
      vp_3_t: '高薪就业起点', vp_3_d: '毕业即享就业推荐。起薪范围约 6,000 - 20,000 人民币/月，直通新加坡及东盟名企。',
      vp_4_t: '极高性价比', vp_4_d: '总学费仅约 23万人民币（3年），生活费低廉。以英美澳 1/3 的投入，获得同等质量的国际教育。',
      path_title: '专属升学路径与时间表',
      path_sub: '以 2026 届大专毕业生为例',
      timeline_1_d: '2026年 3月 - 5月 (中国)', timeline_1_t: '线上先修 (Pre-study)', timeline_1_c: '每周3小时线上 MUET 英文课程。获得有条件录取通知书，同步准备签证。',
      timeline_2_d: '2026年 6月 - 9月 (马来西亚)', timeline_2_t: '线下衔接 (Bridge Course)', timeline_2_c: '提前赴马，进行MPU科目衔接与强化英语课程。正式参加 MUET 考试。平稳过渡留学生活。',
      timeline_3_d: '2026年 10月 - 2028年 8月', timeline_3_t: '本科课程阶段', timeline_3_c: '修读精英大学本科学位。ACCA 可获得 9 门豁免。同步完成 ACCA 专业科目一门考试。',
      timeline_4_d: '2028年 9月 - 2029年 8月', timeline_4_t: '会计硕士 (MBA) + ACCA', timeline_4_c: '修读会计硕士课程。同步完成 ACCA 专业科目所有考试。毕业即获双重资格。',
      promo_title: '赢在起跑线 —— 专属助学计划',
      promo_desc: '2026年10月入学的首届学员，专享“3-9月 0学费培养计划”',
      promo_1_t: '3-5月 线上先修', promo_1_d: '教育部考试委员会官方支持，资深教师MUET免费线上授课。',
      promo_2_t: '6-9月 线下衔接', promo_2_d: '提前赴马，免费线下课程与备考。仅需承担食宿，学费全免。',
      promo_3_t: '研学营 Bonus', promo_3_d: '生活体验、国际交流、导师见面。现场报名有机会免费参与。',
      steps_title: '清晰入学八步走',
      step_1: '咨询报名', step_2: '获取预录取', step_3: '缴纳费用', step_4: '办理签证',
      step_5: '线上课程', step_6: '线下衔接', step_7: '参加 MUET', step_8: '开启本科',
      cta_title: '立即行动，一同走向世界财会舞台！',
      cta_desc: '名额有限，请尽早预约咨询。',
      cta_btn: '联系招生办'
    },
    en: {
      tag: 'Elite Empowerment · International Accounting Pathway',
      title: 'Diploma to Degree & Master Accounting Pathway',
      subtitle: <>2 Years Degree + 1 Year Master + ACCA Certification<br/><span className="text-base md:text-xl opacity-80 mt-2 block font-light">Target Audience: 2024-2026 Diploma Graduates</span></>,
      stat_cost: '1/3 Overseas Cost',
      stat_cert: 'Get Certified',
      stat_cert_sub: 'Earn ACCA during Master\'s',
      stat_auth: '100% Accredited',
      stat_job: 'Job Placement',
      btn_assess: 'Book Assessment',
      vp_title: 'Your Passport to the Global Accounting Stage',
      vp_desc: 'More than just a degree, it\'s total empowerment. The best solution to overcome career stagnation.',
      vp_1_t: 'Global Recognition', vp_1_d: 'Earn an internationally recognized Master’s degree. Fully accredited by MQA and Chinese Ministry of Education (CSCSE). Stand out in multinational corporations.',
      vp_2_t: 'Top Professional Certs', vp_2_d: 'Double accreditation from ACCA/ISCA. Get max 9-paper ACCA exemption during degree, and complete professional papers during Master’s.',
      vp_3_t: 'High-Income Career', vp_3_d: 'Job placement support upon graduation. Starting salary range approx. RMB 6,000 - 20,000/month. Access top firms in Singapore and ASEAN.',
      vp_4_t: 'Unbeatable Value', vp_4_d: 'Total tuition approx. RMB 230k (3 years). Low living costs. Obtain the same quality international education at 1/3 the cost of UK/AUS.',
      path_title: 'Your Elite Pathway Timeline',
      path_sub: 'Example for Class of 2026 Diploma Graduates',
      timeline_1_d: 'Mar - May 2026 (China)', timeline_1_t: 'Online Pre-study', timeline_1_c: '3 hours/week online MUET English classes. Receive Conditional Offer and prepare visa.',
      timeline_2_d: 'Jun - Sep 2026 (Malaysia)', timeline_2_t: 'Bridge Course (Offline)', timeline_2_c: 'Arrive early for MPU bridging and intensive English. Sit for official MUET exam. Smooth transition to campus life.',
      timeline_3_d: 'Oct 2026 - Aug 2028', timeline_3_t: 'Bachelor Degree Phase', timeline_3_c: 'Study HELP Bachelor of Business (Accounting). Get 9 ACCA exemptions. Complete 1 ACCA professional paper.',
      timeline_4_d: 'Sep 2028 - Aug 2029', timeline_4_t: 'Master of Accounting & Finance + ACCA', timeline_4_c: 'Study Master\'s degree while completing remaining ACCA papers. Graduate with dual qualifications.',
      promo_title: 'Win at the Starting Line - Exclusive Support',
      promo_desc: 'Inaugural intake (Oct 2026) enjoys "Mar-Sep Zero Tuition Plan"',
      promo_1_t: 'Mar-May Online', promo_1_d: 'Free online MUET classes taught by senior lecturers.',
      promo_2_t: 'Jun-Sep Offline', promo_2_d: 'Free bridging courses and exam prep in Malaysia. Only pay for accommodation & meals.',
      promo_3_t: 'Study Camp Bonus', promo_3_d: 'Cultural experience and networking. Chance to participate for free upon registration.',
      steps_title: '8 Steps to Admission',
      step_1: 'Consultation', step_2: 'Offer Letter', step_3: 'Payment', step_4: 'Visa Apply',
      step_5: 'Online Class', step_6: 'Bridging', step_7: 'Sit MUET', step_8: 'Start Degree',
      cta_title: 'Ready to Step onto the Global Stage?',
      cta_desc: 'Limited seats available. Book your consultation early.',
      cta_btn: 'Contact Admissions'
    }
  }[language];

  // 移动端兼容性背景样式
  const heroStyle = {
    backgroundImage: `linear-gradient(to right, rgba(139, 19, 24, 0.95), rgba(211, 32, 39, 0.8)), url('https://images.help-education.com/helppage/home/Subang_Campus.webp')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };

  return (
    <div className="animate-fade-in bg-white pb-20 font-sans">
      
      {/* 1. Hero Section */}
      <div 
        style={heroStyle}
        className="relative pt-24 pb-32 md:pb-40 overflow-hidden text-white"
      >
        <div className="relative max-w-7xl mx-auto px-4 z-10 flex flex-col items-center text-center">
          <span className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] md:text-xs font-black px-4 py-1.5 rounded-full mb-6 tracking-[0.2em] uppercase shadow-lg">
            {t.tag}
          </span>
          <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-xl">
            {t.title}
          </h1>
          <h2 className="text-xl md:text-3xl text-white/90 font-medium mb-8 max-w-3xl">
            {t.subtitle}
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-12 w-full max-w-4xl">
             <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-help-gold mb-1">1/3</div>
                <div className="text-xs opacity-80">{t.stat_cost}</div>
             </div>
             <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-help-gold mb-1">{t.stat_cert}</div>
                <div className="text-xs opacity-80">{t.stat_cert_sub}</div>
             </div>
             <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-help-gold mb-1">100%</div>
                <div className="text-xs opacity-80">{t.stat_auth}</div>
             </div>
             <div className="bg-white/10 backdrop-blur border border-white/20 p-4 rounded-xl">
                <div className="text-2xl font-bold text-help-gold mb-1">Top</div>
                <div className="text-xs opacity-80">{t.stat_job}</div>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <button onClick={() => onNavigate?.(['empower', 'apply'])} className="bg-help-gold text-red-900 px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-white transition-all transform hover:-translate-y-1">
                {t.btn_assess}
             </button>
          </div>
        </div>
      </div>

      {/* 2. Value Proposition (Why This Project) */}
      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
         <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-slate-100">
            <div className="text-center mb-12">
               <h3 className="text-2xl md:text-3xl font-serif font-bold text-help-dark mb-4">{t.vp_title}</h3>
               <p className="text-slate-500">{t.vp_desc}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
               <div className="flex gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center flex-shrink-0 text-help-red">
                     <Globe className="w-6 h-6"/>
                  </div>
                  <div>
                     <h4 className="font-bold text-lg text-slate-800 mb-2">{t.vp_1_t}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.vp_1_d}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center flex-shrink-0 text-help-gold">
                     <Award className="w-6 h-6"/>
                  </div>
                  <div>
                     <h4 className="font-bold text-lg text-slate-800 mb-2">{t.vp_2_t}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.vp_2_d}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 text-blue-600">
                     <TrendingUp className="w-6 h-6"/>
                  </div>
                  <div>
                     <h4 className="font-bold text-lg text-slate-800 mb-2">{t.vp_3_t}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.vp_3_d}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center flex-shrink-0 text-emerald-600">
                     <DollarSign className="w-6 h-6"/>
                  </div>
                  <div>
                     <h4 className="font-bold text-lg text-slate-800 mb-2">{t.vp_4_t}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.vp_4_d}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. The Path & Timeline */}
      <div className="py-24 bg-slate-50 mt-12 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">Your Elite Pathway</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark">{t.path_title}</h2>
               <p className="text-slate-500 mt-4">{t.path_sub}</p>
            </div>

            <div className="relative">
               {/* Desktop Line */}
               <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2"></div>

               {/* Timeline Item 1 */}
               <div className="relative flex flex-col lg:flex-row items-center mb-12">
                  <div className="lg:w-1/2 lg:pr-12 text-center lg:text-right mb-4 lg:mb-0">
                     <div className="inline-block bg-white border border-slate-200 px-4 py-1 rounded-full text-sm font-bold text-slate-500 mb-2">
                        {t.timeline_1_d}
                     </div>
                     <h4 className="text-xl font-bold text-help-dark">{t.timeline_1_t}</h4>
                     <p className="text-slate-600 text-sm mt-2">
                        {t.timeline_1_c}
                     </p>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-help-red rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
                  <div className="lg:w-1/2 lg:pl-12">
                     <div className="bg-red-50 text-help-red text-xs font-bold px-3 py-1 rounded w-fit mx-auto lg:mx-0">
                        {language === 'zh' ? '学费全免' : 'Zero Tuition'}
                     </div>
                  </div>
               </div>

               {/* Timeline Item 2 */}
               <div className="relative flex flex-col lg:flex-row items-center mb-12">
                  <div className="lg:w-1/2 lg:pr-12 text-center lg:text-right mb-4 lg:mb-0 lg:order-1 order-2">
                     <div className="bg-red-50 text-help-red text-xs font-bold px-3 py-1 rounded w-fit ml-auto mr-auto lg:mr-0">
                        {language === 'zh' ? '学费全免 (仅需食宿)' : 'Zero Tuition (Food & Stay Only)'}
                     </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-help-red rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
                  <div className="lg:w-1/2 lg:pl-12 lg:order-2 order-1 text-center lg:text-left">
                     <div className="inline-block bg-white border border-slate-200 px-4 py-1 rounded-full text-sm font-bold text-slate-500 mb-2">
                        {t.timeline_2_d}
                     </div>
                     <h4 className="text-xl font-bold text-help-dark">{t.timeline_2_t}</h4>
                     <p className="text-slate-600 text-sm mt-2">
                        {t.timeline_2_c}
                     </p>
                  </div>
               </div>

               {/* Timeline Item 3 */}
               <div className="relative flex flex-col lg:flex-row items-center mb-12">
                  <div className="lg:w-1/2 lg:pr-12 text-center lg:text-right mb-4 lg:mb-0">
                     <div className="inline-block bg-help-dark text-white px-4 py-1 rounded-full text-sm font-bold mb-2">
                        {t.timeline_3_d}
                     </div>
                     <h4 className="text-xl font-bold text-help-dark">{t.timeline_3_t}</h4>
                     <p className="text-slate-600 text-sm mt-2">
                        {t.timeline_3_c}
                     </p>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-slate-800 rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
                  <div className="lg:w-1/2 lg:pl-12"></div>
               </div>

               {/* Timeline Item 4 */}
               <div className="relative flex flex-col lg:flex-row items-center">
                  <div className="lg:w-1/2 lg:pr-12"></div>
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-help-gold rounded-full border-4 border-white shadow-lg hidden lg:block"></div>
                  <div className="lg:w-1/2 lg:pl-12 text-center lg:text-left">
                     <div className="inline-block bg-help-gold text-slate-900 px-4 py-1 rounded-full text-sm font-bold mb-2">
                        {t.timeline_4_d}
                     </div>
                     <h4 className="text-xl font-bold text-help-dark">{t.timeline_4_t}</h4>
                     <p className="text-slate-600 text-sm mt-2">
                        {t.timeline_4_c}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Special Promotion: "Win at the Starting Line" */}
      <div className="max-w-5xl mx-auto px-4 py-20">
         <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mt-10 -mr-10"></div>
            
            <div className="relative z-10 text-center mb-10">
               <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">{t.promo_title}</h2>
               <p className="text-white/80 text-lg">{t.promo_desc}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
               <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl text-center">
                  <div className="text-3xl mb-4">💻</div>
                  <h4 className="font-bold text-lg mb-2">{t.promo_1_t}</h4>
                  <span className="bg-white text-red-700 text-xs font-bold px-2 py-1 rounded mb-3 inline-block">Free</span>
                  <p className="text-sm text-white/90">{t.promo_1_d}</p>
               </div>
               <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl text-center transform scale-105 shadow-xl bg-white/20">
                  <div className="text-3xl mb-4">✈️</div>
                  <h4 className="font-bold text-lg mb-2">{t.promo_2_t}</h4>
                  <span className="bg-white text-red-700 text-xs font-bold px-2 py-1 rounded mb-3 inline-block">Free</span>
                  <p className="text-sm text-white/90">{t.promo_2_d}</p>
               </div>
               <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl text-center">
                  <div className="text-3xl mb-4">🌐</div>
                  <h4 className="font-bold text-lg mb-2">{t.promo_3_t}</h4>
                  <span className="bg-help-gold text-slate-900 text-xs font-bold px-2 py-1 rounded mb-3 inline-block">Bonus</span>
                  <p className="text-sm text-white/90">{t.promo_3_d}</p>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Admission Steps */}
      <div className="bg-white py-20">
         <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-help-dark mb-12 text-center">{t.steps_title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                  { step: 1, title: t.step_1 },
                  { step: 2, title: t.step_2 },
                  { step: 3, title: t.step_3 },
                  { step: 4, title: t.step_4 },
                  { step: 5, title: t.step_5 },
                  { step: 6, title: t.step_6 },
                  { step: 7, title: t.step_7 },
                  { step: 8, title: t.step_8 },
               ].map((s) => (
                  <div key={s.step} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center hover:border-help-red transition-colors group">
                     <div className="w-10 h-10 bg-white border-2 border-help-dark text-slate-900 rounded-full flex items-center justify-center font-bold mx-auto mb-4 group-hover:border-help-red transition-colors">
                        {s.step}
                     </div>
                     <h4 className="font-bold text-lg mb-2 text-slate-800">{s.title}</h4>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="text-center py-20 px-6">
         <h3 className="text-2xl md:text-4xl font-serif font-bold text-help-dark mb-6">{t.cta_title}</h3>
         <p className="text-slate-500 mb-10 text-lg">{t.cta_desc}</p>
         <button onClick={() => onNavigate?.(['empower', 'apply'])} className="bg-white border-2 border-slate-200 text-slate-900 font-bold px-12 py-5 rounded-full shadow-2xl hover:bg-slate-50 transition-all text-xl transform hover:scale-105">
            {t.cta_btn}
         </button>
      </div>

    </div>
  );
};