import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle, 
  Clock, 
  MessageCircle, 
  Phone, 
  Award,
  FileText,
  Calendar,
  User,
  BookOpen
} from 'lucide-react';
import { sendToAdminEmail, formDataToObject } from '@/utils/emailService';
import { useLanguage } from '@/contexts/website/LanguageContext';

export const EliteProgramApplicationView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bgImage, setBgImage] = useState('https://i0.wp.com/university.help.edu.my/wp-content/uploads/2023/07/ELM-Business-School-scaled.jpg');
  const { language } = useLanguage();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = formDataToObject(formData);

    const success = await sendToAdminEmail('精英赋能报名 (Elite Application Page)', data);

    if (success) {
      setSubmitted(true);
    } else {
      alert('提交失败，请稍后重试。');
    }
    setIsSubmitting(false);
  };

  const t = {
    zh: {
      badge: 'Application Portal',
      title: '精英赋能项目报名通道',
      subtitle: <>感谢您选择精英大学赋能计划。请填写下方表格，我们的资深项目导师将对您的背景进行<span className="text-white font-bold">1对1 免费评估</span>，并为您定制专属升学/护航方案。</>,
      guide_title: '申请流程指南',
      step_1_t: '在线提交', step_1_d: '填写基本信息与意向项目，上传简历（如有）。',
      step_2_t: '背景评估', step_2_d: '招生官将在 24 小时内审核您的学术背景与资格。',
      step_3_t: '定制方案', step_3_d: '导师与您联系，提供选课建议、费用清单及时间规划。',
      step_4_t: '正式录取', step_4_d: '确认方案后，发放录取通知书并协助办理签证。',
      quick_t: '快速咨询通道',
      quick_d: '不确定选择哪个项目？您可以先添加官方微信进行简单咨询。',
      
      form_name: '学生姓名', ph_name: '请输入中文姓名',
      form_phone: '联系电话', ph_phone: '请输入手机号码',
      form_edu: '当前学历',
      form_time: '意向入学时间',
      form_prog: '意向报名项目 (可多选)',
      form_msg: '备注 / 问题 (选填)', ph_msg: '请简述您的具体需求或疑问...',
      btn_submit: '提交申请评估',
      btn_submitting: '提交中...',
      term_note: '提交即表示您同意精英大学联系您进行后续咨询。您的个人信息将受到严格保密。',
      success_t: '提交成功！',
      success_d: '我们的招生导师已收到您的信息，将在 24小时内 (工作日) 通过电话或微信与您联系，请保持通讯畅通。',
      btn_home: '返回首页'
    },
    en: {
      badge: 'Application Portal',
      title: 'Elite Program Application',
      subtitle: <>Thank you for choosing HELP University's Elite Empowerment Program. Please fill out the form below. Our senior project mentors will conduct a <span className="text-white font-bold">Free 1-on-1 Assessment</span> and customize a study/support plan for you.</>,
      guide_title: 'Application Guide',
      step_1_t: 'Submit Online', step_1_d: 'Fill in basic info and preferred programs.',
      step_2_t: 'Assessment', step_2_d: 'Admissions officers review your background within 24 hours.',
      step_3_t: 'Custom Plan', step_3_d: 'Mentors contact you with course advice and timeline.',
      step_4_t: 'Official Offer', step_4_d: 'Receive Offer Letter and visa assistance upon confirmation.',
      quick_t: 'Quick Inquiry',
      quick_d: 'Unsure about which program? Add our official WeChat for a quick chat.',

      form_name: 'Full Name', ph_name: 'Your Name',
      form_phone: 'Phone Number', ph_phone: 'Mobile Number',
      form_edu: 'Current Qualification',
      form_time: 'Intended Intake',
      form_prog: 'Program Interest (Multiple)',
      form_msg: 'Remarks / Questions', ph_msg: 'Briefly describe your needs...',
      btn_submit: 'Submit Application',
      btn_submitting: 'Submitting...',
      term_note: 'By submitting, you agree to be contacted by HELP University. Your data is confidential.',
      success_t: 'Submission Successful!',
      success_d: 'Our admissions mentor has received your information and will contact you within 24 hours (working days).',
      btn_home: 'Back to Home'
    }
  }[language];

  // Options - Keep English value for backend, localized label for display
  const educationOptions = [
    { val: 'High School Student', label: language === 'zh' ? '高中/职高/中专在读' : 'High School Student' },
    { val: 'High School Grad', label: language === 'zh' ? '高中/职高/中专毕业' : 'High School Graduate' },
    { val: 'Diploma Year 1/2', label: language === 'zh' ? '大专在读 (Year 1/2)' : 'Diploma Year 1/2' },
    { val: 'Diploma Grad', label: language === 'zh' ? '大专应届毕业生 (Year 3)' : 'Diploma Graduate' },
    { val: 'Degree/Master Student', label: language === 'zh' ? '本科/硕士在读或毕业' : 'Degree/Master Student/Grad' },
    { val: 'Working Professional', label: language === 'zh' ? '已工作 (职场人士)' : 'Working Professional' },
  ];

  const intakeOptions = [
    { val: 'ASAP', label: language === 'zh' ? '尽快入学 (最近开课)' : 'ASAP' },
    { val: '3-6 Months', label: language === 'zh' ? '3 - 6 个月内' : '3 - 6 Months' },
    { val: '1 Year+', label: language === 'zh' ? '1 年以后' : '1 Year Later' },
    { val: 'Inquiry Only', label: language === 'zh' ? '仅咨询了解' : 'Inquiry Only' },
  ];

  const programs = [
    { val: 'Accounting Diploma-Degree-Master', label: language === 'zh' ? '会计专升本硕 (Accounting Centre)' : 'Accounting Diploma-Degree-Master' },
    { val: 'Transfer Pathway (Elite)', label: language === 'zh' ? '名校跳板精英计划 (Transfer Pathway)' : 'Transfer Pathway (Elite)' },
    { val: 'One-Stop Escort Service', label: language === 'zh' ? '一站式留学护航 (One-Stop Escort)' : 'One-Stop Escort Service' },
    { val: 'MUET/IELTS Language Class', label: language === 'zh' ? 'MUET/IELTS 英语提升 (Language)' : 'MUET/IELTS Language Class' },
    { val: 'Study Prep Plan', label: language === 'zh' ? '助学预备计划 (Study Prep)' : 'Study Prep Plan' },
    { val: 'Intensive English Class', label: language === 'zh' ? '密集速成班 (Intensive Class)' : 'Intensive English Class' },
    { val: 'Elite Villa Accommodation', label: language === 'zh' ? '精英别墅宿舍 (Elite Villa)' : 'Elite Villa Accommodation' },
  ];

  return (
    <div className="animate-fade-in bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src={bgImage} 
            alt="Elite Program Application" 
            className="w-full h-full object-cover opacity-60"
            onError={() => setBgImage('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-gold/20 text-help-gold text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 border border-help-gold/30 backdrop-blur-md">
            {t.badge}
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">
            {t.title}
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Column: Context & Process */}
          <div className="lg:w-5/12 bg-slate-50 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-slate-100">
             <h3 className="text-2xl font-bold text-slate-900 mb-8 font-serif">{t.guide_title}</h3>
             
             <div className="space-y-8 relative">
                <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-200"></div>
                
                {[
                  { title: t.step_1_t, desc: t.step_1_d, icon: <FileText className="w-5 h-5"/> },
                  { title: t.step_2_t, desc: t.step_2_d, icon: <User className="w-5 h-5"/> },
                  { title: t.step_3_t, desc: t.step_3_d, icon: <BookOpen className="w-5 h-5"/> },
                  { title: t.step_4_t, desc: t.step_4_d, icon: <Award className="w-5 h-5"/> }
                ].map((step, i) => (
                  <div key={i} className="relative flex items-start">
                     <div className="absolute left-0 w-8 h-8 bg-white border-2 border-help-gold rounded-full flex items-center justify-center text-help-gold z-10">
                        {step.icon}
                     </div>
                     <div className="ml-12">
                        <h4 className="font-bold text-slate-900 text-lg mb-1">{step.title}</h4>
                        <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
                     </div>
                  </div>
                ))}
             </div>

             <div className="mt-12 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900 mb-4 flex items-center">
                   <MessageCircle className="w-5 h-5 mr-2 text-help-red"/> {t.quick_t}
                </h4>
                <p className="text-sm text-slate-600 mb-4">
                   {t.quick_d}
                </p>
                <div className="flex items-center text-sm font-bold text-slate-800 bg-slate-100 p-3 rounded-lg">
                   <span className="text-help-red mr-2">WeChat:</span> HELP_ChinaOffice
                </div>
             </div>
          </div>

          {/* Right Column: The Form */}
          <div className="lg:w-7/12 p-8 md:p-12">
             {!submitted ? (
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_name} <span className="text-red-500">*</span></label>
                        <input name="fullName" type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-help-gold focus:ring-4 focus:ring-help-gold/10 outline-none transition-all bg-slate-50 focus:bg-white" placeholder={t.ph_name}/>
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_phone} <span className="text-red-500">*</span></label>
                        <input name="phone" type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-help-gold focus:ring-4 focus:ring-help-gold/10 outline-none transition-all bg-slate-50 focus:bg-white" placeholder={t.ph_phone}/>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_edu} <span className="text-red-500">*</span></label>
                        <select name="educationLevel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-help-gold focus:ring-4 focus:ring-help-gold/10 outline-none transition-all bg-slate-50 focus:bg-white">
                           <option value="">Select...</option>
                           {educationOptions.map((opt, i) => <option key={i} value={opt.val}>{opt.label}</option>)}
                        </select>
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_time}</label>
                        <select name="intake" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-help-gold focus:ring-4 focus:ring-help-gold/10 outline-none transition-all bg-slate-50 focus:bg-white">
                           <option value="">Select...</option>
                           {intakeOptions.map((opt, i) => <option key={i} value={opt.val}>{opt.label}</option>)}
                        </select>
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_prog} <span className="text-red-500">*</span></label>
                     <div className="grid md:grid-cols-2 gap-3">
                        {programs.map((item, idx) => (
                           <label key={idx} className="flex items-center p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-help-red/50 hover:bg-red-50/30 transition-all">
                              <input name="programs" value={item.val} type="checkbox" className="w-5 h-5 text-help-red border-gray-300 rounded focus:ring-help-red"/>
                              <span className="ml-3 text-sm font-medium text-slate-700">{item.label}</span>
                           </label>
                        ))}
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-bold text-slate-700 mb-2">{t.form_msg}</label>
                     <textarea name="message" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-help-gold focus:ring-4 focus:ring-help-gold/10 outline-none transition-all bg-slate-50 focus:bg-white h-32" placeholder={t.ph_msg}></textarea>
                  </div>

                  <button disabled={isSubmitting} className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-help-gold hover:text-slate-900 transition-all shadow-xl flex items-center justify-center group disabled:opacity-70 disabled:cursor-not-allowed">
                     {isSubmitting ? t.btn_submitting : <><Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform"/> {t.btn_submit}</>}
                  </button>
                  <p className="text-center text-xs text-slate-400 mt-4">
                     {t.term_note}
                  </p>
               </form>
             ) : (
               <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600 animate-bounce">
                     <CheckCircle className="w-10 h-10"/>
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4">{t.success_t}</h3>
                  <p className="text-slate-600 max-w-md mx-auto mb-8">
                     {t.success_d}
                  </p>
                  <button onClick={() => window.location.reload()} className="text-help-gold font-bold hover:underline">
                     {t.btn_home}
                  </button>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};