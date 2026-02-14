import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock, 
  Send, 
  CheckCircle, 
  Globe,
  Briefcase,
  GraduationCap,
  Building2,
  Award
} from 'lucide-react';
import { sendToAdminEmail, formDataToObject } from '@/utils/emailService';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface ContactViewProps {
  onNavigate?: (path: string[]) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'admissions' | 'elite' | 'departments'>('admissions');
  const { language } = useLanguage();
  
  // State for Admissions Form
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  // State for Elite Program Form
  const [eliteFormStatus, setEliteFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    const data = formDataToObject(formData);

    const success = await sendToAdminEmail('入学申请咨询 (Contact Page)', data);
    
    if (success) {
      setFormStatus('success');
    } else {
      setFormStatus('idle'); // Handle error ideally
      alert('提交失败，请稍后重试或直接联系微信客服。');
    }
  };

  const handleEliteFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEliteFormStatus('submitting');

    const formData = new FormData(e.currentTarget);
    const data = formDataToObject(formData);

    const success = await sendToAdminEmail('精英赋能项目咨询 (Contact Page)', data);

    if (success) {
      setEliteFormStatus('success');
    } else {
      setEliteFormStatus('idle');
      alert('提交失败，请稍后重试或直接联系微信客服。');
    }
  };

  const t = {
    zh: {
      badge: 'Get in Touch',
      title: '联系我们',
      subtitle: <>无论您是计划申请入学的未来精英，还是寻求合作的伙伴，<br className="hidden md:block"/>我们的团队都随时准备为您提供专业的支持与解答。</>,
      card_wechat: '官方微信咨询', wechat_d: '最快的回复速度，中文服务',
      card_phone: '招生热线', phone_d: '直接通话，解答紧急疑问', phone_note: '国际长途，请注意时差',
      card_email: '邮件咨询', email_d: '发送材料或详细咨询', email_note: '通常在 1-2 个工作日内回复',
      
      tab_adm: '入学申请咨询',
      tab_elite: '精英赋能项目',
      tab_dept: '部门与校区',

      adm_title: '开启您的申请之旅',
      adm_desc: '请填写右侧表格，我们的招生顾问将为您进行<strong>免费的学术背景评估</strong>，并推荐最适合您的课程与奖学金方案。',
      adm_1_t: '快速响应', adm_1_d: '我们在收到信息后的 24 小时内（工作日）与您联系。',
      adm_2_t: '多语言支持', adm_2_d: '我们的招生团队提供中英双语服务。',
      adm_3_t: '个性化定制', adm_3_d: '不确定选什么专业？我们将根据就业趋势为您建议。',
      
      form_success: '提交成功！',
      form_success_msg: '感谢您的咨询。我们的招生顾问将尽快通过电话或微信联系您。',
      form_retry: '提交另一个咨询',
      form_submit: '提交评估申请',
      form_submitting: '提交中...',
      
      // Form Labels
      lbl_name: '姓名', ph_name: '您的姓名',
      lbl_phone: '联系电话', ph_phone: '手机号码',
      lbl_email: '电子邮箱', ph_email: 'name@example.com',
      lbl_interest: '感兴趣的项目/学院',
      lbl_msg: '留言/疑问', ph_msg: '请简述您的学历背景或具体问题...',
      
      elite_title: '精英赋能计划 · 专属通道',
      elite_desc: '针对会计专升本硕、名校学分转移及高端别墅住宿的咨询，我们设有专门的项目导师团队。填写右侧表单，导师将为您进行一对一评估。',
      elite_contact_1: '项目负责人',
      elite_contact_2: '微信直连',
      elite_success_msg: '精英项目导师已收到您的信息，将在 24 小时内（工作日）与您联系。',
      elite_submit: '提交项目评估',

      lbl_sname: '学生姓名',
      lbl_edu: '当前学历',
      lbl_time: '意向入学时间',
      lbl_prog: '意向报名项目 (可多选)',
      lbl_remark: '备注 / 疑问', ph_remark: '请简述您的需求...',

      dept_title: '各部门联系方式',
      d_iso: '国际学生签证处 (ISO)', d_iso_d: '签证申请、续签、护照提交',
      d_bur: '财务处 (Bursary)', d_bur_d: '学费缴纳、账单查询、退费',
      d_acc: '住宿管理部 (Accommodation)', d_acc_d: '宿舍申请、维修、报修',
      d_reg: '考试中心 (Registry)', d_reg_d: '成绩单、毕业证、考试时间表',
      d_it: 'IT 服务台 (IT Helpdesk)', d_it_d: 'LMS 账号、Wifi 连接、邮箱问题',
      d_career: '职业发展中心 (CareerSense)', d_career_d: '实习、就业指导、简历修改',

      loc_subang: 'Subang Bestari 校区', loc_subang_d: '主校区，涵盖商科、心理学、IT、教育及预科课程。绿色环保建筑设计。',
      loc_elm: 'Damansara Heights 校区', loc_elm_d: 'ELM 研究生院所在地。位于吉隆坡高档商业区，邻近 Semantan MRT 站。'
    },
    en: {
      badge: 'Get in Touch',
      title: 'Contact Us',
      subtitle: <>Whether you are a future achiever planning to apply or a partner seeking collaboration,<br className="hidden md:block"/>our team is ready to provide professional support.</>,
      card_wechat: 'WeChat Inquiry', wechat_d: 'Fastest response, Chinese support',
      card_phone: 'Admissions Hotline', phone_d: 'Direct call for urgent queries', phone_note: 'International call',
      card_email: 'Email Inquiry', email_d: 'Send documents or detailed queries', email_note: 'Reply within 1-2 working days',
      
      tab_adm: 'Admissions Inquiry',
      tab_elite: 'Elite Programs',
      tab_dept: 'Departments & Campuses',

      adm_title: 'Start Your Application Journey',
      adm_desc: 'Fill in the form, and our advisors will provide a <strong>free academic assessment</strong> and recommend the best course & scholarship options.',
      adm_1_t: 'Fast Response', adm_1_d: 'We will contact you within 24 hours (working days).',
      adm_2_t: 'Bilingual Support', adm_2_d: 'Our team speaks both English and Chinese.',
      adm_3_t: 'Personalized', adm_3_d: 'Unsure about majors? We advise based on career trends.',
      
      form_success: 'Submission Successful!',
      form_success_msg: 'Thank you. Our admissions advisor will contact you via phone or WeChat soon.',
      form_retry: 'Submit Another',
      form_submit: 'Submit for Assessment',
      form_submitting: 'Sending...',

      // Form Labels
      lbl_name: 'Name', ph_name: 'Your Full Name',
      lbl_phone: 'Phone Number', ph_phone: 'Mobile Number',
      lbl_email: 'Email Address', ph_email: 'name@example.com',
      lbl_interest: 'Program Interest',
      lbl_msg: 'Message / Question', ph_msg: 'Briefly describe your background or questions...',
      
      elite_title: 'Elite Empowerment · Exclusive Channel',
      elite_desc: 'For Accounting Pathway, Transfer Program, and Villa Accommodation. Our dedicated project mentors provide 1-on-1 assessment.',
      elite_contact_1: 'Project Lead',
      elite_contact_2: 'Direct WeChat',
      elite_success_msg: 'Elite project mentors have received your info and will contact you within 24 hours.',
      elite_submit: 'Submit Elite Assessment',

      lbl_sname: 'Student Name',
      lbl_edu: 'Current Qualification',
      lbl_time: 'Intended Intake',
      lbl_prog: 'Program Interest (Multiple)',
      lbl_remark: 'Remarks', ph_remark: 'Your requirements...',

      dept_title: 'Department Contacts',
      d_iso: 'Intl Student Office (ISO)', d_iso_d: 'Visa application, renewal, passport submission',
      d_bur: 'Bursary', d_bur_d: 'Tuition payment, billing, refunds',
      d_acc: 'Accommodation Dept', d_acc_d: 'Housing application, repairs',
      d_reg: 'Registry', d_reg_d: 'Transcripts, certificates, exam schedules',
      d_it: 'IT Helpdesk', d_it_d: 'LMS account, Wifi, email issues',
      d_career: 'CareerSense', d_career_d: 'Internship, career guidance, resume review',

      loc_subang: 'Subang Bestari Campus', loc_subang_d: 'Main campus for Business, Psychology, IT, Education & Foundation. Green tech design.',
      loc_elm: 'Damansara Heights Campus', loc_elm_d: 'Home to ELM Graduate School. Located in KL upscale business district near Semantan MRT.'
    }
  }[language];

  // Options for selects (Keep values English for backend consistency, display based on language if possible, or keep English as standard)
  const educationOptions = [
    { val: 'High School Student', label: language === 'zh' ? '高中/职高/中专在读' : 'High School Student' },
    { val: 'High School Grad', label: language === 'zh' ? '高中/职高/中专毕业' : 'High School Graduate' },
    { val: 'Diploma Year 1/2', label: language === 'zh' ? '大专在读 (Year 1/2)' : 'Diploma Year 1/2' },
    { val: 'Diploma Grad', label: language === 'zh' ? '大专应届毕业生 (Year 3)' : 'Diploma Graduate' },
    { val: 'Degree/Master Student', label: language === 'zh' ? '本科/硕士在读或毕业' : 'Degree/Master Student/Grad' },
    { val: 'Working Professional', label: language === 'zh' ? '已工作' : 'Working Professional' },
  ];

  const intakeOptions = [
    { val: 'ASAP', label: language === 'zh' ? '尽快入学' : 'ASAP' },
    { val: '3-6 Months', label: language === 'zh' ? '3-6个月内' : '3-6 Months' },
    { val: '1 Year+', label: language === 'zh' ? '1年以后' : '1 Year later' },
    { val: 'Inquiry Only', label: language === 'zh' ? '仅咨询' : 'Inquiry Only' },
  ];

  const programOptions = [
    { val: 'Accounting Diploma-Degree-Master', label: language === 'zh' ? '会计专升本硕 (Accounting Centre)' : 'Accounting Diploma-Degree-Master' },
    { val: 'Transfer Pathway (Elite)', label: language === 'zh' ? '名校跳板精英计划 (Transfer Pathway)' : 'Transfer Pathway (Elite)' },
    { val: 'One-Stop Escort Service', label: language === 'zh' ? '一站式留学护航 (One-Stop Escort)' : 'One-Stop Escort Service' },
    { val: 'MUET/IELTS Language Class', label: language === 'zh' ? 'MUET/IELTS 英语提升 (Language)' : 'MUET/IELTS Language Class' },
    { val: 'Study Prep Plan', label: language === 'zh' ? '助学预备计划 (Study Prep)' : 'Study Prep Plan' },
    { val: 'Intensive English Class', label: language === 'zh' ? '密集速成班 (Intensive Class)' : 'Intensive English Class' },
    { val: 'Elite Villa Accommodation', label: language === 'zh' ? '精英别墅宿舍 (Elite Villa)' : 'Elite Villa Accommodation' },
  ];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      
      {/* 1. Hero Section */}
      <div className="relative h-[400px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1920" 
            alt="Contact Us" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight">
            {t.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Primary Contact Channels (Cards) */}
      <div className="max-w-7xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid md:grid-cols-3 gap-6">
          {/* WeChat - Primary for China Market */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-green-500 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <MessageCircle className="w-8 h-8"/>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">{t.card_wechat}</h3>
            <p className="text-slate-500 text-sm mb-4">{t.wechat_d}</p>
            <div className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 mb-4">
              <span className="font-mono font-bold text-slate-800">ID: HELP_ChinaOffice</span>
            </div>
            <p className="text-xs text-slate-400">09:00 - 18:00 (GMT+8)</p>
          </div>

          {/* Phone */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-help-red hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-50 text-help-red rounded-full flex items-center justify-center mb-4 group-hover:bg-help-red group-hover:text-white transition-colors">
              <Phone className="w-8 h-8"/>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">{t.card_phone}</h3>
            <p className="text-slate-500 text-sm mb-4">{t.phone_d}</p>
            <a href="tel:+60127012003" className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 mb-4 hover:bg-help-red hover:text-white hover:border-help-red transition-colors cursor-pointer block w-fit">
              <span className="font-mono font-bold">+601 2701 2003</span>
            </a>
            <p className="text-xs text-slate-400">{t.phone_note}</p>
          </div>

          {/* Email */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-blue-500 hover:-translate-y-1 transition-all group flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Mail className="w-8 h-8"/>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-2">{t.card_email}</h3>
            <p className="text-slate-500 text-sm mb-4">{t.email_d}</p>
            <a href="mailto:international@help.edu.my" className="bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 mb-4 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors cursor-pointer block w-fit">
              <span className="font-bold text-sm">international@help.edu.my</span>
            </a>
            <p className="text-xs text-slate-400">{t.email_note}</p>
          </div>
        </div>
      </div>

      {/* 3. Intent Selection Tabs */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900">{language === 'zh' ? '您想了解什么？' : 'How can we help?'}</h2>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('admissions')}
            className={`px-8 py-3 rounded-full font-bold transition-all border-2 flex items-center ${activeTab === 'admissions' ? 'bg-white border-help-red text-slate-900 shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-help-red hover:text-help-red'}`}
          >
            <GraduationCap className="w-5 h-5 mr-2"/> {t.tab_adm}
          </button>
          <button 
            onClick={() => setActiveTab('elite')}
            className={`px-8 py-3 rounded-full font-bold transition-all border-2 flex items-center ${activeTab === 'elite' ? 'bg-help-gold border-help-gold text-slate-900 shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-help-gold hover:text-slate-900'}`}
          >
            <Award className="w-5 h-5 mr-2"/> {t.tab_elite}
          </button>
          <button 
            onClick={() => setActiveTab('departments')}
            className={`px-8 py-3 rounded-full font-bold transition-all border-2 flex items-center ${activeTab === 'departments' ? 'bg-slate-800 border-slate-800 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-600 hover:border-slate-800 hover:text-slate-800'}`}
          >
            <Building2 className="w-5 h-5 mr-2"/> {t.tab_dept}
          </button>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12">
          
          {/* TAB: ADMISSIONS FORM */}
          {activeTab === 'admissions' && (
            <div className="animate-fade-in">
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/2">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.adm_title}</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.adm_desc }} />
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="bg-white p-3 rounded-lg shadow-sm mr-4 text-help-red"><Clock className="w-6 h-6"/></div>
                      <div>
                        <h4 className="font-bold text-slate-900">{t.adm_1_t}</h4>
                        <p className="text-sm text-slate-500">{t.adm_1_d}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-white p-3 rounded-lg shadow-sm mr-4 text-help-red"><Globe className="w-6 h-6"/></div>
                      <div>
                        <h4 className="font-bold text-slate-900">{t.adm_2_t}</h4>
                        <p className="text-sm text-slate-500">{t.adm_2_d}</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="bg-white p-3 rounded-lg shadow-sm mr-4 text-help-red"><Briefcase className="w-6 h-6"/></div>
                      <div>
                        <h4 className="font-bold text-slate-900">{t.adm_3_t}</h4>
                        <p className="text-sm text-slate-500">{t.adm_3_d}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  {formStatus === 'success' ? (
                    <div className="bg-white rounded-2xl p-8 shadow-sm h-full flex flex-col items-center justify-center text-center">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600 animate-bounce">
                        <CheckCircle className="w-10 h-10"/>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{t.form_success}</h3>
                      <p className="text-slate-600 mb-6">{t.form_success_msg}</p>
                      <button onClick={() => setFormStatus('idle')} className="text-help-red font-bold hover:underline">
                        {t.form_retry}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-help-red">
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_name}</label>
                          <input name="fullName" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-red focus:ring-1 focus:ring-help-red outline-none transition-all" placeholder={t.ph_name}/>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_phone}</label>
                          <input name="phone" required type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-red focus:ring-1 focus:ring-help-red outline-none transition-all" placeholder={t.ph_phone}/>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_email}</label>
                        <input name="email" required type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-red focus:ring-1 focus:ring-help-red outline-none transition-all" placeholder={t.ph_email}/>
                      </div>

                      <div className="mb-4">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_interest}</label>
                        <select name="interest" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-red focus:ring-1 focus:ring-help-red outline-none transition-all">
                          <option value="">Select...</option>
                          <option value="Accounting Centre">Accounting Centre</option>
                          <option value="Elite Empowerment">Elite Empowerment</option>
                          <option value="Business">Business Faculty</option>
                          <option value="Psychology">Psychology Faculty</option>
                          <option value="Computing">Computing Faculty</option>
                          <option value="Communication">Communication Faculty</option>
                          <option value="Education">Education Faculty</option>
                          <option value="Foundation">Foundation</option>
                          <option value="Postgraduate">Postgraduate</option>
                        </select>
                      </div>

                      <div className="mb-6">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_msg}</label>
                        <textarea name="message" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-red focus:ring-1 focus:ring-help-red outline-none transition-all h-24" placeholder={t.ph_msg}></textarea>
                      </div>

                      <button disabled={formStatus === 'submitting'} className="w-full bg-help-red text-white font-bold py-4 rounded-lg hover:bg-red-700 transition-all shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed">
                        {formStatus === 'submitting' ? t.form_submitting : <><Send className="w-4 h-4 mr-2"/> {t.form_submit}</>}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: ELITE */}
          {activeTab === 'elite' && (
            <div className="animate-fade-in">
              <div className="flex flex-col lg:flex-row gap-12">
                {/* Left Column: Info & Contacts */}
                <div className="lg:w-5/12">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.elite_title}</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {t.elite_desc}
                  </p>
                  
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-help-gold">
                      <h4 className="font-bold text-lg mb-2 text-slate-900">{t.elite_contact_1}</h4>
                      <p className="text-slate-500 mb-2 text-sm">Mr. Alex Lin</p>
                      <a href="mailto:alex.lin@help.edu.my" className="text-help-red font-bold hover:underline text-sm flex items-center">
                        <Mail className="w-4 h-4 mr-2"/> alex.lin@help.edu.my
                      </a>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-help-gold">
                      <h4 className="font-bold text-lg mb-2 text-slate-900">{t.elite_contact_2}</h4>
                      <div className="bg-slate-100 p-2 rounded-lg inline-flex items-center mb-2">
                        <MessageCircle className="w-4 h-4 mr-2 text-green-600"/>
                        <span className="font-mono font-bold text-slate-800 text-sm">ID: ELITE_HELP_KL</span>
                      </div>
                      <p className="text-xs text-slate-400">Elite Inquiry</p>
                    </div>
                  </div>
                </div>

                {/* Right Column: The Elite Form */}
                <div className="lg:w-7/12">
                  {eliteFormStatus === 'success' ? (
                    <div className="bg-white rounded-2xl p-8 shadow-sm h-full flex flex-col items-center justify-center text-center border-t-4 border-help-gold">
                      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 text-green-600 animate-bounce">
                        <CheckCircle className="w-10 h-10"/>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{t.form_success}</h3>
                      <p className="text-slate-600 mb-6">{t.elite_success_msg}</p>
                      <button onClick={() => setEliteFormStatus('idle')} className="text-help-gold font-bold hover:underline">
                        {t.form_retry}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleEliteFormSubmit} className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-help-gold">
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_sname}</label>
                          <input name="fullName" required type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-gold focus:ring-1 focus:ring-help-gold outline-none transition-all" placeholder={t.ph_name}/>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_phone}</label>
                          <input name="phone" required type="tel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-gold focus:ring-1 focus:ring-help-gold outline-none transition-all" placeholder={t.ph_phone}/>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                         <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_edu}</label>
                            <select name="educationLevel" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-gold focus:ring-1 focus:ring-help-gold outline-none transition-all text-sm">
                               <option value="">Select...</option>
                               {educationOptions.map((opt, i) => <option key={i} value={opt.val}>{opt.label}</option>)}
                            </select>
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_time}</label>
                            <select name="intake" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-gold focus:ring-1 focus:ring-help-gold outline-none transition-all text-sm">
                               <option value="">Select...</option>
                               {intakeOptions.map((opt, i) => <option key={i} value={opt.val}>{opt.label}</option>)}
                            </select>
                         </div>
                      </div>

                      <div className="mb-4">
                         <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{t.lbl_prog}</label>
                         <div className="grid grid-cols-1 gap-2">
                            {programOptions.map((item, idx) => (
                              <label key={idx} className="flex items-center p-2 border border-slate-100 rounded-lg cursor-pointer hover:bg-amber-50 hover:border-help-gold transition-colors">
                                 <input name="programs" value={item.val} type="checkbox" className="w-4 h-4 text-help-gold border-gray-300 rounded focus:ring-help-gold"/>
                                 <span className="ml-2 text-sm text-slate-700">{item.label}</span>
                              </label>
                            ))}
                         </div>
                      </div>

                      <div className="mb-6">
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.lbl_remark}</label>
                        <textarea name="message" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:border-help-gold focus:ring-1 focus:ring-help-gold outline-none transition-all h-20" placeholder={t.ph_remark}></textarea>
                      </div>

                      <button disabled={eliteFormStatus === 'submitting'} className="w-full bg-help-gold text-slate-900 font-bold py-4 rounded-lg hover:bg-white border-2 border-help-gold hover:text-help-gold transition-all shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed">
                        {eliteFormStatus === 'submitting' ? t.form_submitting : <><Send className="w-4 h-4 mr-2"/> {t.elite_submit}</>}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB: DEPARTMENTS */}
          {activeTab === 'departments' && (
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">{t.dept_title}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_iso}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_iso_d}</p>
                  <p className="text-sm font-mono text-blue-600">visa@help.edu.my</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_bur}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_bur_d}</p>
                  <p className="text-sm font-mono text-blue-600">bursary@help.edu.my</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_acc}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_acc_d}</p>
                  <p className="text-sm font-mono text-blue-600">accommodation@help.edu.my</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_reg}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_reg_d}</p>
                  <p className="text-sm font-mono text-blue-600">registry@help.edu.my</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_it}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_it_d}</p>
                  <p className="text-sm font-mono text-blue-600">it.support@help.edu.my</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                  <h4 className="font-bold text-slate-800 mb-1">{t.d_career}</h4>
                  <p className="text-xs text-slate-500 mb-3">{t.d_career_d}</p>
                  <p className="text-sm font-mono text-blue-600">careersense@help.edu.my</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* 4. Campus Locations */}
      <div className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold mb-4">{language === 'zh' ? '校区分布' : 'Campus Locations'}</h2>
            <p className="text-slate-300">{language === 'zh' ? '位于吉隆坡两大战略区域，交通便捷，环境优越。' : 'Strategically located in two key areas of Kuala Lumpur.'}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Subang 2 */}
            <div className="group">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6 border border-white/20 shadow-2xl">
                <img src="https://images.help-education.com/helppage/home/Subang_Campus.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Subang Bestari Campus"/>
              </div>
              <h3 className="text-2xl font-bold mb-2 flex items-center"><Building2 className="w-6 h-6 mr-3 text-emerald-400"/> {t.loc_subang}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {t.loc_subang_d}<br/>
                Address: Persiaran Cakerawala, Subang Bestari, Seksyen U4, 40150 Shah Alam, Selangor.
              </p>
            </div>

            {/* Damansara */}
            <div className="group">
              <div className="relative h-64 rounded-2xl overflow-hidden mb-6 border border-white/20 shadow-2xl">
                <img src="https://images.help-education.com/helppage/home/ELM_Campus.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Damansara Heights Campus"/>
              </div>
              <h3 className="text-2xl font-bold mb-2 flex items-center"><Building2 className="w-6 h-6 mr-3 text-blue-400"/> {t.loc_elm}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                {t.loc_elm_d}<br/>
                Address: 15, Jalan Sri Semantan 1, Off Jalan Semantan, Bukit Damansara, 50490 Kuala Lumpur.
              </p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};