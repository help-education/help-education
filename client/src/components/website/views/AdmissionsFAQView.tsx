
import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Minus, 
  HelpCircle, 
  MessageCircle, 
  Mail, 
  Phone,
  FileText,
  Plane,
  Home,
  DollarSign,
  BookOpen,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AdmissionsFAQViewProps {
  onNavigate?: (path: string[]) => void;
}

interface FAQItem {
  question: string;
  answer: React.ReactNode;
  category: 'general' | 'visa' | 'finance' | 'academic';
}

export const AdmissionsFAQView: React.FC<AdmissionsFAQViewProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      title: '常见问题解答 (FAQ)',
      subtitle: '汇集大家最关心的问题，助您快速了解申请、签证与校园生活。',
      search_ph: '搜索关键词，如“签证”、“学费”、“雅思”...',
      no_result: '未找到相关问题，请尝试其他关键词。',
      clear_search: '清除搜索',
      still_question: '没有找到您想要的答案？',
      still_desc: '我们的招生团队随时为您提供一对一的咨询服务。无论是关于课程细节还是个人申请情况，欢迎随时联系我们。',
      btn_email: '在线留言咨询',
      btn_wechat: '官方微信: HELP_ChinaOffice',
      categories: [
        { id: 'all', label: '全部问题' },
        { id: 'general', label: '入学申请' },
        { id: 'visa', label: '签证与移民' },
        { id: 'finance', label: '费用与奖学金' },
        { id: 'academic', label: '学术与课程' }
      ]
    },
    en: {
      title: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Find answers to common questions about admissions, visas, and student life.',
      search_ph: 'Search keywords e.g., "Visa", "Fees", "IELTS"...',
      no_result: 'No results found. Try another keyword.',
      clear_search: 'Clear Search',
      still_question: 'Can\'t find what you\'re looking for?',
      still_desc: 'Our admissions team is here to help. Contact us for personalized advice on courses and application.',
      btn_email: 'Send Enquiry',
      btn_wechat: 'Official WeChat: HELP_ChinaOffice',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'general', label: 'Admissions' },
        { id: 'visa', label: 'Visa & Immigration' },
        { id: 'finance', label: 'Fees & Scholarships' },
        { id: 'academic', label: 'Academics' }
      ]
    }
  }[language];

  const faqData: Record<'zh' | 'en', FAQItem[]> = {
    zh: [
      {
        category: 'general',
        question: '申请截止日期是什么时候？',
        answer: '精英大学全年开放申请。大部分本科和研究生课程的主要入学月份为 1月、5月 和 9月。我们建议国际学生至少在开课前 2-3 个月提交申请，以便有充足的时间处理签证（VAL）。'
      },
      {
        category: 'general',
        question: '我没有雅思/托福成绩可以申请吗？',
        answer: '可以。您可以选择考取 MUET (Malaysian University English Test)。这是马来西亚公立大学及部分私立大学（包括精英大学）认可的英语水平测试。相比雅思，MUET 费用更低，且同样受认可。精英大学是 MUET 官方考点，我们提供考官级导师的针对性备考训练，助您快速通过考试。'
      },
      {
        category: 'general',
        question: '中国的大专/职高学历可以申请本科吗？',
        answer: '可以。我们接受相关学历的学分转移申请。具体能减免多少学分，需要由各学院的学术委员会审核您的成绩单和课程大纲。通常相关专业可获得 1-2 年的学分豁免。同时，我们针对特定专业提供了专升本硕项目，详情可浏览我校专升本硕中心介绍。'
      },
      {
        category: 'visa',
        question: '学生签证有效期是多久？',
        answer: '马来西亚移民局通常每次批复 12 个月（1年）的学生签证。您需要每年在签证到期前 3 个月向学校国际生办公室（ISO）提交续签申请。续签需满足出勤率（80%以上）和学术成绩（CGPA 2.0以上）的要求。'
      },
      {
        category: 'visa',
        question: '家属可以陪读吗？',
        answer: '硕士及博士研究生（Postgraduate）的家属（配偶、子女、父母）可以申请家属准证（Dependent Pass）。本科生家属通常只能申请短期旅游签或通过“第二家园计划”来马陪读。'
      },
      {
        category: 'finance',
        question: '如何申请奖学金？',
        answer: '我们提供多种奖学金，包括学术卓越奖（基于过往成绩）、体育奖学金和校友助学金。申请通常与入学申请同步进行。您需要在提交入学申请表时，一并提交奖学金申请表及相关证明文件。'
      },
      {
        category: 'finance',
        question: '生活费大概需要多少？',
        answer: '吉隆坡的生活成本相对低廉。一般留学生每月的生活费约为 RM 1,500 - RM 2,500（约合人民币 2,600 - 4,300元）。具体取决于个人消费习惯。'
      },
      {
        category: 'academic',
        question: '上课出勤率有要求吗？',
        answer: '有要求。根据马来西亚移民局规定，国际学生必须保持一定的出勤率。如果出勤率不达标，学校有义务上报移民局，可能会导致签证续签被拒或被取消签证。'
      },
      {
        category: 'academic',
        question: '国际学生可以打工吗？',
        answer: '持有学生签的国际学生在学期长假期间可以兼职（每周不超过20小时），但需向学校申请并获得移民局批准。严禁从事收银员、歌手、按摩师等特定职业。'
      },
    ],
    en: [
      {
        category: 'general',
        question: 'When is the application deadline?',
        answer: 'Applications are open year-round. Main intakes are January, May, and September. We recommend international students apply 2-3 months in advance to allow time for visa (VAL) processing.'
      },
      {
        category: 'general',
        question: 'Can I apply without IELTS/TOEFL?',
        answer: 'Yes. You can opt for MUET (Malaysian University English Test), recognized by Malaysian universities including HELP. It is cost-effective. HELP is an official MUET test centre and offers preparatory classes.'
      },
      {
        category: 'general',
        question: 'Do you accept Diploma/Vocational qualifications for Degree entry?',
        answer: 'Yes. We accept credit transfer applications. The amount of credit exemption depends on the faculty\'s review of your transcript and syllabus. Typically, relevant diplomas can get 1-2 years exemption. Ask about our Diploma-to-Degree pathways.'
      },
      {
        category: 'visa',
        question: 'How long is the student visa valid?',
        answer: 'Student passes are usually issued for 12 months. You must renew annually, 3 months before expiry. Renewal requires >80% attendance and CGPA > 2.0.'
      },
      {
        category: 'visa',
        question: 'Can my family accompany me?',
        answer: 'Postgraduate students can apply for a Dependent Pass for spouse/children/parents. Undergraduate families can usually only apply for a Tourist Visa or MM2H.'
      },
      {
        category: 'finance',
        question: 'How do I apply for scholarships?',
        answer: 'We offer various scholarships based on academic merit, sports, and leadership. Apply for scholarships alongside your admission application by submitting the Scholarship Form and supporting documents.'
      },
      {
        category: 'finance',
        question: 'What is the estimated cost of living?',
        answer: 'Living costs in KL are affordable. Average monthly expenses for international students range from RM 1,500 - RM 2,500, depending on lifestyle.'
      },
      {
        category: 'academic',
        question: 'Is there an attendance requirement?',
        answer: 'Yes. Immigration requires international students to maintain good attendance. Failure to meet requirements may result in visa cancellation or non-renewal.'
      },
      {
        category: 'academic',
        question: 'Can international students work?',
        answer: 'Students can work part-time during semester breaks (max 20 hours/week) with Immigration approval. Certain jobs like cashier or singer are prohibited.'
      },
    ]
  };

  const currentFaqData = faqData[language];

  const filteredData = currentFaqData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (typeof item.answer === 'string' && item.answer.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const getIcon = (id: string) => {
    switch(id) {
      case 'general': return <FileText className="w-5 h-5"/>;
      case 'visa': return <Plane className="w-5 h-5"/>;
      case 'finance': return <DollarSign className="w-5 h-5"/>;
      case 'academic': return <BookOpen className="w-5 h-5"/>;
      default: return <HelpCircle className="w-5 h-5"/>;
    }
  }

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Header Section */}
      <div className="bg-slate-900 pt-24 pb-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-help-red/20 blur-[100px] rounded-full"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            {t.title}
          </h1>
          <p className="text-slate-300 text-lg mb-10">
            {t.subtitle}
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <input 
              type="text" 
              placeholder={t.search_ph}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-full bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-help-red/30 shadow-xl transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5"/>
          </div>
        </div>
      </div>

      {/* 2. Content Area */}
      <div className="max-w-5xl mx-auto px-4 -mt-16 relative z-20">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {t.categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
              className={`flex items-center px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-sm ${
                activeCategory === cat.id 
                ? 'bg-help-red text-white shadow-md transform scale-105' 
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              <span className={`mr-2 ${activeCategory === cat.id ? 'text-white' : 'text-slate-400'}`}>
                {getIcon(cat.id)}
              </span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <div 
                key={index} 
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openIndex === index 
                  ? 'border-help-red shadow-lg' 
                  : 'border-slate-100 shadow-sm hover:border-slate-300'
                }`}
              >
                <button 
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-sm ${
                      openIndex === index ? 'bg-help-red text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      Q
                    </span>
                    <h3 className={`font-bold text-lg ${openIndex === index ? 'text-help-red' : 'text-slate-800'}`}>
                      {item.question}
                    </h3>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-help-red flex-shrink-0 ml-4"/>
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4"/>
                  )}
                </button>
                
                <div 
                  className={`px-6 md:px-14 overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 pb-0 opacity-0'
                  }`}
                >
                  <div className="text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
              <p className="text-slate-500 text-lg">{t.no_result}</p>
              <button onClick={() => setSearchQuery('')} className="mt-4 text-help-red font-bold hover:underline">
                {t.clear_search}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Still Have Questions? */}
      <div className="max-w-4xl mx-auto px-4 py-24">
         <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm text-help-red">
               <MessageCircle className="w-8 h-8"/>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{t.still_question}</h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto">
               {t.still_desc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <button 
                  onClick={() => navigate(['contact'])}
                  className="flex items-center justify-center bg-red-700 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-red-800 transition-all"
               >
                  <Mail className="w-4 h-4 mr-2"/> {t.btn_email}
               </button>
               <button 
                  className="flex items-center justify-center bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-help-red hover:text-help-red transition-all"
               >
                  <Phone className="w-4 h-4 mr-2"/> {t.btn_wechat}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
