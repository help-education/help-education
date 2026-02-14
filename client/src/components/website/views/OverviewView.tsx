import React, { useState } from 'react';
import { 
  Milestone, 
  Globe, 
  MapPin, 
  Heart, 
  Target, 
  Eye, 
  Award, 
  Compass, 
  Zap, 
  Share2, 
  Star, 
  Quote, 
  TrendingUp, 
  Users,
  Building2,
  Book,
  ArrowRight,
  Leaf,
  Wifi,
  Cpu,
  Briefcase,
  Coffee,
  Lightbulb
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface OverviewViewProps {
  onNavigate?: (path: string[]) => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({ onNavigate }) => {
  // 更新为最新的 Banner 图片链接
  const [bgImage, setBgImage] = useState('https://images.help-education.com/helppage/home/Subang_Campus.webp');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'About HELP University',
      title: '精英大学 · 启迪未来',
      subtitle: <>四十载卓越历程，<br className="hidden md:block"/>致力打造 <span className="text-help-gold font-bold">University of Achievers</span></>,
      intro_title: '卓越教育的先行者',
      intro_p1: '精英大学（HELP University）始建于1986年，是马来西亚高等教育版图中的领军机构。作为首批开创“双联课程”模式的先驱，我们历经四十年的跨越式发展，已成为区域内学术卓越的代名词。',
      intro_p2: '从最初的精英学院（HELP Institute）起步，我们在2004年获得大学学院资格，并于2011年凭借卓越的教学质量正式升格为完整大学。我们始终致力于为学生提供高水准的学术体验，通过教育帮助人们成功，赋予生命非凡意义。',
      stat_year: '建校年份',
      stat_star: '星级评定',
      stat_partner: '全球合作名校',
      card_1_t: '历史沿革与地位', card_1_d: '马来西亚高等教育的先驱，拥有深厚的学术积淀与广泛的社会影响力。',
      card_2_t: '多元学科与视野', card_2_d: '涵盖商科、心理学、IT等多元学科。通过全球合作，拓宽学生的国际视野。',
      card_3_t: '现代化校园', card_3_d: 'Damansara Heights 与 Subang Bestari 双校区，配备一流的教学与生活设施。',
      card_4_t: '社会责任与育人', card_4_d: '通过奖学金与社区项目回馈社会，培养具有同理心与责任感的全面人才。',
      milestone_badge: 'Milestones of Excellence',
      milestone_title: '发展历程',
      campus_title: '两大核心校区，定义卓越体验',
      campus_desc: <>精英大学在吉隆坡拥有两大战略性校区：位于富人区的 <span className="text-help-red font-bold">Damansara Heights</span> 和融合绿色科技的 <span className="text-help-red font-bold">Subang Bestari</span>。每个校区都拥有独特的定位与一流的配套设施。</>,
      subang_title: 'Subang Bestari 校区',
      subang_loc: '梳邦 (Subang 2)',
      subang_desc: '作为精英大学的旗舰校区，这里以“花园中的大学”为设计理念，荣获马来西亚绿色建筑指数（GBI）认证。这是心理学、商业、IT 及预科课程的主要基地。',
      subang_f1: '太阳能与雨水回收', subang_f2: '5G 光纤覆盖', subang_f3: '科技创新中心',
      elm_title: 'Damansara Heights 校区',
      elm_loc: '吉隆坡 (KL City)',
      elm_desc: '坐落于吉隆坡最富盛名的精英社区，紧邻各类跨国企业总部。这里主要包含 ELM 商学院研究生中心，拥有浓厚的商业氛围与极其便捷的城市交通网络 (MRT Semantan)。',
      elm_f1: '商业核心区', elm_f2: '精品社交空间', elm_f3: '4分钟步行至地铁',
      quote_main: '"我们不仅传授知识，更重塑思维。"',
      quote_btn: '深入了解办学理念',
      values: ['成就自豪', '共享成功', '勇于承担', '心怀慈悲', '活出意义']
    },
    en: {
      badge: 'About HELP University',
      title: 'University of Achievers',
      subtitle: <>Over 40 years of excellence,<br className="hidden md:block"/>empowering students to <span className="text-help-gold font-bold">succeed in life</span> and live a life of significance.</>,
      intro_title: 'Pioneer of Excellence',
      intro_p1: 'Founded in 1986, HELP University is a leading institution in Malaysia’s higher education landscape. As a pioneer in the "Twinning Programme" model, we have grown over four decades to become synonymous with academic excellence in the region.',
      intro_p2: 'Starting as HELP Institute, we achieved University College status in 2004 and were elevated to full University status in 2011. We are dedicated to providing a high-quality academic experience, helping people succeed in life and live a life of significance through education.',
      stat_year: 'Est. Year',
      stat_star: 'QS Rating',
      stat_partner: 'Global Partners',
      card_1_t: 'Heritage & Status', card_1_d: 'A pioneer in Malaysian higher education with deep academic roots and broad social impact.',
      card_2_t: 'Diverse Disciplines', card_2_d: 'Covering Business, Psychology, IT, and more. Broadening international horizons through global partnerships.',
      card_3_t: 'Modern Campuses', card_3_d: 'Dual campuses at Damansara Heights and Subang Bestari, equipped with world-class facilities.',
      card_4_t: 'Social Responsibility', card_4_d: 'Giving back through scholarships and community projects, cultivating empathetic and responsible talents.',
      milestone_badge: 'Milestones of Excellence',
      milestone_title: 'Our Journey',
      campus_title: 'Two Core Campuses, One Excellence',
      campus_desc: <>HELP University operates two strategic campuses in Kuala Lumpur: the elite <span className="text-help-red font-bold">Damansara Heights</span> and the green-tech <span className="text-help-red font-bold">Subang Bestari</span>. Each campus offers a unique positioning and top-tier facilities.</>,
      subang_title: 'Subang Bestari Campus',
      subang_loc: 'Subang 2',
      subang_desc: 'As our flagship campus, it is designed as a "University in a Garden" and is GBI (Green Building Index) certified. It is the main hub for Psychology, Business, IT, and Pre-U programs.',
      subang_f1: 'Solar & Rainwater', subang_f2: '5G Fiber Coverage', subang_f3: 'Innovation Hub',
      elm_title: 'Damansara Heights Campus',
      elm_loc: 'KL City',
      elm_desc: 'Located in Kuala Lumpur’s most prestigious neighborhood, close to multinational HQs. It houses the ELM Graduate School, offering a rich business atmosphere and superb connectivity (MRT Semantan).',
      elm_f1: 'Business Hub', elm_f2: 'Boutique Spaces', elm_f3: '4-min walk to MRT',
      quote_main: '"We do not just teach, we transform minds."',
      quote_btn: 'Explore Vision & Mission',
      values: ['Pride of Achievement', 'Sharing Success', 'The Courage to Be', 'To be Compassionate', 'To be Significant']
    }
  }[language];

  const milestonesData = {
    zh: [
      { year: '1986', title: '创始初期', desc: '精英学院 (HELP Institute) 在吉隆坡 Kampung Attap 创立，作为大马第一家教育机构，率先开创双联课程模式。' },
      { year: '1989', title: '迁址发展', desc: '学院搬迁至 Jalan Ipoh 校区，扩展教学规模。' },
      { year: '1991', title: '跨越式增长', desc: '迁至 Damansara 校区，步入高速增长与扩张期。' },
      { year: '2004', title: '升格大学学院', desc: '获教育部授予大学学院资格 (HELP University College)，成就创始人的高等教育梦想。' },
      { year: '2011', title: '正式更名大学', desc: '获完整大学资格，正式更名为精英大学 (HELP University)；同年获 Forbes Asia 认可。' },
      { year: '2014', title: '教育全链条', desc: '精英国际学校 (HELP International School) 在 Subang Bestari 成立。' },
      { year: '2016', title: '现代化新里程', desc: '备受期待的 Subang 2 校区正式启用，心理学及商学预科等迁入。' },
      { year: '2020', title: 'QS 五星荣耀', desc: '成为东南亚首个在 QS 星级评定体系 8 个类别中均获 5 星评级的大学。' },
      { year: '2023', title: '就业力巅峰', desc: '在 Talentbank 全国毕业生就业力指数中荣获 6 星评级（涵盖商科、法律、教育等领域）。' }
    ],
    en: [
      { year: '1986', title: 'Inception', desc: 'HELP Institute founded in Kampung Attap, KL. Pioneered the Twinning Programme model in Malaysia.' },
      { year: '1989', title: 'Expansion', desc: 'Campus relocated to Jalan Ipoh to accommodate growing student numbers.' },
      { year: '1991', title: 'Rapid Growth', desc: 'Moved to Damansara Campus, entering a phase of rapid growth and expansion.' },
      { year: '2004', title: 'University College', desc: 'Awarded University College status (HELP University College) by the Ministry of Education.' },
      { year: '2011', title: 'Full University', desc: 'Achieved full University status, renamed HELP University. Recognized by Forbes Asia.' },
      { year: '2014', title: 'International School', desc: 'HELP International School established in Subang Bestari, completing the education ecosystem.' },
      { year: '2016', title: 'New Milestone', desc: 'The state-of-the-art Subang 2 Campus officially opened, housing Psychology and Business faculties.' },
      { year: '2020', title: 'QS 5-Star', desc: 'Became the first in SE Asia to achieve 5 Stars in 8 categories in the QS Star Rating System.' },
      { year: '2023', title: 'Employability', desc: 'Awarded 6-Star Employability Rating by Talentbank across Business, Law, Education, and more.' }
    ]
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image with Fallback */}
        <div className="absolute inset-0 z-0">
           <img 
              src={bgImage} 
              alt="HELP University Campus" 
              className="w-full h-full object-cover transition-opacity duration-1000 opacity-80"
              onError={() => setBgImage('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1920')}
           />
           {/* Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-red/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Introduction & Pillars */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/2">
               <div className="border-l-4 border-help-red pl-6 py-2 mb-8">
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">{t.intro_title}</h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                     {t.intro_p1}
                  </p>
               </div>
               <p className="text-slate-600 mb-6 leading-relaxed">
                  {t.intro_p2}
               </p>
               <div className="grid grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                     <div className="text-3xl font-black text-help-red mb-1">1986</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_year}</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                     <div className="text-3xl font-black text-help-red mb-1">QS 5★</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_star}</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-xl">
                     <div className="text-3xl font-black text-help-red mb-1">100+</div>
                     <div className="text-xs text-slate-500 font-bold uppercase">{t.stat_partner}</div>
                  </div>
               </div>
            </div>

            <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-4 text-help-red group-hover:bg-help-red group-hover:text-white transition-colors">
                     <Milestone className="w-6 h-6"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{t.card_1_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.card_1_d}
                  </p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                     <Globe className="w-6 h-6"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{t.card_2_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.card_2_d}
                  </p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                     <MapPin className="w-6 h-6"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{t.card_3_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.card_3_d}
                  </p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mb-4 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                     <Heart className="w-6 h-6"/>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{t.card_4_t}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">
                     {t.card_4_d}
                  </p>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Timeline */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-16">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">{t.milestone_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.milestone_title}</h2>
            </div>

            <div className="relative">
               {/* Center Line (Hidden on Mobile) */}
               <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 md:-translate-x-1/2"></div>

               <div className="space-y-12">
                  {milestonesData.map((item, index) => (
                     <div key={index} className={`relative flex flex-col md:flex-row items-center group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                        
                        {/* Mobile Line Marker */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200 md:hidden h-full"></div>
                        
                        {/* Dot */}
                        <div className="absolute left-8 md:left-1/2 -translate-x-[5.5px] w-3 h-3 bg-white border-2 border-help-red rounded-full z-10 group-hover:scale-125 group-hover:bg-help-red transition-all mt-6 md:mt-0"></div>

                        {/* Content */}
                        <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                           <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md hover:border-help-red/30 transition-all relative overflow-hidden">
                              <span className="text-5xl md:text-6xl font-black text-slate-100 absolute top-0 right-4 -mt-2 z-0 group-hover:text-help-red/5 transition-colors select-none">
                                 {item.year}
                              </span>
                              <div className="relative z-10">
                                 <span className="text-help-red font-bold text-sm block md:hidden mb-1">{item.year}</span>
                                 <h4 className="text-lg md:text-xl font-bold text-help-dark mb-3">{item.title}</h4>
                                 <p className="text-sm text-slate-600 leading-relaxed">
                                    {item.desc}
                                 </p>
                              </div>
                           </div>
                        </div>
                        
                        {/* Empty Space for alignment */}
                        <div className="hidden md:block md:w-1/2"></div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* 4. Campus Highlights */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.campus_title}</h2>
            <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
               {t.campus_desc}
            </p>
         </div>

         <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            
            {/* Subang 2 Campus */}
            <div className="group">
               <div className="relative h-80 md:h-96 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                  <img src="https://images.help-education.com/helppage/home/Subang_Campus.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Subang Bestari Campus"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                     <span className="bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                        Green Tech Campus
                     </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <h3 className="text-white font-serif font-bold text-3xl mb-2">{t.subang_title}</h3>
                     <p className="text-emerald-200 text-sm font-medium flex items-center">
                        <MapPin className="w-4 h-4 mr-1"/> {t.subang_loc}
                     </p>
                  </div>
               </div>
               <div className="px-4">
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                     作为精英大学的旗舰校区，这里以“花园中的大学”为设计理念，荣获马来西亚绿色建筑指数（GBI）认证。这是心理学、商业、IT 及预科课程的主要基地。
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Leaf className="w-4 h-4 mr-2"/> 太阳能与雨水回收
                     </div>
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Wifi className="w-4 h-4 mr-2"/> 5G 光纤覆盖
                     </div>
                     <div className="flex items-center bg-emerald-50 text-emerald-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Cpu className="w-4 h-4 mr-2"/> 科技创新中心
                     </div>
                  </div>
               </div>
            </div>

            {/* Damansara Campus */}
            <div className="group">
               <div className="relative h-80 md:h-96 rounded-[2.5rem] overflow-hidden mb-8 shadow-2xl">
                  <img src="https://images.help-education.com/helppage/home/ELM_Campus.webp" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Damansara Campus"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute top-6 left-6">
                     <span className="bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                        City Campus
                     </span>
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 w-full">
                     <h3 className="text-white font-serif font-bold text-3xl mb-2">{t.elm_title}</h3>
                     <p className="text-blue-200 text-sm font-medium flex items-center">
                        <MapPin className="w-4 h-4 mr-1"/> {t.elm_loc}
                     </p>
                  </div>
               </div>
               <div className="px-4">
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                     坐落于吉隆坡最富盛名的精英社区，紧邻各类跨国企业总部。这里主要包含 ELM 商学院研究生中心，拥有浓厚的商业氛围与极其便捷的城市交通网络 (MRT Semantan)。
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Briefcase className="w-4 h-4 mr-2"/> 商业核心区
                     </div>
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Coffee className="w-4 h-4 mr-2"/> 精品社交空间
                     </div>
                     <div className="flex items-center bg-blue-50 text-blue-800 px-4 py-2 rounded-lg text-sm font-bold">
                        <Zap className="w-4 h-4 mr-2"/> 4分钟步行至地铁
                     </div>
                  </div>
               </div>
            </div>

         </div>
      </div>

      {/* 5. Core Values Teaser */}
      <div className="relative py-24 flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0">
            <img 
               src="https://images.help-education.com/helppage/home/lesson.jpg" 
               alt="Inspiring Education" 
               className="w-full h-full object-cover"
            />
            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/80 to-slate-900/70"></div>
         </div>

         <div className="max-w-4xl mx-auto px-4 relative z-10 text-center text-white">
            <Quote className="w-12 h-12 text-help-gold mx-auto mb-6 opacity-80"/>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-8 leading-tight">{t.quote_main}</h2>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
               {t.values.map((v, i) => (
                  <span key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3 rounded-full font-bold hover:bg-white hover:text-slate-900 transition-colors cursor-default">
                     {v}
                  </span>
               ))}
            </div>
            <button onClick={() => navigate(['about', 'mission'])} className="text-help-gold font-bold hover:text-white transition-colors flex items-center justify-center text-lg group">
               {t.quote_btn} <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
            </button>
         </div>
      </div>
    </div>
  );
};
