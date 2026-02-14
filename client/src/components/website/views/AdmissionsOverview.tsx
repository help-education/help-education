import React, { useState } from 'react';
import { 
  Compass, 
  CheckCircle, 
  FileText, 
  CreditCard, 
  Plane, 
  HelpCircle, 
  Download, 
  ArrowRight,
  GraduationCap,
  Globe,
  Clock,
  Calendar,
  Mail,
  Phone
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AdmissionsOverviewProps {
  onNavigate?: (path: string[]) => void;
}

export const AdmissionsOverview: React.FC<AdmissionsOverviewProps> = ({ onNavigate }) => {
  // 更新为最新的 Banner 图片链接
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/home/Subang_Campus.webp');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Admissions Centre',
      title: '招生与申请概览',
      subtitle: <>开启您的精英之旅。<br/>从<span className="text-white font-bold">递交申请</span>到<span className="text-white font-bold">顺利入学</span>，我们全程相伴。</>,
      btn_start: '开始申请流程',
      btn_consult: '联系招生顾问',
      roadmap_title: '您的入学路线图',
      roadmap_sub: '简单 5 步，清晰规划您的留学申请之路。',
      step_1: '选择课程',
      step_2: '查阅要求',
      step_3: '提交申请',
      step_4: '签证办理',
      step_5: '报到入学',
      card_req_title: '入学资格要求',
      card_req_desc: '无论您是高中毕业生、大专生还是寻求深造的职场人士，了解不同学历背景的入学门槛。',
      card_req_list: ['本科：高中平均分 70%+', '硕士：本科 CGPA 2.50+', '语言：雅思 5.0 - 6.0'],
      card_req_link: '查看详细标准',
      card_visa_title: '签证与入境',
      card_visa_desc: '全流程签证解析。从申请 EMGS 反签信 (VAL) 到抵达马来西亚后的贴签手续，我们全程协助。',
      card_visa_list: ['EMGS 进度追踪指南', '单次入境签 (SEV) 办理', '机场接机与体检流程'],
      card_visa_link: '阅读签证指南',
      faq_title: '常见问题 (FAQ)',
      faq_desc: '对申请截止日期、语言班、住宿或打工政策有疑问？这里汇集了大家最关心的问题解答。',
      faq_btn: '查看所有 FAQ',
      contact_title: '联系我们',
      contact_desc: '如需下载学院手册或申请表，或有任何其他疑问，欢迎联系我们的招生团队。',
      contact_btn: '前往咨询',
      help_title: '需要个性化协助？',
      help_desc: '我们的国际招生团队提供中文咨询服务，协助您处理从选课到签证申请的每一个环节。',
      help_hotline: '招生热线',
      help_email: '电子邮件',
      help_btn: '在线留言咨询'
    },
    en: {
      badge: 'Admissions Centre',
      title: 'Admissions Overview',
      subtitle: <>Start your journey of excellence.<br/>From <span className="text-white font-bold">Application</span> to <span className="text-white font-bold">Enrollment</span>, we are with you every step.</>,
      btn_start: 'Start Application',
      btn_consult: 'Contact Advisor',
      roadmap_title: 'Your Admission Roadmap',
      roadmap_sub: '5 simple steps to plan your study abroad journey.',
      step_1: 'Choose Course',
      step_2: 'Check Reqs',
      step_3: 'Apply Now',
      step_4: 'Visa Process',
      step_5: 'Enrollment',
      card_req_title: 'Entry Requirements',
      card_req_desc: 'Whether you are a high school graduate, diploma holder, or working professional, find the entry threshold for your background.',
      card_req_list: ['Degree: High School Avg 70%+', 'Master: Bachelor CGPA 2.50+', 'English: IELTS 5.0 - 6.0'],
      card_req_link: 'View Standards',
      card_visa_title: 'Visa & Arrival',
      card_visa_desc: 'Complete visa guide. From applying for EMGS Approval Letter (VAL) to post-arrival endorsement.',
      card_visa_list: ['EMGS Tracking Guide', 'Single Entry Visa (SEV)', 'Airport Pickup & Medical'],
      card_visa_link: 'Read Visa Guide',
      faq_title: 'Frequently Asked Questions',
      faq_desc: 'Questions about deadlines, language classes, accommodation, or work rights? Find answers here.',
      faq_btn: 'View All FAQs',
      contact_title: 'Contact Us',
      contact_desc: 'Need to download brochures or forms, or have other questions? Contact our admissions team.',
      contact_btn: 'Get in Touch',
      help_title: 'Need Personalized Help?',
      help_desc: 'Our international admissions team provides bilingual support to assist you with every aspect of your application.',
      help_hotline: 'Hotline',
      help_email: 'Email',
      help_btn: 'Enquire Online'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 z-0">
           <img 
              src={bgImage} 
              alt="Admissions Center" 
              className="w-full h-full object-cover transition-opacity duration-1000 opacity-60"
              onError={() => setBgImage('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1920')} // Unsplash fallback (Students)
           />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-2xl text-slate-200 leading-relaxed font-light drop-shadow-md mb-10 border-l-4 border-help-red pl-6">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => navigate(['admissions', 'how-to-apply'])}
                className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl flex items-center justify-center transform hover:-translate-y-1"
              >
                {t.btn_start} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                onClick={() => navigate(['contact'])}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                {t.btn_consult}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Application Roadmap (Step-by-Step) */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.roadmap_title}</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
               {t.roadmap_sub}
            </p>
         </div>

         <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            <div className="grid md:grid-cols-5 gap-6 relative z-10">
               {[
                  { step: '01', title: t.step_1, icon: <Compass/>, link: ['academics', 'overview'] },
                  { step: '02', title: t.step_2, icon: <CheckCircle/>, link: ['admissions', 'requirements'] },
                  { step: '03', title: t.step_3, icon: <FileText/>, link: ['admissions', 'how-to-apply'] },
                  { step: '04', title: t.step_4, icon: <Plane/>, link: ['admissions', 'visa'] },
                  { step: '05', title: t.step_5, icon: <GraduationCap/>, link: ['campus', 'life'] },
               ].map((item, i) => (
                  <div 
                     key={i} 
                     onClick={() => navigate(item.link as string[])}
                     className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 text-center group hover:-translate-y-2 transition-all cursor-pointer"
                  >
                     <div className="w-14 h-14 bg-slate-50 text-slate-600 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold shadow-sm group-hover:bg-help-red group-hover:text-white transition-colors">
                        {item.icon}
                     </div>
                     <span className="text-xs font-bold text-help-red uppercase tracking-wider block mb-2">{item.step}</span>
                     <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 3. Key Information Hub (Cards) */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-5xl mx-auto px-4">
            <div className="grid grid-cols-2 gap-8">
               
               {/* Requirements Card */}
               <div onClick={() => navigate(['admissions', 'requirements'])} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-teal-500">
                  <div className="flex items-center mb-6">
                     <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600 mr-4 group-hover:scale-110 transition-transform">
                        <CheckCircle className="w-6 h-6"/>
                     </div>
                     <h3 className="text-xl font-bold text-slate-900">{t.card_req_title}</h3>
                  </div>
                  <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                     {t.card_req_desc}
                  </p>
                  <ul className="space-y-3 mb-6">
                     {t.card_req_list.map((item, i) => (
                        <li key={i} className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-teal-500 rounded-full mr-2"></div> {item}</li>
                     ))}
                  </ul>
                  <span className="text-teal-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_req_link} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>

               {/* Visa Card */}
               <div onClick={() => navigate(['admissions', 'visa'])} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-pointer group border-t-4 border-t-blue-500">
                  <div className="flex items-center mb-6">
                     <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mr-4 group-hover:scale-110 transition-transform">
                        <Plane className="w-6 h-6"/>
                     </div>
                     <h3 className="text-xl font-bold text-slate-900">{t.card_visa_title}</h3>
                  </div>
                  <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                     {t.card_visa_desc}
                  </p>
                  <ul className="space-y-3 mb-6">
                     {t.card_visa_list.map((item, i) => (
                        <li key={i} className="flex items-center text-sm text-slate-500"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></div> {item}</li>
                     ))}
                  </ul>
                  <span className="text-blue-600 font-bold text-sm flex items-center group-hover:translate-x-2 transition-transform">
                     {t.card_visa_link} <ArrowRight className="ml-2 w-4 h-4"/>
                  </span>
               </div>

            </div>
         </div>
      </div>

      {/* 4. Support Resources */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid md:grid-cols-2 gap-8">
            {/* FAQ Box */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 flex flex-col items-start hover:border-help-red transition-colors group">
               <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-600 group-hover:bg-help-red group-hover:text-white transition-colors">
                  <HelpCircle className="w-7 h-7"/>
               </div>
               <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.faq_title}</h3>
               <p className="text-slate-600 mb-8 leading-relaxed">
                  {t.faq_desc}
               </p>
               <button onClick={() => navigate(['admissions', 'faq'])} className="bg-slate-50 text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold hover:bg-help-red hover:text-white hover:border-help-red transition-all">
                  {t.faq_btn}
               </button>
            </div>

            {/* Downloads Box */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 flex flex-col items-start hover:border-blue-600 transition-colors group">
               <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-slate-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Download className="w-7 h-7"/>
               </div>
               <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.contact_title}</h3>
               <p className="text-slate-600 mb-8 leading-relaxed">
                  {t.contact_desc}
               </p>
               <button onClick={() => navigate(['contact'])} className="bg-slate-50 text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                  {t.contact_btn}
               </button>
            </div>
         </div>
      </div>

      {/* 5. Personalized Assistance (Restored) */}
      <div className="bg-slate-900 py-24 text-white">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.help_title}</h2>
            <p className="text-slate-300 mb-10 text-lg max-w-2xl mx-auto">
               {t.help_desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <div className="bg-white/10 p-6 rounded-2xl flex items-center">
                  <Phone className="w-6 h-6 mr-4 text-help-gold"/>
                  <div className="text-left">
                     <p className="text-xs text-slate-400 uppercase font-bold">{t.help_hotline}</p>
                     <p className="font-bold">+601 2701 2003</p>
                  </div>
               </div>
               <div className="bg-white/10 p-6 rounded-2xl flex items-center">
                  <Mail className="w-6 h-6 mr-4 text-help-gold"/>
                  <div className="text-left">
                     <p className="text-xs text-slate-400 uppercase font-bold">{t.help_email}</p>
                     <p className="font-bold">international@help.edu.my</p>
                  </div>
               </div>
            </div>
            <div className="mt-12">
               <button onClick={() => navigate(['contact'])} className="bg-help-red text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-help-red transition-all shadow-xl">
                  {t.help_btn}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};