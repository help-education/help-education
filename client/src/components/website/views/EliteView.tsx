
import React, { useState } from 'react';
import { 
  Rocket, 
  Users, 
  BookOpen, 
  Heart, 
  Shield, 
  Zap, 
  Target, 
  ArrowRight, 
  Globe, 
  Home, 
  CheckCircle, 
  Star, 
  Plane, 
  TrendingDown,
  Award,
  Briefcase
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface EliteViewProps {
  onNavigate?: (path: string[]) => void;
}

export const EliteView: React.FC<EliteViewProps> = ({ onNavigate }) => {
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/home/Subang_Campus.webp');
  const { language } = useLanguage();

  const navigate = (subPath: string) => {
    if (onNavigate) {
       if (subPath === 'apply') onNavigate(['empower', 'apply']);
       else onNavigate(['empower', subPath]);
    }
  };

  const t = {
    zh: {
      badge: 'Elite Empowerment Centre',
      title: <>精英赋能中心<br/><span className="text-2xl md:text-4xl font-sans font-light text-slate-300 mt-4 block">教育，是为了给予未来<span className="text-white font-bold border-b-2 border-help-red pb-1 mx-2">确定性</span>的答案。</span></>,
      intro: <>面对日益激烈的国际竞争与就业内卷，传统的留学模式已不足以应对挑战。<br className="hidden md:block"/>我们整合<span className="text-white">学术提升</span>、<span className="text-white">生活护航</span>与<span className="text-white">职业规划</span>，构建全周期的精英成长生态。</>,
      btn_start: '开启赋能之旅',
      btn_explore: '探索核心项目',
      
      flagship_title: '会计专升本硕',
      flagship_hl: '贯通计划',
      flagship_desc: '专为大专毕业生设计。不仅是学历的跃升，更是职业生涯的弯道超车。以极具性价比的投入，获得全球认可的硕士学位与顶级职业资格证书。',
      flagship_tags: ['旗舰主推项目', '2+1', '本硕连读年限', '拿证', '最快硕士通过ACCA', '100%', '学历认证通过率'],
      flagship_link: '查看详细项目规划',

      transfer_title: '名校跳板',
      transfer_hl: '精英班',
      transfer_desc: '在马来西亚起跑，直通英美澳加百强名校。采用 1+2 或 2+1 模式，节省高达 60% 的留学费用，同时获得与海外名校全程就读完全一致的学位证书。',
      transfer_tags: ['核心项目', '1/3 成本', '相比直飞英美', 'QS Top 100', '广泛认可的学分转移'],
      transfer_link: '规划升学路径',

      eco_title: '全维度赋能矩阵',
      eco_subtitle: '围绕学生成长的每一个关键节点，提供定制化支持。',
      
      mod_1_title: '一站式留学护航',
      mod_1_desc: '首创“双导师”责任制（学术导师+生活导师）。提供透明化的家校互联反馈机制，让家长在国内也能安心。',
      mod_1_feat: ['快速紧急响应', '医疗协助与生活安顿'],
      mod_1_link: '查看护航服务',

      mod_2_title: 'MUET/IELTS 英语提升',
      mod_2_desc: '官方授权考点，主场作战优势。提供针对性的备考强化课程，由考官级导师授课，确保语言不再是障碍。',
      mod_2_feat: ['校内直接考试', '全真模考实战'],
      mod_2_link: '了解备考课程',

      mod_3_title: '助学预备计划',
      mod_3_desc: '提供“1周学业预备班”与“3个月专升本衔接班”。解决入学前的“水土不服”，提前适应全英文教学模式与学术规范。',
      mod_3_feat: ['学术技能培养 (Presentation)', '软着陆过渡'],
      mod_3_link: '查看预备班详情',

      mod_4_title: '密集速成班',
      mod_4_desc: '21天高强度沉浸式体验。每日4小时密集训练，结合真实场景应用（如行政办事、文化体验），快速突破语言瓶颈。',
      mod_4_feat: ['沉浸式文化体验', '短期高效提升'],
      mod_4_link: '了解速成班安排',

      why_title: '为什么选择精英赋能计划？',
      why_desc: '这是基于大学内部资源构建的官方支持体系。我们消除了信息不对称，为您提供最直接、最可靠的升学保障。',
      why_1_t: '官方直通', why_1_d: '直接对接大学招生办与各学院院长，录取评估更快速、更准确。无中间商差价。',
      why_2_t: '定制化培养', why_2_d: '拒绝流水线作业。根据每个学生的学术背景与职业目标，量身定制升学与成长路径。',
      why_3_t: '全托管服务', why_3_d: '从接机落地到毕业典礼，生活导师全程在线。让家长在国内也能通过定期报告安心。',
      
      quote: '"精英赋能计划不仅仅帮我拿到了学位，更重要的是，它帮我找回了自信，让我知道自己可以走得更远。"',
      quote_author: 'Zhang Wei',
      quote_role: '会计系 2023 届优秀毕业生',

      cta_title: '准备好改变您的人生轨迹了吗？',
      cta_desc: '无论您是寻求学历提升的大专生，还是渴望名校的高中生，精英赋能中心都有适合您的方案。',
      cta_btn1: '填写申请评估表',
      cta_btn2: '预约一对一咨询'
    },
    en: {
      badge: 'Elite Empowerment Centre',
      title: <>Elite Empowerment Centre<br/><span className="text-2xl md:text-4xl font-sans font-light text-slate-300 mt-4 block">Education is about giving the future a <span className="text-white font-bold border-b-2 border-help-red pb-1 mx-2">definite</span> answer.</span></>,
      intro: <>Facing intense global competition, traditional study abroad models are no longer sufficient.<br className="hidden md:block"/>We integrate <span className="text-white">Academic Enhancement</span>, <span className="text-white">Life Support</span>, and <span className="text-white">Career Planning</span> to build a holistic elite growth ecosystem.</>,
      btn_start: 'Start Your Journey',
      btn_explore: 'Explore Core Programs',

      flagship_title: 'Accounting Diploma to Degree',
      flagship_hl: 'Pathway',
      flagship_desc: 'Designed for diploma graduates. Efficiently upgrade your qualification. 2 Years Degree + 1 Year Master, with ACCA qualification and job placement support.',
      flagship_tags: ['Flagship Program', '2+1', 'Bachelor to Master', 'ACCA', 'Professional Cert', '100%', 'Accreditation'],
      flagship_link: 'View Program Details',

      transfer_title: 'Global University',
      transfer_hl: 'Transfer Pathway',
      transfer_desc: 'Start in Malaysia, transfer to Top 100 universities in UK, Australia, etc. Save up to 60% on tuition fees while earning the exact same degree.',
      transfer_tags: ['Core Program', '1/3 Cost', 'vs Direct Overseas', 'QS Top 100', 'Credit Transfer'],
      transfer_link: 'Plan Your Pathway',

      eco_title: 'Empowerment Matrix',
      eco_subtitle: 'Customized support for every key milestone of student growth.',

      mod_1_title: 'One-Stop Study Support',
      mod_1_desc: 'Pioneering "Double Mentor" system (Academic + Life). Transparent feedback mechanism for parents\' peace of mind.',
      mod_1_feat: ['Rapid Emergency Response', 'Medical & Life Assistance'],
      mod_1_link: 'View Support Services',

      mod_2_title: 'MUET/IELTS Mastery',
      mod_2_desc: 'Official test centre advantage. Targeted preparation courses taught by examiner-level tutors to ensure language is no barrier.',
      mod_2_feat: ['On-campus Exams', 'Mock Tests'],
      mod_2_link: 'View Language Courses',

      mod_3_title: 'Study Prep Plan',
      mod_3_desc: '1-week academic prep and 3-month bridging courses. Solve acclimation issues before school starts and adapt to English medium.',
      mod_3_feat: ['Academic Skills (Presentation)', 'Soft Landing'],
      mod_3_link: 'View Prep Details',

      mod_4_title: 'Intensive English Class',
      mod_4_desc: '21-day immersive experience. 4 hours daily intensive training combined with real-world scenarios to break language bottlenecks.',
      mod_4_feat: ['Cultural Immersion', 'Rapid Improvement'],
      mod_4_link: 'View Intensive Class',

      why_title: 'Why Choose Elite Empowerment?',
      why_desc: 'Built on university resources, this is an official support system eliminating information asymmetry for reliable education assurance.',
      why_1_t: 'Official Direct Access', why_1_d: 'Direct contact with admissions and deans. Faster, more accurate assessment. No middleman fees.',
      why_2_t: 'Customized Cultivation', why_2_d: 'No assembly line production. Tailored pathways based on each student\'s academic background and career goals.',
      why_3_t: 'Managed Services', why_3_d: 'From airport pickup to graduation, life mentors are online. Regular reports keep parents informed.',

      quote: '"The Elite Empowerment Program not only helped me get my degree but, more importantly, gave me back my confidence."',
      quote_author: 'Zhang Wei',
      quote_role: 'Accounting Graduate 2023',

      cta_title: 'Ready to Change Your Life Trajectory?',
      cta_desc: 'Whether you are a diploma holder seeking an upgrade or a high school student aiming for top universities, we have the right plan for you.',
      cta_btn1: 'Fill Assessment Form',
      cta_btn2: 'Book Consultation'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
       {/* 1. Hero Section - Strategic & High-End */}
       <div className="relative h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
         {/* Background Image with Fallback */}
         <div className="absolute inset-0 z-0">
            <img 
               src={bgImage} 
               alt="Elite Empowerment" 
               className="w-full h-full object-cover transition-opacity duration-1000 opacity-30"
               onError={() => setBgImage('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1920')} // Fallback: Team meeting
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/80 to-slate-900"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
         </div>
         
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-help-gold/10 rounded-full blur-[120px] -mr-40 -mt-40 z-0"></div>
         <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-help-red/10 rounded-full blur-[100px] -ml-20 -mb-20 z-0"></div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 rounded-full mb-8">
               <Star className="w-4 h-4 text-help-gold fill-help-gold"/>
               <span className="text-xs font-bold uppercase tracking-[0.2em] text-help-gold">{t.badge}</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-8 leading-tight drop-shadow-2xl text-white">
               {t.title}
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light mb-12">
               {t.intro}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center">
               <button 
                  onClick={() => navigate('apply')}
                  className="bg-help-gold text-slate-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-xl shadow-help-gold/20 flex items-center justify-center transform hover:-translate-y-1"
               >
                  {t.btn_start} <ArrowRight className="ml-2 w-5 h-5"/>
               </button>
               <button 
                  onClick={() => document.getElementById('ecosystem')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-white/5 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
               >
                  {t.btn_explore}
               </button>
            </div>
         </div>
       </div>

       {/* 2. Flagship Project (Accounting) - The "Hero Product" */}
       <div className="max-w-7xl mx-auto px-4 -mt-20 relative z-20">
          <div onClick={() => navigate('degree')} className="bg-gradient-to-r from-help-red to-red-900 rounded-[2rem] md:rounded-[2.5rem] p-1 md:p-2 shadow-2xl cursor-pointer group transform hover:-translate-y-2 transition-all duration-500 mb-8 md:mb-12">
             <div className="bg-slate-900/10 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-12 relative overflow-hidden h-full">
                {/* Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/10 transition-colors"></div>
                
                <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
                   <div className="lg:w-2/3">
                      <div className="inline-block bg-help-gold text-slate-900 text-[10px] md:text-xs font-black px-3 py-1 rounded mb-4 md:mb-6 uppercase tracking-wider">
                         {t.flagship_tags[0]}
                      </div>
                      <h2 className="text-2xl md:text-5xl font-serif font-bold text-white mb-4 md:mb-6">
                         {t.flagship_title} <span className="text-help-gold">{t.flagship_hl}</span>
                      </h2>
                      <div className="flex flex-wrap gap-3 md:gap-4 mb-6 md:mb-8 text-white/90">
                         <div className="flex items-center bg-white/10 px-3 py-2 md:px-4 md:py-2 rounded-lg border border-white/10">
                            <span className="text-xl md:text-2xl font-bold mr-2">{t.flagship_tags[1]}</span>
                            <span className="text-[10px] md:text-xs uppercase tracking-wide opacity-80">{t.flagship_tags[2]}</span>
                         </div>
                         <div className="flex items-center bg-white/10 px-3 py-2 md:px-4 md:py-2 rounded-lg border border-white/10">
                            <span className="text-xl md:text-2xl font-bold mr-2">{t.flagship_tags[3]}</span>
                            <span className="text-[10px] md:text-xs uppercase tracking-wide opacity-80">{t.flagship_tags[4]}</span>
                         </div>
                         <div className="flex items-center bg-white/10 px-3 py-2 md:px-4 md:py-2 rounded-lg border border-white/10">
                            <span className="text-xl md:text-2xl font-bold mr-2">{t.flagship_tags[5]}</span>
                            <span className="text-[10px] md:text-xs uppercase tracking-wide opacity-80">{t.flagship_tags[6]}</span>
                         </div>
                      </div>
                      <p className="text-slate-200 text-base md:text-lg leading-relaxed max-w-2xl mb-6 md:mb-8">
                         {t.flagship_desc}
                      </p>
                      <button className="text-white font-bold border-b-2 border-help-gold pb-1 hover:text-help-gold transition-colors flex items-center w-fit text-sm md:text-base">
                         {t.flagship_link} <ArrowRight className="ml-2 w-4 h-4"/>
                      </button>
                   </div>
                   <div className="lg:w-1/3 hidden lg:flex justify-center">
                      <Award className="w-48 h-48 text-help-gold/80 drop-shadow-2xl"/>
                   </div>
                </div>
             </div>
          </div>

          {/* 3. Secondary Flagship (Transfer Pathway) */}
          <div onClick={() => navigate('transfer')} className="bg-gradient-to-r from-indigo-700 to-blue-900 rounded-[2rem] md:rounded-[2.5rem] p-1 md:p-2 shadow-xl cursor-pointer group transform hover:-translate-y-2 transition-all duration-500">
             <div className="bg-slate-900/10 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-12 relative overflow-hidden h-full">
                <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-white/5 rounded-full blur-3xl -ml-20 -mt-20 group-hover:bg-white/10 transition-colors"></div>
                
                <div className="relative z-10 flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-12">
                   <div className="lg:w-2/3">
                      <div className="inline-block bg-white text-indigo-900 text-[10px] md:text-xs font-black px-3 py-1 rounded mb-4 md:mb-6 uppercase tracking-wider">
                         {t.transfer_tags[0]}
                      </div>
                      <h2 className="text-2xl md:text-5xl font-serif font-bold text-white mb-4 md:mb-6">
                         {t.transfer_title} <span className="text-cyan-300">{t.transfer_hl}</span>
                      </h2>
                      <p className="text-indigo-100 text-base md:text-lg leading-relaxed max-w-2xl mb-6 md:mb-8">
                         {t.transfer_desc}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 md:gap-6 mb-6 md:mb-8">
                         <div className="flex items-center text-white">
                            <TrendingDown className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-cyan-400"/>
                            <div>
                               <div className="text-base md:text-lg font-bold">{t.transfer_tags[1]}</div>
                               <div className="text-[10px] md:text-xs opacity-70">{t.transfer_tags[2]}</div>
                            </div>
                         </div>
                         <div className="flex items-center text-white">
                            <Globe className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3 text-cyan-400"/>
                            <div>
                               <div className="text-base md:text-lg font-bold">{t.transfer_tags[3]}</div>
                               <div className="text-[10px] md:text-xs opacity-70">{t.transfer_tags[4]}</div>
                            </div>
                         </div>
                      </div>

                      <button className="text-white font-bold border-b-2 border-cyan-400 pb-1 hover:text-cyan-300 transition-colors flex items-center w-fit text-sm md:text-base">
                         {t.transfer_link} <ArrowRight className="ml-2 w-4 h-4"/>
                      </button>
                   </div>
                   <div className="lg:w-1/3 hidden lg:flex justify-center">
                      <Plane className="w-48 h-48 text-indigo-300/80 drop-shadow-2xl -rotate-12"/>
                   </div>
                </div>
             </div>
          </div>
       </div>

       {/* 4. The Ecosystem Grid */}
       <div id="ecosystem" className="max-w-7xl mx-auto px-4 py-24">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.eco_title}</h2>
             <p className="text-slate-500 text-lg">{t.eco_subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
             
             {/* 1. One-Stop Escort */}
             <div onClick={() => navigate('one-stop')} className="bg-amber-50 rounded-3xl p-8 md:p-10 border border-amber-100 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                <div className="relative z-10">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-amber-600">
                      <Shield className="w-7 h-7"/>
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-amber-700 transition-colors">{t.mod_1_title}</h3>
                   <p className="text-slate-600 leading-relaxed mb-6 h-20">
                      {t.mod_1_desc}
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> {t.mod_1_feat[0]}
                      </li>
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> {t.mod_1_feat[1]}
                      </li>
                   </ul>
                   <div className="flex items-center text-amber-700 font-bold text-sm uppercase tracking-wider">
                      {t.mod_1_link} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                   </div>
                </div>
             </div>

             {/* 2. MUET/IELTS Language */}
             <div onClick={() => navigate('language')} className="bg-teal-50 rounded-3xl p-8 md:p-10 border border-teal-100 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                <div className="relative z-10">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-teal-600">
                      <Globe className="w-7 h-7"/>
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">{t.mod_2_title}</h3>
                   <p className="text-slate-600 leading-relaxed mb-6 h-20">
                      {t.mod_2_desc}
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-teal-500 mr-2"/> {t.mod_2_feat[0]}
                      </li>
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-teal-500 mr-2"/> {t.mod_2_feat[1]}
                      </li>
                   </ul>
                   <div className="flex items-center text-teal-700 font-bold text-sm uppercase tracking-wider">
                      {t.mod_2_link} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                   </div>
                </div>
             </div>

             {/* 3. Study Prep Plan */}
             <div onClick={() => navigate('prep')} className="bg-emerald-50 rounded-3xl p-8 md:p-10 border border-emerald-100 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                <div className="relative z-10">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-emerald-600">
                      <Rocket className="w-7 h-7"/>
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors">{t.mod_3_title}</h3>
                   <p className="text-slate-600 leading-relaxed mb-6 h-20">
                      {t.mod_3_desc}
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> {t.mod_3_feat[0]}
                      </li>
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> {t.mod_3_feat[1]}
                      </li>
                   </ul>
                   <div className="flex items-center text-emerald-700 font-bold text-sm uppercase tracking-wider">
                      {t.mod_3_link} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                   </div>
                </div>
             </div>

             {/* 4. Intensive Class */}
             <div onClick={() => navigate('intensive')} className="bg-blue-50 rounded-3xl p-8 md:p-10 border border-blue-100 hover:shadow-xl transition-all cursor-pointer group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
                <div className="relative z-10">
                   <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-blue-600">
                      <Zap className="w-7 h-7"/>
                   </div>
                   <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">{t.mod_4_title}</h3>
                   <p className="text-slate-600 leading-relaxed mb-6 h-20">
                      {t.mod_4_desc}
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> {t.mod_4_feat[0]}
                      </li>
                      <li className="flex items-center text-sm text-slate-700">
                         <CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> {t.mod_4_feat[1]}
                      </li>
                   </ul>
                   <div className="flex items-center text-blue-700 font-bold text-sm uppercase tracking-wider">
                      {t.mod_4_link} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"/>
                   </div>
                </div>
             </div>

          </div>
       </div>

       {/* 5. Why Elite? (Comparison) */}
       <div className="bg-slate-50 border-y border-slate-200 py-24">
          <div className="max-w-7xl mx-auto px-4">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                   <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">
                      {t.why_title}
                   </h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-8">
                      {t.why_desc}
                   </p>
                   
                   <div className="space-y-6">
                      <div className="flex items-start">
                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-help-red shadow-sm mr-4 flex-shrink-0">
                            <Target className="w-6 h-6"/>
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-lg">{t.why_1_t}</h4>
                            <p className="text-sm text-slate-500 mt-1">{t.why_1_d}</p>
                         </div>
                      </div>
                      <div className="flex items-start">
                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-help-gold shadow-sm mr-4 flex-shrink-0">
                            <Users className="w-6 h-6"/>
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-lg">{t.why_2_t}</h4>
                            <p className="text-sm text-slate-500 mt-1">{t.why_2_d}</p>
                         </div>
                      </div>
                      <div className="flex items-start">
                         <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-slate-800 shadow-sm mr-4 flex-shrink-0">
                            <Home className="w-6 h-6"/>
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-lg">{t.why_3_t}</h4>
                            <p className="text-sm text-slate-500 mt-1">{t.why_3_d}</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl group">
                   <img src="https://images.help-education.com/helppage/academy/HMC_cover.webp" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Students Success"/>
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent"></div>
                   <div className="absolute bottom-0 left-0 p-10 text-white">
                      <QuoteIcon className="w-12 h-12 text-help-gold mb-4 opacity-80"/>
                      <p className="text-xl font-light italic leading-relaxed mb-6">
                         {t.quote}
                      </p>
                      <div className="flex items-center">
                         <div className="w-12 h-12 rounded-full bg-slate-700 border-2 border-white mr-4"></div>
                         <div>
                            <p className="font-bold">{t.quote_author}</p>
                            <p className="text-xs text-slate-400 uppercase tracking-wider">{t.quote_role}</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>

       {/* 6. CTA Bar */}
       <div className="bg-gradient-to-r from-red-700 to-red-900 py-16">
          <div className="max-w-5xl mx-auto px-4 text-center">
             <h2 className="text-3xl font-serif font-bold text-white mb-6">{t.cta_title}</h2>
             <p className="text-slate-200 mb-10 text-lg">
                {t.cta_desc}
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={() => navigate('apply')} className="bg-white text-slate-900 px-12 py-4 rounded-full font-bold shadow-xl hover:bg-slate-100 transition-all transform hover:scale-105">
                   {t.cta_btn1}
                </button>
                <button onClick={() => navigate('contact')} className="bg-transparent border-2 border-white text-white px-12 py-4 rounded-full font-bold hover:bg-white hover:text-red-800 transition-all">
                   {t.cta_btn2}
                </button>
             </div>
          </div>
       </div>
    </div>
  );
};

function QuoteIcon(props: React.SVGProps<SVGSVGElement>) {
   return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.0166 21L5.0166 18C5.0166 16.8954 5.91203 16 7.0166 16H10.0166C10.5689 16 11.0166 15.5523 11.0166 15V9C11.0166 8.44772 10.5689 8 10.0166 8H6.0166C5.46432 8 5.0166 8.44772 5.0166 9V11C5.0166 11.5523 4.56889 12 4.0166 12H3.0166V5H13.0166V15C13.0166 18.3137 10.3303 21 7.0166 21H5.0166Z" />
      </svg>
   );
}
