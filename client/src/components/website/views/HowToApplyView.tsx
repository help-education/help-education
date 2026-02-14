import React, { useState } from 'react';
import { 
  FileText, 
  CreditCard, 
  Plane, 
  Stethoscope, 
  Stamp, 
  CheckCircle, 
  Download, 
  ArrowRight,
  HelpCircle,
  AlertCircle,
  Clock,
  FileCheck
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface HowToApplyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const HowToApplyView: React.FC<HowToApplyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  
  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'International Admissions',
      title: '国际生申请流程',
      subtitle: '欢迎加入精英大学！我们为您梳理了从申请到入学的完整步骤，助您顺利开启马来西亚留学之旅。',
      btn_start: '开始浏览步骤',
      btn_download: '下载申请表',
      steps: [
        {
          id: 1,
          title: '提交申请与材料',
          subtitle: 'Submission',
          desc: '填写申请表，准备护照及学术公证材料，缴纳申请费。',
          details: [
            '完整填写的精英大学申请表',
            '护照全本扫描件 (PDF格式，包括封面与空白页)',
            '学术成绩单与毕业证 (中英文公证件)',
            '白底护照尺寸电子照片 (高分辨率, 35mm x 45mm)',
            '雅思/托福成绩单 (如有)',
            '体检声明表 (Health Declaration Form)'
          ]
        },
        {
          id: 2,
          title: '录取与签证申请',
          subtitle: 'Offer & EMGS',
          desc: '获得录取通知书 (Offer Letter)，学校代为向 EMGS 提交签证申请。',
          details: [
            '收到录取通知书后，签署接受函',
            '缴纳 EMGS 签证处理费与首笔学费 (以Offer为准)',
            '学校向马来西亚教育全球服务中心 (EMGS) 提交 VAL 申请',
            '您可以通过 EMGS 官网实时追踪签证进度 (通常需 4-6 周)'
          ]
        },
        {
          id: 3,
          title: '获得反签信 (VAL)',
          subtitle: 'Approval Letter',
          desc: '移民局批准学生准证申请，签发电子反签信 (eVAL)。',
          details: [
            '当 EMGS 进度达到 70-80% 时，将签发 eVAL',
            '下载并打印 eVAL (电子反签信)',
            '持 eVAL 前往所在国的马来西亚使领馆办理单次入境签证 (SEV)',
            '或者申请电子签证 (e-Visa)，视国籍而定'
          ]
        },
        {
          id: 4,
          title: '行前准备与入境',
          subtitle: 'Pre-Departure',
          desc: '预订机票，通知学校接机，开启留学之旅。',
          details: [
            '填写入境卡 (MDAC)',
            '至少提前 7 个工作日填写《接机申请表》',
            '携带所有原始文件 (护照、Offer、eVAL、学术原件)',
            '抵达吉隆坡机场 (KLIA 1/2)，学校代表将在移民局关口协助清关'
          ]
        },
        {
          id: 5,
          title: '体检与贴签',
          subtitle: 'Post-Arrival',
          desc: '抵达后体检，护照递交移民局贴学生签 (Student Sticker)。',
          details: [
            '抵达后 7 天内前往指定诊所进行 EMGS 体检',
            '通过体检后，将护照提交给国际生办公室 (ISO)',
            'ISO 将护照送往移民局贴签 (Endorsement)',
            '获得长期学生签证，正式开始校园生活'
          ]
        }
      ],
      emgs_title: '签证进度追踪',
      emgs_p: '马来西亚所有国际学生的签证申请均需通过 EMGS (Education Malaysia Global Services) 处理。这是一个透明的系统。',
      emgs_s1: '绿色 (15% - 35%) - 学校提交材料',
      emgs_s2: '黄色 (35% - 70%) - 移民局审核中',
      emgs_s3: '蓝色 (70% - 100%) - VAL 批准 / 贴签完成',
      emgs_btn: '前往 EMGS 官网查询进度',
      faq_title: '常见申请问题',
      faq_1_q: '申请需要提前多久递交？', faq_1_a: '建议至少在开课前 2-3 个月提交申请，以便预留充足的时间处理 EMGS 签证批文 (VAL)。旺季处理时间可能会延长。',
      faq_2_q: '没有雅思成绩可以申请吗？', faq_2_a: '可以。您可以选择考取 MUET (Malaysian University English Test)。这是马来西亚公立大学及部分私立大学（包括精英大学）认可的英语水平测试。相比雅思，MUET 费用更低，且同样受认可。精英大学是 MUET 官方考点，我们提供考官级导师的针对性备考训练，助您快速通过考试。',
      faq_3_q: '家属可以陪读吗？', faq_3_a: '硕士及博士研究生的家属（配偶、子女）可以申请陪读签证 (Dependent Pass)。本科生家属通常只能申请短期旅游签或通过第二家园计划 (MM2H) 居留。',
      help_title: '仍然有疑问？',
      help_desc: '我们的国际招生办公室提供中文咨询服务，协助您核对材料并跟进签证进度。',
      help_btn_contact: '联系招生老师',
      help_btn_guide: '下载完整指南 (PDF)'
    },
    en: {
      badge: 'International Admissions',
      title: 'How to Apply',
      subtitle: 'Welcome to HELP University! We have outlined the complete steps from application to enrollment to help you start your study journey in Malaysia smoothly.',
      btn_start: 'Start Exploring Steps',
      btn_download: 'Download Form',
      steps: [
        {
          id: 1,
          title: 'Submission of Application',
          subtitle: 'Submission',
          desc: 'Fill out the application form, prepare passport and certified academic documents, and pay the application fee.',
          details: [
            'Completed HELP University Application Form',
            'Full Passport Scan (PDF, incl. cover & blank pages)',
            'Academic Transcripts & Certificates (Certified True Copy)',
            'White Background Passport Photo (High Res, 35mm x 45mm)',
            'IELTS/TOEFL Results (If applicable)',
            'Health Declaration Form'
          ]
        },
        {
          id: 2,
          title: 'Offer & Visa Application',
          subtitle: 'Offer & EMGS',
          desc: 'Receive Offer Letter. The university submits the visa application to EMGS on your behalf.',
          details: [
            'Sign acceptance form upon receiving Offer Letter',
            'Pay EMGS visa processing fee & initial tuition fee',
            'University submits VAL application to EMGS',
            'Track visa progress via EMGS website (approx. 4-6 weeks)'
          ]
        },
        {
          id: 3,
          title: 'Visa Approval Letter (VAL)',
          subtitle: 'Approval Letter',
          desc: 'Immigration approves the Student Pass application and issues an electronic VAL (eVAL).',
          details: [
            'eVAL is issued when EMGS progress reaches 70-80%',
            'Download and print the eVAL',
            'Apply for a Single Entry Visa (SEV) at the Malaysian Embassy in your country',
            'Or apply for an e-Visa (depending on nationality)'
          ]
        },
        {
          id: 4,
          title: 'Pre-Departure & Arrival',
          subtitle: 'Pre-Departure',
          desc: 'Book flight tickets, notify the university for airport pickup, and start your journey.',
          details: [
            'Fill in the Malaysia Digital Arrival Card (MDAC)',
            'Submit Airport Pickup Request at least 7 working days prior',
            'Bring all original documents (Passport, Offer, eVAL, Transcripts)',
            'Arrive at KLIA 1/2, university rep will assist with immigration clearance'
          ]
        },
        {
          id: 5,
          title: 'Medical Checkup & Sticker',
          subtitle: 'Post-Arrival',
          desc: 'Post-arrival medical checkup. Passport submission for Student Pass Sticker endorsement.',
          details: [
            'Complete EMGS medical checkup within 7 days of arrival',
            'Submit passport to International Student Office (ISO) after passing medical',
            'ISO submits passport to Immigration for endorsement',
            'Receive long-term Student Pass and start campus life'
          ]
        }
      ],
      emgs_title: 'Visa Application Tracking',
      emgs_p: 'All international student visa applications in Malaysia are processed through EMGS (Education Malaysia Global Services). It is a transparent system.',
      emgs_s1: 'Green (15% - 35%) - Institution Submission',
      emgs_s2: 'Yellow (35% - 70%) - Immigration Review',
      emgs_s3: 'Blue (70% - 100%) - VAL Approved / Endorsed',
      emgs_btn: 'Track on EMGS Website',
      faq_title: 'Common Application Questions',
      faq_1_q: 'How early should I apply?', faq_1_a: 'We recommend applying at least 2-3 months before the intake to allow sufficient time for EMGS Visa Approval Letter (VAL) processing. Peak seasons may take longer.',
      faq_2_q: 'Can I apply without IELTS?', faq_2_a: 'Yes. You can opt for MUET (Malaysian University English Test), recognized by Malaysian universities including HELP. It is cost-effective. HELP is an official MUET test centre and offers preparatory classes.',
      faq_3_q: 'Can I bring dependents?', faq_3_a: 'Masters and PhD students can apply for a Dependent Pass for spouse/children. Undergraduate students\' families typically can only apply for a tourist visa or MM2H.',
      help_title: 'Still Have Questions?',
      help_desc: 'Our international admissions office provides consultation services to assist you with document checking and visa tracking.',
      help_btn_contact: 'Contact Admissions',
      help_btn_guide: 'Download Full Guide (PDF)'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/internal/students.jpeg" 
            alt="International Students" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
              {t.badge}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
              {t.title}
            </h1>
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed font-light drop-shadow-md mb-10 max-w-2xl">
              {t.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('step-1')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-help-red text-white px-8 py-4 rounded-full font-bold hover:bg-red-800 transition-all shadow-xl flex items-center justify-center"
              >
                {t.btn_start} <ArrowRight className="ml-2 w-5 h-5"/>
              </button>
              <button 
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <Download className="mr-2 w-5 h-5"/> {t.btn_download}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Timeline Steps */}
      <div className="max-w-5xl mx-auto px-4 py-20">
         <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-100 -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-100 -translate-x-1/2 md:hidden"></div>

            {t.steps.map((step, index) => (
               <div id={`step-${step.id}`} key={step.id} className={`relative flex flex-col md:flex-row items-start mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Icon/Number Marker */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center z-10 shadow-lg text-help-red">
                     <div className="bg-help-red text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                        {step.id}
                     </div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-40px)] pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                     <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-help-red/20 transition-all group">
                        <div className={`flex items-center mb-4 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                           <div className={`p-2 rounded-lg bg-red-50 text-help-red ${index % 2 === 0 ? 'md:ml-4 mr-4 md:mr-0' : 'mr-4'}`}>
                              {index === 0 ? <FileText className="w-6 h-6"/> :
                               index === 1 ? <CreditCard className="w-6 h-6"/> :
                               index === 2 ? <FileCheck className="w-6 h-6"/> :
                               index === 3 ? <Plane className="w-6 h-6"/> :
                               <Stethoscope className="w-6 h-6"/>}
                           </div>
                           <div>
                              <h3 className="font-bold text-xl text-slate-900">{step.title}</h3>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{step.subtitle}</p>
                           </div>
                        </div>
                        
                        <p className="text-slate-600 mb-6 leading-relaxed">
                           {step.desc}
                        </p>

                        <ul className={`space-y-3 ${index % 2 === 0 ? 'md:items-end' : ''} flex flex-col`}>
                           {step.details.map((item, i) => (
                              <li key={i} className={`flex items-start text-sm text-slate-500 ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                                 <CheckCircle className={`w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0 ${index % 2 === 0 ? 'md:ml-3 mr-3 md:mr-0' : 'mr-3'}`}/>
                                 <span>{item}</span>
                              </li>
                           ))}
                        </ul>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* 3. Important Notes (EMGS & Fees - Updated: Fees Removed) */}
      <div className="bg-slate-50 py-20 border-y border-slate-200">
         <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-12 text-center">
               {language === 'zh' ? '注意事项' : 'Important Notes'}
            </h2>
            
            <div className="grid md:grid-cols-1 gap-8 max-w-4xl mx-auto">
               
               {/* EMGS Tracking */}
               <div className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
                  <h3 className="text-xl font-bold mb-6 flex items-center relative z-10">
                     <Stamp className="w-6 h-6 mr-3 text-white"/> {t.emgs_title}
                  </h3>
                  <p className="text-white/90 leading-relaxed mb-6 relative z-10">
                     {t.emgs_p}
                  </p>
                  <div className="bg-white/10 p-4 rounded-xl border border-white/10 mb-6 relative z-10">
                     <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                        <span className="text-sm font-bold">{t.emgs_s1}</span>
                     </div>
                     <div className="flex items-center mb-2">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
                        <span className="text-sm font-bold">{t.emgs_s2}</span>
                     </div>
                     <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-300 rounded-full mr-2"></div>
                        <span className="text-sm font-bold">{t.emgs_s3}</span>
                     </div>
                  </div>
                  <button onClick={() => window.open('https://visa.educationmalaysia.gov.my/emgs/application/searchForm/', '_blank')} className="w-full bg-white text-blue-700 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors relative z-10">
                     {t.emgs_btn}
                  </button>
               </div>
            </div>
         </div>
      </div>

      {/* 4. FAQ */}
      <div className="max-w-4xl mx-auto px-4 py-24">
         <h2 className="text-3xl font-bold text-center mb-12 text-slate-900">{t.faq_title}</h2>
         <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer group">
               <h4 className="font-bold text-lg text-slate-800 mb-2 flex items-center group-hover:text-help-red transition-colors">
                  <HelpCircle className="w-5 h-5 mr-3 text-slate-400 group-hover:text-help-red"/> 
                  {t.faq_1_q}
               </h4>
               <p className="text-slate-600 text-sm ml-8">
                  {t.faq_1_a}
               </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer group">
               <h4 className="font-bold text-lg text-slate-800 mb-2 flex items-center group-hover:text-help-red transition-colors">
                  <HelpCircle className="w-5 h-5 mr-3 text-slate-400 group-hover:text-help-red"/> 
                  {t.faq_2_q}
               </h4>
               <p className="text-slate-600 text-sm ml-8">
                  {t.faq_2_a}
               </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer group">
               <h4 className="font-bold text-lg text-slate-800 mb-2 flex items-center group-hover:text-help-red transition-colors">
                  <HelpCircle className="w-5 h-5 mr-3 text-slate-400 group-hover:text-help-red"/> 
                  {t.faq_3_q}
               </h4>
               <p className="text-slate-600 text-sm ml-8">
                  {t.faq_3_a}
               </p>
            </div>
         </div>
      </div>

      {/* 5. Help Desk */}
      <div className="bg-help-red/5 border-y border-help-red/10 py-16 text-center">
         <div className="max-w-2xl mx-auto px-4">
            <AlertCircle className="w-12 h-12 text-help-red mx-auto mb-6"/>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{t.help_title}</h3>
            <p className="text-slate-600 mb-8">
               {t.help_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white border-2 border-slate-200 text-slate-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-slate-50 transition-colors">
                  {t.help_btn_contact}
               </button>
               <button className="bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-help-red hover:text-help-red transition-colors">
                  {t.help_btn_guide}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
