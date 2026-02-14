
import React from 'react';
import { 
  Eye, 
  Target, 
  Award, 
  Share2, 
  Zap, 
  Heart, 
  Star, 
  Quote, 
  Lightbulb
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface MissionVisionViewProps {
  onNavigate?: (path: string[]) => void;
}

export const MissionVisionView: React.FC<MissionVisionViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const t = {
    zh: {
      badge: 'Our Guiding Principles',
      title: '办学理念',
      subtitle: <>每一位精英人（Achiever）的精神指引。<br/><span className="text-help-gold font-serif italic">Vision, Mission & Core Values</span></>,
      vision_title: '愿景',
      vision_sub: 'Our Vision',
      v_1: <>成为一所具备<span className="font-bold text-slate-900">卓越品质</span>与<span className="font-bold text-slate-900">领导力文化</span>的大学，专注于坚实的学术标准、持续改进以及学生与教职员工的英才发展。</>,
      v_2: <>提供能够促进<span className="font-bold text-slate-900">职业发展</span>、培育<span className="font-bold text-slate-900">终生价值</span>及实现<span className="font-bold text-slate-900">个人圆满</span>的学习体验。</>,
      v_3: <>在关键优势领域建立强大的<span className="font-bold text-slate-900">研究重心</span>，成为具有学术影响力的学府。</>,
      v_4: <>与我们服务的利益相关者及社区<span className="font-bold text-slate-900">共享成功</span>。</>,
      mission_title: '使命',
      mission_sub: 'Our Mission',
      mission_main: <>通过教育，<br/>以此成就人们的<br/><span className="text-help-gold font-bold">成功人生</span>，<br/>并赋予生命<br/><span className="text-help-gold font-bold">非凡的意义</span>。</>,
      mission_quote: '"To help people succeed in life and to live a life of significance through education."',
      core_badge: 'Our DNA',
      core_title: '核心价值观 Core Values',
      val_1_t: '成就的自豪', val_1_s: 'Pride of Achievement', val_1_d: '我们追求卓越，并为自己、学生及校友所取得的每一项学术与职业成就感到由衷的自豪。',
      val_2_t: '共享成功', val_2_s: 'Sharing Success', val_2_d: '成功不应独享。我们乐于与社区、合作伙伴及社会各界分享我们的知识、资源与成果。',
      val_3_t: '勇于成为 (存在的勇气)', val_3_s: 'The Courage to Be', val_3_d: '拥有自我决断的勇气，勇于承担责任，在充满挑战的世界中充分发掘并实现自我潜能。',
      val_4_t: '心怀慈悲', val_4_s: 'To be Compassionate', val_4_d: '对他人保持同理心与关怀，致力于通过教育与服务，为弱势群体与社会带来积极的改变。',
      val_5_t: '活出意义', val_5_s: 'To be Significant', val_5_d: '我们追求的不仅仅是生存，而是通过自身的影响力，让这个世界因我们的存在而变得更加美好。我们培养学生去追求那些对他人、对社会有深远意义的目标。',
      quote_end: <>这一理念贯穿于我们教学的每一个环节。<br/>我们不仅仅是在传授知识，更是在塑造能够应对未来挑战、<br/>具有卓越品格的<span className="text-help-red font-bold">成功者</span>。</>
    },
    en: {
      badge: 'Our Guiding Principles',
      title: 'Vision & Mission',
      subtitle: <>The guiding spirit for every Achiever.<br/><span className="text-help-gold font-serif italic">Vision, Mission & Core Values</span></>,
      vision_title: 'Vision',
      vision_sub: 'Our Vision',
      v_1: <>To be a university with a <span className="font-bold text-slate-900">culture of quality</span> and <span className="font-bold text-slate-900">leadership</span> that focuses on sound academic standards, continuous improvement, and the talent development of students and staff.</>,
      v_2: <>To offer a learning experience that enhances <span className="font-bold text-slate-900">career development</span>, lifetime values and <span className="font-bold text-slate-900">personal fulfillment</span>.</>,
      v_3: <>To share our <span className="font-bold text-slate-900">success</span> with the stakeholders and community we serve.</>,
      v_4: <>To have a strong <span className="font-bold text-slate-900">research focus</span> in our key areas of excellence.</>,
      mission_title: 'Mission',
      mission_sub: 'Our Mission',
      mission_main: <>To help people <br/>succeed in <span className="text-help-gold font-bold">life</span><br/> and to live a life of <br/><span className="text-help-gold font-bold">significance</span> <br/>through education.</>,
      mission_quote: '"To help people succeed in life and to live a life of significance through education."',
      core_badge: 'Our DNA',
      core_title: 'Core Values',
      val_1_t: 'Pride of Achievement', val_1_s: 'Excellence', val_1_d: 'We strive for excellence and take pride in every academic and professional achievement of our students and alumni.',
      val_2_t: 'Sharing Success', val_2_s: 'Community', val_2_d: 'Success is best when shared. We actively share our knowledge, resources, and achievements with partners and the community.',
      val_3_t: 'The Courage to Be', val_3_s: 'Self-Actualization', val_3_d: 'To have the courage to make decisions, take responsibility, and fully realize one’s potential in a challenging world.',
      val_4_t: 'To be Compassionate', val_4_s: 'Empathy', val_4_d: 'We cultivate empathy and care for others, striving to bring positive change to society through education and service.',
      val_5_t: 'To be Significant', val_5_s: 'Impact', val_5_d: 'We aspire not just to exist, but to matter. We encourage students to pursue goals that have a profound impact on others and society.',
      quote_end: <>This philosophy permeates every aspect of our teaching.<br/>We are not just imparting knowledge; we are shaping <span className="text-help-red font-bold">Achievers</span> <br/>of character ready to face future challenges.</>
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/HMC_cover.webp" 
            alt="Visionary Leadership" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/60 to-slate-900"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-gold/90 text-slate-900 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Vision & Mission Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 -mt-20 relative z-20">
         <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Vision Card */}
            <div className="bg-white rounded-[2.5rem] p-10 md:p-12 shadow-2xl border-t-8 border-help-red relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-8 opacity-5 transform group-hover:scale-125 transition-transform duration-700">
                  <Eye className="w-64 h-64 text-help-red" />
               </div>
               <div className="relative z-10">
                  <div className="flex items-center mb-8">
                     <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mr-6 text-help-red">
                        <Eye className="w-8 h-8" />
                     </div>
                     <div>
                        <h2 className="text-3xl font-serif font-bold text-slate-900">{t.vision_title}</h2>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{t.vision_sub}</p>
                     </div>
                  </div>
                  
                  <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-help-red/10 flex items-center justify-center text-help-red font-bold text-xs">1</div>
                        <p className="text-slate-600 leading-relaxed">
                           {t.v_1}
                        </p>
                     </div>
                     <div className="flex gap-4">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-help-red/10 flex items-center justify-center text-help-red font-bold text-xs">2</div>
                        <p className="text-slate-600 leading-relaxed">
                           {t.v_2}
                        </p>
                     </div>
                     <div className="flex gap-4">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-help-red/10 flex items-center justify-center text-help-red font-bold text-xs">3</div>
                        <p className="text-slate-600 leading-relaxed">
                           {t.v_3}
                        </p>
                     </div>
                     <div className="flex gap-4">
                        <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-help-red/10 flex items-center justify-center text-help-red font-bold text-xs">4</div>
                        <p className="text-slate-600 leading-relaxed">
                           {t.v_4}
                        </p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Mission Card */}
            <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-12 shadow-2xl border-t-8 border-help-gold relative overflow-hidden group flex flex-col justify-center text-white">
               <div className="absolute top-0 right-0 p-8 opacity-10 transform group-hover:scale-125 transition-transform duration-700">
                  <Target className="w-64 h-64 text-help-gold" />
               </div>
               <div className="relative z-10">
                  <div className="flex items-center mb-10">
                     <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mr-6 text-help-gold">
                        <Target className="w-8 h-8" />
                     </div>
                     <div>
                        <h2 className="text-3xl font-serif font-bold text-white">{t.mission_title}</h2>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{t.mission_sub}</p>
                     </div>
                  </div>
                  
                  <div className="border-l-4 border-help-gold pl-8 mb-10">
                     <p className="text-3xl md:text-4xl font-serif leading-normal mb-2">
                        {t.mission_main}
                     </p>
                  </div>

                  <div className="bg-white/5 rounded-xl p-6 border border-white/10">
                     <Quote className="w-6 h-6 text-slate-500 mb-2"/>
                     <p className="text-lg text-slate-300 italic font-serif">
                        {t.mission_quote}
                     </p>
                  </div>
               </div>
            </div>

         </div>
      </div>

      {/* 3. Core Values Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
         <div className="text-center mb-16">
            <span className="text-help-red font-bold tracking-[0.2em] uppercase text-xs mb-2 block">{t.core_badge}</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.core_title}</h2>
            <div className="w-20 h-1 bg-help-gold mx-auto mt-4 rounded-full"></div>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-help-red/30 transition-all group flex flex-col items-center text-center">
               <div className="w-20 h-20 bg-red-50 text-help-red rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-help-red group-hover:text-white">
                  <Award className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">{t.val_1_t}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">{t.val_1_s}</p>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.val_1_d}
               </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-help-gold/30 transition-all group flex flex-col items-center text-center">
               <div className="w-20 h-20 bg-amber-50 text-help-gold rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-help-gold group-hover:text-white">
                  <Share2 className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">{t.val_2_t}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">{t.val_2_s}</p>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.val_2_d}
               </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-500/30 transition-all group flex flex-col items-center text-center">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Zap className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">{t.val_3_t}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">{t.val_3_s}</p>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.val_3_d}
               </p>
            </div>

            {/* Value 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-pink-500/30 transition-all group flex flex-col items-center text-center lg:col-start-1 lg:ml-auto">
               <div className="w-20 h-20 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-pink-500 group-hover:text-white">
                  <Heart className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">{t.val_4_t}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">{t.val_4_s}</p>
               <p className="text-slate-600 leading-relaxed text-sm">
                  {t.val_4_d}
               </p>
            </div>

            {/* Value 5 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-purple-500/30 transition-all group flex flex-col items-center text-center lg:col-start-2 lg:mr-auto lg:col-span-2 lg:w-full">
               <div className="w-20 h-20 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-purple-600 group-hover:text-white">
                  <Star className="w-10 h-10" />
               </div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">{t.val_5_t}</h3>
               <p className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">{t.val_5_s}</p>
               <p className="text-slate-600 leading-relaxed text-sm max-w-lg mx-auto">
                  {t.val_5_d}
               </p>
            </div>
         </div>
      </div>

      {/* 4. Philosophy Quote */}
      <div className="bg-slate-50 py-24 mt-12 border-t border-slate-200">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <Lightbulb className="w-12 h-12 text-help-gold mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-8">
               "University of Achievers"
            </h2>
            <p className="text-xl text-slate-500 leading-relaxed font-light">
               {t.quote_end}
            </p>
         </div>
      </div>
    </div>
  );
};
