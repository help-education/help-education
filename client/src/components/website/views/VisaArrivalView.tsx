
import React, { useState } from 'react';
import { 
  Plane, 
  FileText, 
  CreditCard, 
  Calendar, 
  MapPin, 
  Stethoscope, 
  Stamp, 
  ArrowRight, 
  CheckCircle, 
  AlertTriangle,
  Download,
  ExternalLink,
  ShieldCheck,
  Clock,
  Briefcase,
  FileCheck
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface VisaArrivalViewProps {
  onNavigate?: (path: string[]) => void;
}

export const VisaArrivalView: React.FC<VisaArrivalViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'application' | 'arrival'>('application');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Visa & Immigration Guide',
      title: '签证与入境指南',
      subtitle: <>马来西亚留学签证全流程解析。从申请 <span className="font-bold text-white">VAL (反签信)</span> 到获得 <span className="font-bold text-white">Student Pass (学生准证)</span>，我们全程协助。</>,
      btn_emgs: 'EMGS 进度查询',
      btn_contact: '联系签证部门',
      tab_app: '第一阶段：签证申请',
      tab_app_sub: '出发前 2-3 个月 | 申请 VAL & SEV',
      tab_arr: '第二阶段：入境与贴签',
      tab_arr_sub: '抵达后 1-2 周 | 体检 & 换取长期签',
      
      // Application Tab
      app_step1_t: '申请反签信 (VAL)',
      app_1_t: '准备申请材料',
      app_1_d: ['精英大学录取通知书 (Offer Letter)', '护照全本扫描件 (PDF, 含封面白页, 有效期>18个月)', '白底护照尺寸照片 (35mm x 45mm)', '学术成绩单与毕业证公证件', '健康声明表 (Health Declaration Form)'],
      app_2_t: '缴纳费用与提交',
      app_2_d: '支付 EMGS 签证处理费及首笔注册费。学校国际办 (ISO) 确认款项后，将正式向 EMGS 系统提交您的申请。',
      app_2_note: '处理周期：约 4-6 周',
      app_3_t: '获得 eVAL (电子反签信)',
      app_3_d: '当 EMGS 进度达到 70-80% 且移民局批准后，您将获得电子版的 Visa Approval Letter (eVAL)。请下载并打印出来。',
      app_4_t: '办理单次入境签 (SEV)',
      app_4_d: '中国学生需凭 eVAL 办理单次入境签证 (Single Entry Visa)。',
      app_4_opt1: '方式一：电子签 (eVISA) - 推荐',
      app_4_opt2: '方式二：贴纸签 - 领事馆办理',
      
      tip_title: '重要提示',
      tip_1: '护照有效期：必须保持在 18 个月以上，否则移民局可能只会批出较短时间的签证。',
      tip_2: '更名检查：若曾改名，必须提供经公证的更名证明。',
      tip_3: '照片规格：务必严格遵守 EMGS 的白底照片规格（露耳、露眉、不戴眼镜），否则会被退回重交，严重拖延进度。',

      // Arrival Tab
      arr_step_t: '入境与后续手续',
      arr_1_t: '出发前准备 (Pre-Departure)',
      arr_1_box1: '1. 填写接机申请表', arr_1_box1_d: '必须至少提前 7 个工作日通知学校，否则无法协助通关。',
      arr_1_box2: '2. 填写入境卡 (MDAC)', arr_1_box2_d: '抵达前3天内在线填写 Malaysia Digital Arrival Card。',
      arr_2_t: '抵达机场 (KLIA 1/2)',
      arr_2_alert: '严禁独自通关！',
      arr_2_d: '抵达后，请前往移民局柜台前的 "International Student Waiting Area"。您必须等待精英大学的接机代表 (University Representative) 到达，由代表陪同您在专门柜台办理入境手续。',
      arr_3_t: '换取长期签证 (Post-Arrival)',
      arr_3_list: [
        '报到注册：抵达后 48 小时内前往学校国际办 (ISO) 报到。',
        '入境体检：抵达后 7 天内，前往 EMGS 指定诊所进行体检。',
        '护照提交：体检通过后，将护照原件提交给 ISO。ISO 将代为送往移民局进行贴签 (Endorsement)。',
        '领取护照与 i-Kad：约 2-4 周后取回贴有长期学生签的护照及学生身份证 (i-Kad)。'
      ],
      
      checklist_title: '随身文件清单',
      checklist: ['护照原件', 'eVAL 打印件 (2份)', '录取通知书 (Offer Letter)', 'eVISA / SEV 打印件', 'MDAC 确认信打印件', '之前的学历证书公证件', '住宿确认单 (如有)'],
      checklist_note: '* 建议准备一套复印件备用。请勿将这些文件放入托运行李中。',

      // FAQ
      faq_title: '常见签证问题',
      faq_1_q: '签证有效期是多久？', faq_1_a: '学生签通常为 1 年一签。您需要在到期前至少 3 个月向学校申请续签。续签需要满足出勤率 (>80%) 和学术成绩 (CGPA > 2.0) 的要求。',
      faq_2_q: '家属可以陪读吗？', faq_2_a: '硕士及博士研究生的家属（配偶、子女、父母）可以申请家属准证 (Dependent Pass)。本科生家属通常只能申请旅游签或通过第二家园计划居留。',
      faq_3_q: '我可以打工吗？', faq_3_a: '国际学生在学期长假期间可以兼职（每周不超过20小时），但需向学校申请并获得移民局批准。严禁从事收银员、歌手、按摩师等特定职业。',
      faq_4_q: '如果体检不合格怎么办？', faq_4_a: '如果抵达后的体检不合格（如发现传染性疾病或毒品痕迹），根据马来西亚法律，移民局将取消您的签证并要求您离境。请务必在出发前在国内进行预检。'
    },
    en: {
      badge: 'Visa & Immigration Guide',
      title: 'Visa & Immigration',
      subtitle: <>Comprehensive guide to Malaysian student visa. From <span className="font-bold text-white">VAL (Approval Letter)</span> to <span className="font-bold text-white">Student Pass</span>, we assist you all the way.</>,
      btn_emgs: 'Track EMGS Status',
      btn_contact: 'Contact Visa Office',
      tab_app: 'Stage 1: Application',
      tab_app_sub: '2-3 Months Before | VAL & SEV',
      tab_arr: 'Stage 2: Arrival & Endorsement',
      tab_arr_sub: '1-2 Weeks After | Medical & Sticker',

      // Application Tab
      app_step1_t: 'Apply for VAL',
      app_1_t: 'Prepare Documents',
      app_1_d: ['HELP Offer Letter', 'Full Passport Scan (PDF, incl. cover/blank pages, >18 mths validity)', 'White Background Photo (35mm x 45mm)', 'Certified Academic Transcripts/Certs', 'Health Declaration Form'],
      app_2_t: 'Payment & Submission',
      app_2_d: 'Pay EMGS processing fee & initial registration fee. ISO will submit your application to EMGS upon payment confirmation.',
      app_2_note: 'Processing Time: Approx. 4-6 Weeks',
      app_3_t: 'Receive eVAL',
      app_3_d: 'Once EMGS progress reaches 70-80% and Immigration approves, you will receive the electronic Visa Approval Letter (eVAL). Download and print it.',
      app_4_t: 'Apply for SEV',
      app_4_d: 'Apply for a Single Entry Visa (SEV) using your eVAL.',
      app_4_opt1: 'Option 1: e-Visa (Recommended)',
      app_4_opt2: 'Option 2: Sticker Visa (Embassy)',

      tip_title: 'Important Tips',
      tip_1: 'Passport Validity: Must be >18 months, otherwise Immigration may issue a shorter pass.',
      tip_2: 'Name Check: If you have changed your name, provide certified proof.',
      tip_3: 'Photo Specs: Strictly follow EMGS white background specs (ears visible, no glasses). Rejection causes delays.',

      // Arrival Tab
      arr_step_t: 'Entry & Post-Arrival',
      arr_1_t: 'Pre-Departure',
      arr_1_box1: '1. Airport Pickup Request', arr_1_box1_d: 'Must notify university at least 7 working days prior, or we cannot assist clearance.',
      arr_1_box2: '2. Fill MDAC', arr_1_box2_d: 'Fill Malaysia Digital Arrival Card within 3 days before arrival.',
      arr_2_t: 'Arrival at KLIA 1/2',
      arr_2_alert: 'Do NOT clear immigration alone!',
      arr_2_d: 'Upon arrival, go to "International Student Waiting Area". Wait for the HELP University Representative to assist you at the immigration counter.',
      arr_3_t: 'Post-Arrival Endorsement',
      arr_3_list: [
        'Report to ISO: Within 48 hours of arrival.',
        'Medical Checkup: Within 7 days at EMGS panel clinic.',
        'Submit Passport: After passing medical, submit passport to ISO for Immigration endorsement.',
        'Collect Passport & i-Kad: Retrieve passport with Student Sticker and i-Kad after 2-4 weeks.'
      ],

      checklist_title: 'Document Checklist',
      checklist: ['Original Passport', 'eVAL (2 copies)', 'Offer Letter', 'eVISA / SEV', 'MDAC Confirmation', 'Certified Academic Certs', 'Accommodation Confirmation'],
      checklist_note: '* Prepare copies. Do not pack these in check-in luggage.',

      // FAQ
      faq_title: 'Visa FAQs',
      faq_1_q: 'How long is the visa valid?', faq_1_a: 'Student pass is usually for 1 year. You must renew 3 months before expiry. Renewal requires >80% attendance and CGPA > 2.0.',
      faq_2_q: 'Can I bring dependents?', faq_2_a: 'Masters and PhD students can apply for Dependent Pass (Spouse/Children/Parents). Undergraduate families usually use Tourist Visa or MM2H.',
      faq_3_q: 'Can I work?', faq_3_a: 'International students can work part-time during semester breaks (max 20 hours/week) with permission. Certain jobs (cashier, singer, masseur) are prohibited.',
      faq_4_q: 'What if I fail medical?', faq_4_a: 'If post-arrival medical fails (e.g., contagious disease/drugs), Immigration will cancel your visa and deport you. Please do a pre-check in your home country.'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/internal/visa_banner.jpeg" 
            alt="Visa and Travel" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-blue-900/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-blue-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              Visa & Immigration Guide
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed font-light drop-shadow-md mb-10">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.open('https://visa.educationmalaysia.gov.my/emgs/application/searchForm/', '_blank')}
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_emgs} <ExternalLink className="ml-2 w-4 h-4"/>
              </button>
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_contact}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Process Tabs */}
      <div className="max-w-7xl mx-auto px-4 py-16">
         <div className="flex flex-col md:flex-row justify-center mb-16 gap-6">
            <button
               onClick={() => setActiveTab('application')}
               className={`relative p-6 md:p-8 rounded-2xl border-2 transition-all w-full md:w-1/3 text-left group ${
                  activeTab === 'application' 
                  ? 'border-blue-600 bg-blue-50 shadow-xl scale-105 z-10' 
                  : 'border-slate-100 bg-white hover:border-blue-200'
               }`}
            >
               <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${activeTab === 'application' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  <FileText className="w-6 h-6"/>
               </div>
               <h3 className={`text-xl font-bold mb-2 ${activeTab === 'application' ? 'text-blue-900' : 'text-slate-600'}`}>{t.tab_app}</h3>
               <p className="text-xs text-slate-500">{t.tab_app_sub}</p>
               {activeTab === 'application' && <div className="absolute top-1/2 -right-3 w-6 h-6 bg-blue-50 border-t-2 border-r-2 border-blue-600 transform rotate-45 hidden md:block"></div>}
            </button>

            <button
               onClick={() => setActiveTab('arrival')}
               className={`relative p-6 md:p-8 rounded-2xl border-2 transition-all w-full md:w-1/3 text-left group ${
                  activeTab === 'arrival' 
                  ? 'border-emerald-600 bg-emerald-50 shadow-xl scale-105 z-10' 
                  : 'border-slate-100 bg-white hover:border-emerald-200'
               }`}
            >
               <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${activeTab === 'arrival' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
                  <Plane className="w-6 h-6"/>
               </div>
               <h3 className={`text-xl font-bold mb-2 ${activeTab === 'arrival' ? 'text-emerald-900' : 'text-slate-600'}`}>{t.tab_arr}</h3>
               <p className="text-xs text-slate-500">{t.tab_arr_sub}</p>
            </button>
         </div>

         {/* TAB CONTENT */}
         <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
            
            {/* --- TAB 1: APPLICATION --- */}
            {activeTab === 'application' && (
               <div className="p-8 md:p-16 animate-fade-in">
                  <div className="flex flex-col md:flex-row gap-12">
                     <div className="md:w-2/3">
                        <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center">
                           <span className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">1</span>
                           {t.app_step1_t}
                        </h2>
                        
                        <div className="space-y-10 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                           
                           {/* Step 1 */}
                           <div className="relative flex items-start group"> 
                              <div className="absolute left-0 ml-5 -translate-x-1/2 w-4 h-4 bg-white border-4 border-blue-500 rounded-full mt-1.5 z-10"></div>
                              <div className="ml-12 w-full">
                                 <h4 className="font-bold text-lg text-slate-800 mb-2">{t.app_1_t}</h4>
                                 <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-sm text-slate-600 grid gap-2">
                                    {t.app_1_d.map((item, i) => (
                                       <div key={i} className="flex items-center"><CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> {item}</div>
                                    ))}
                                 </div>
                              </div>
                           </div>

                           {/* Step 2 */}
                           <div className="relative flex items-start group"> 
                              <div className="absolute left-0 ml-5 -translate-x-1/2 w-4 h-4 bg-white border-4 border-slate-300 rounded-full mt-1.5 z-10"></div>
                              <div className="ml-12 w-full">
                                 <h4 className="font-bold text-lg text-slate-800 mb-2">{t.app_2_t}</h4>
                                 <p className="text-slate-600 text-sm mb-3">
                                    {t.app_2_d}
                                 </p>
                                 <div className="inline-block bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded border border-blue-100">
                                    {t.app_2_note}
                                 </div>
                              </div>
                           </div>

                           {/* Step 3 */}
                           <div className="relative flex items-start group"> 
                              <div className="absolute left-0 ml-5 -translate-x-1/2 w-4 h-4 bg-white border-4 border-slate-300 rounded-full mt-1.5 z-10"></div>
                              <div className="ml-12 w-full">
                                 <h4 className="font-bold text-lg text-slate-800 mb-2">{t.app_3_t}</h4>
                                 <p className="text-slate-600 text-sm mb-3">
                                    {t.app_3_d}
                                 </p>
                              </div>
                           </div>

                           {/* Step 4 */}
                           <div className="relative flex items-start group"> 
                              <div className="absolute left-0 ml-5 -translate-x-1/2 w-4 h-4 bg-white border-4 border-slate-300 rounded-full mt-1.5 z-10"></div>
                              <div className="ml-12 w-full">
                                 <h4 className="font-bold text-lg text-slate-800 mb-2">{t.app_4_t}</h4>
                                 <p className="text-slate-600 text-sm mb-3">
                                    {t.app_4_d}
                                 </p>
                                 <div className="flex gap-4">
                                    <div className="bg-white border border-slate-200 p-3 rounded-lg text-center flex-1">
                                       <span className="block font-bold text-slate-800 text-sm">{t.app_4_opt1}</span>
                                    </div>
                                    <div className="bg-white border border-slate-200 p-3 rounded-lg text-center flex-1">
                                       <span className="block font-bold text-slate-800 text-sm">{t.app_4_opt2}</span>
                                    </div>
                                 </div>
                              </div>
                           </div>

                        </div>
                     </div>

                     <div className="md:w-1/3">
                        <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 sticky top-24">
                           <h4 className="font-bold text-amber-800 flex items-center mb-4">
                              <AlertTriangle className="w-5 h-5 mr-2"/> {t.tip_title}
                           </h4>
                           <ul className="space-y-4 text-sm text-amber-900/80">
                              <li>{t.tip_1}</li>
                              <li>{t.tip_2}</li>
                              <li>{t.tip_3}</li>
                           </ul>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {/* --- TAB 2: ARRIVAL --- */}
            {activeTab === 'arrival' && (
               <div className="p-8 md:p-16 animate-fade-in">
                  <div className="flex flex-col md:flex-row gap-12">
                     <div className="md:w-2/3">
                        <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8 flex items-center">
                           <span className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center text-lg font-bold mr-4">2</span>
                           {t.arr_step_t}
                        </h2>
                        
                        <div className="space-y-12">
                           {/* Step 1: Pre-Departure */}
                           <div>
                              <h3 className="text-lg font-bold text-emerald-800 mb-4 flex items-center bg-emerald-50 w-fit px-4 py-2 rounded-lg">
                                 <Plane className="w-5 h-5 mr-2"/> {t.arr_1_t}
                              </h3>
                              <div className="grid sm:grid-cols-2 gap-4">
                                 <div className="border border-slate-200 p-4 rounded-xl hover:border-emerald-400 transition-colors">
                                    <span className="block font-bold text-slate-700 text-sm mb-1">{t.arr_1_box1}</span>
                                    <span className="text-xs text-slate-500">{t.arr_1_box1_d}</span>
                                 </div>
                                 <div className="border border-slate-200 p-4 rounded-xl hover:border-emerald-400 transition-colors">
                                    <span className="block font-bold text-slate-700 text-sm mb-1">{t.arr_1_box2}</span>
                                    <span className="text-xs text-slate-500">{t.arr_1_box2_d}</span>
                                 </div>
                              </div>
                           </div>

                           {/* Step 2: At Airport */}
                           <div>
                              <h3 className="text-lg font-bold text-emerald-800 mb-4 flex items-center bg-emerald-50 w-fit px-4 py-2 rounded-lg">
                                 <MapPin className="w-5 h-5 mr-2"/> {t.arr_2_t}
                              </h3>
                              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                 <p className="text-slate-700 text-sm font-bold mb-2 text-red-600 flex items-center">
                                    <AlertTriangle className="w-4 h-4 mr-2"/> {t.arr_2_alert}
                                 </p>
                                 <p className="text-slate-600 text-sm leading-relaxed">
                                    {t.arr_2_d}
                                 </p>
                              </div>
                           </div>

                           {/* Step 3: Post Arrival */}
                           <div>
                              <h3 className="text-lg font-bold text-emerald-800 mb-4 flex items-center bg-emerald-50 w-fit px-4 py-2 rounded-lg">
                                 <Stamp className="w-5 h-5 mr-2"/> {t.arr_3_t}
                              </h3>
                              <ul className="space-y-4 text-sm text-slate-600">
                                 {t.arr_3_list.map((item, i) => (
                                    <li key={i} className="flex items-start">
                                       <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">{i+1}</div>
                                       <div>{item}</div>
                                    </li>
                                 ))}
                              </ul>
                           </div>
                        </div>
                     </div>

                     <div className="md:w-1/3">
                        <div className="bg-gradient-to-b from-emerald-600 to-teal-700 text-white p-6 rounded-2xl sticky top-24 shadow-xl">
                           <h4 className="font-bold text-lg mb-6 flex items-center border-b border-emerald-500 pb-4">
                              <Briefcase className="w-5 h-5 mr-2"/> {t.checklist_title}
                           </h4>
                           <ul className="space-y-3 text-sm text-emerald-50">
                              {t.checklist.map((item, i) => (
                                 <li key={i} className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-300 mr-2"/> {item}</li>
                              ))}
                           </ul>
                           <div className="mt-6 pt-4 border-t border-emerald-500 text-xs text-emerald-200">
                              {t.checklist_note}
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>

      {/* 3. Help & FAQ */}
      <div className="max-w-4xl mx-auto px-4 py-20">
         <h2 className="text-2xl font-bold text-center mb-10 text-slate-900">{t.faq_title}</h2>
         <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl hover:bg-blue-50 transition-colors">
               <h4 className="font-bold text-slate-800 mb-2 text-sm">{t.faq_1_q}</h4>
               <p className="text-xs text-slate-600 leading-relaxed">{t.faq_1_a}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl hover:bg-blue-50 transition-colors">
               <h4 className="font-bold text-slate-800 mb-2 text-sm">{t.faq_2_q}</h4>
               <p className="text-xs text-slate-600 leading-relaxed">{t.faq_2_a}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl hover:bg-blue-50 transition-colors">
               <h4 className="font-bold text-slate-800 mb-2 text-sm">{t.faq_3_q}</h4>
               <p className="text-xs text-slate-600 leading-relaxed">{t.faq_3_a}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl hover:bg-blue-50 transition-colors">
               <h4 className="font-bold text-slate-800 mb-2 text-sm">{t.faq_4_q}</h4>
               <p className="text-xs text-slate-600 leading-relaxed">{t.faq_4_a}</p>
            </div>
         </div>
      </div>
    </div>
  );
};
