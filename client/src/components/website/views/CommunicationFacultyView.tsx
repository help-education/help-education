
import React from 'react';
import { 
  Video, 
  ArrowRight, 
  Award, 
  Clapperboard, 
  Radio, 
  Tv, 
  Users
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface CommunicationFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const CommunicationFacultyView: React.FC<CommunicationFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Faculty of Communication, Media & Creative Industries',
      title: <>传播、媒体与<br className="md:hidden"/>创意产业学院</>,
      subtitle: <>在这里，我们将您塑造为数字时代的<span className="text-orange-400 font-bold">故事讲述者</span>与<span className="text-purple-400 font-bold">创意领袖</span>。</>,
      btn_consult: '预约入学咨询',
      btn_explore: '探索专业课程',
      dean_quote: '"媒体不仅仅是工具，它是连接世界的桥梁。"',
      dean_p1: '欢迎来到传播、媒体与创意产业学院。在信息爆炸的今天，掌握有效沟通与创意表达的能力从未如此重要。',
      dean_p2: '我们的教学理念超越了教科书。通过行业级演播室的实操、真实商业项目的历练以及与业界专家的紧密互动，我们致力于培养既具备战略思维，又精通数字技术的全能型传媒人才。',
      vision_title: <>创意与技术的<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">完美融合</span></>,
      vision_desc: '作为马来西亚首屈一指的传媒学院，我们提供涵盖媒体研究、公共关系、市场营销传播等领域的全方位课程。我们的毕业生广泛活跃于4A广告公司、跨国媒体集团及互联网巨头。',
      feat_1_t: '硬件设施', feat_1_d: '配备 HD 演播室、专业录音室及 Mac 编辑室，设备与行业标准同步。',
      feat_2_t: '行业师资', feat_2_d: '50% 以上课程由资深媒体从业者、导演及公关总监参与授课或指导。',
      
      fac_badge: 'Our Creative Hub',
      fac_title: '顶级实训设施',
      fac_desc: '工欲善其事，必先利其器。我们为学生提供媲美商业制作公司的硬件环境。',
      fac_1_t: '高清演播室', fac_1_d: '配备多机位切换台、提词器与专业灯光阵列，支持新闻直播与节目录制实训。',
      fac_2_t: '广播电台直播间', fac_2_d: '拥有独立隔音间的专业电台设施，学生可运营校园电台，从策划到播音全流程把控。',
      fac_3_t: '多媒体编辑室', fac_3_d: '配备 Apple iMac 集群与 Adobe Creative Cloud 全套正版软件，满足高强度后期制作需求。',

      achieve_title: '行业认可与学生成就',
      achieve_desc: '我们的学生作品频繁在国内外创意大赛中斩获殊荣',
      achieve_1: '4A 广告奖', achieve_2: '独立电影节',
      story_1_t: '从校园电台到国家广播机构', story_1_d: '"FCMCI 的实战训练让我在毕业前就积累了丰富的主持经验。这里的设备和真实电台一模一样，让我无缝衔接职业生涯。"', story_1_role: '- Sarah L., BFM 89.9 制作人',
      story_2_t: '戛纳幼狮奖获奖团队', story_2_d: '我们的营销传播专业学生在 Ogilvy 导师的指导下，凭借创意公益广告方案在地区创意大赛中摘得金奖。', story_2_role: '- 2023届 营销传播系团队',

      cta_title: '准备好发出你的声音了吗？',
      cta_desc: '创意产业正在重塑世界。加入我们，用镜头、声音与文字，书写属于你的未来篇章。',
      cta_btn_apply: '立即申请',
      cta_btn_req: '入学要求',


    },
    en: {
      badge: 'Faculty of Communication, Media & Creative Industries',
      title: 'Faculty of Communication, Media & Creative Industries',
      subtitle: <>We shape you into a <span className="text-orange-400 font-bold">storyteller</span> and <span className="text-purple-400 font-bold">creative leader</span> of the digital age.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      dean_quote: '"Media is not just a tool; it is the bridge connecting the world."',
      dean_p1: 'Welcome to FCMCI. In today\'s information explosion, the ability to communicate effectively and express creatively has never been more critical.',
      dean_p2: 'Our philosophy goes beyond textbooks. Through industry-standard studio practice, real commercial projects, and close interaction with industry experts, we cultivate all-round media talents with strategic thinking and digital proficiency.',
      vision_title: <>The Perfect Fusion of <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-purple-600">Creativity & Technology</span></>,
      vision_desc: 'As a premier media school in Malaysia, we offer comprehensive courses covering Media Studies, Public Relations, and Marketing Communication. Our graduates thrive in 4A ad agencies, multinational media groups, and tech giants.',
      feat_1_t: 'Facilities', feat_1_d: 'Equipped with HD studios, recording booths, and Mac editing suites matching industry standards.',
      feat_2_t: 'Industry Faculty', feat_2_d: 'Over 50% of classes are taught or guided by senior media practitioners, directors, and PR leads.',
      
      fac_badge: 'Our Creative Hub',
      fac_title: 'Top-Tier Facilities',
      fac_desc: 'We provide students with a hardware environment comparable to commercial production houses.',
      fac_1_t: 'HD Studio', fac_1_d: 'Equipped with multi-cam switchers, teleprompters, and professional lighting arrays for news and show production.',
      fac_2_t: 'Radio Station', fac_2_d: 'Professional radio facilities with soundproof booths. Students run the campus radio from planning to broadcasting.',
      fac_3_t: 'Multimedia Suite', fac_3_d: 'Equipped with Apple iMac clusters and full Adobe Creative Cloud suite for high-intensity post-production.',

      achieve_title: 'Industry Recognition',
      achieve_desc: 'Our students frequently win awards in local and international creative competitions.',
      achieve_1: '4A Kancil Awards', achieve_2: 'Film Festivals',
      story_1_t: 'From Campus Radio to National Broadcaster', story_1_d: '"FCMCI\'s practical training gave me rich hosting experience before graduation. The equipment mirrored real stations, allowing a seamless career transition."', story_1_role: '- Sarah L., Producer at BFM 89.9',
      story_2_t: 'Cannes Young Lions Winners', story_2_d: 'Our Marketing Comm students, guided by Ogilvy mentors, won Gold in regional creative competitions with their social campaign.', story_2_role: '- Class of 2023 Marketing Comm Team',

      cta_title: 'Ready to Make Your Voice Heard?',
      cta_desc: 'The creative industry is reshaping the world. Join us to write your future chapter with lenses, voices, and words.',
      cta_btn_apply: 'Apply Now',
      cta_btn_req: 'Entry Requirements',


    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Immersive Creative Vibe */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-zinc-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Fac_comm.webp" 
            alt="Communication Studio" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-purple-900/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-orange-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-zinc-200 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-orange-600 transition-all shadow-xl shadow-orange-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/5 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all flex items-center justify-center"
            >
              {t.btn_explore}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Dean's Message & Vision */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
               <div className="absolute top-0 left-0 -ml-10 -mt-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-50"></div>
               <div className="absolute bottom-0 right-0 -mr-10 -mb-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
               
               <div className="relative bg-white border border-zinc-100 p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
                  <QuoteIcon className="w-12 h-12 text-orange-500 mb-6 opacity-20" />
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-zinc-800 mb-6">
                     {t.dean_quote}
                  </h3>
                  <div className="prose prose-lg text-zinc-600 leading-relaxed mb-8">
                     <p>
                        {t.dean_p1}
                     </p>
                     <p>
                        {t.dean_p2}
                     </p>
                  </div>
                  <div className="flex items-center pt-6 border-t border-zinc-100">
                     <div className="w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-orange-500 p-0.5">
                        <img src="https://images.help-education.com/helppage/academy/comm_head.jpg" alt="Dean" className="w-full h-full object-cover object-top rounded-full"/>
                     </div>
                     <div>
                        <div className="font-bold text-zinc-800">Dean's Office</div>
                        <div className="text-xs text-orange-600 font-bold uppercase tracking-wider">FCMCI</div>
                     </div>
                  </div>
               </div>
            </div>

            <div className="order-1 lg:order-2">
               <h2 className="text-3xl md:text-5xl font-serif font-bold text-zinc-900 mb-6">
                  {t.vision_title}
               </h2>
               <p className="text-lg text-zinc-500 mb-10 leading-relaxed">
                  {t.vision_desc}
               </p>
               
               <div className="grid grid-cols-2 gap-6">
                  <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                     <div className="flex items-center mb-3 text-orange-600">
                        <Tv className="w-6 h-6 mr-2"/>
                        <span className="font-bold text-lg">{t.feat_1_t}</span>
                     </div>
                     <p className="text-sm text-zinc-500">
                        {t.feat_1_d}
                     </p>
                  </div>
                  <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                     <div className="flex items-center mb-3 text-purple-600">
                        <Users className="w-6 h-6 mr-2"/>
                        <span className="font-bold text-lg">{t.feat_2_t}</span>
                     </div>
                     <p className="text-sm text-zinc-500">
                        {t.feat_2_d}
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Facilities Showcase (Visual Heavy) */}
      <div className="bg-zinc-900 text-white py-24 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
             <span className="text-orange-500 font-bold tracking-widest text-xs uppercase mb-2 block">{t.fac_badge}</span>
             <h2 className="text-3xl md:text-5xl font-serif font-bold">{t.fac_title}</h2>
             <p className="text-zinc-400 mt-4 max-w-2xl mx-auto">
                {t.fac_desc}
             </p>
         </div>

         <div className="relative flex flex-col md:flex-row h-[600px] md:h-[500px] w-full max-w-7xl mx-auto gap-4 px-4">
             {/* Facility 1 */}
             <div className="flex-1 relative group overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:flex-[2]">
                <img src="https://images.help-education.com/helppage/academy/comm_facility1.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Studio"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 opacity-80 group-hover:opacity-60 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   <div className="bg-orange-600 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      <Video className="w-6 h-6 text-white"/>
                   </div>
                   <h3 className="text-2xl font-bold mb-2">{t.fac_1_t}</h3>
                   <p className="text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                      {t.fac_1_d}
                   </p>
                </div>
             </div>

             {/* Facility 2 */}
             <div className="flex-1 relative group overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:flex-[2]">
                <img src="https://images.help-education.com/helppage/academy/comm_equip2.avif" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Radio"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 opacity-80 group-hover:opacity-60 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   <div className="bg-purple-600 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                      <Radio className="w-6 h-6 text-white"/>
                   </div>
                   <h3 className="text-2xl font-bold mb-2">{t.fac_2_t}</h3>
                   <p className="text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                      {t.fac_2_d}
                   </p>
                </div>
             </div>

             {/* Facility 3 */}
             <div className="flex-1 relative group overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:flex-[2]">
                <img src="https://images.help-education.com/helppage/academy/comm_facility3.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Editing"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 opacity-80 group-hover:opacity-60 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                   <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-white"/>
                   <h3 className="text-2xl font-bold mb-2">{t.fac_3_t}</h3>
                   <p className="text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                      {t.fac_3_d}
                   </p>
                </div>
             </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="communication"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Degree)', labelEn: 'Bachelor Degree' },
          { key: 'diploma', labelZh: '文凭课程 (Diploma)', labelEn: 'Diploma' },
        ]}
        titleZh="专业课程设置"
        titleEn="Programmes"
        descZh="结合理论深度与技能广度，我们的课程旨在培养能够适应未来媒体环境的复合型人才。"
        descEn="Combining theoretical depth with practical breadth to groom versatile talents for the future media landscape."
      />

      {/* 5. Industry Partners & Student Success */}
      <div className="bg-zinc-50 py-20 border-y border-zinc-200">
         <div className="max-w-7xl mx-auto px-4">
             <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                 <div>
                    <h2 className="text-3xl font-serif font-bold text-zinc-900">{t.achieve_title}</h2>
                    <p className="text-zinc-500 mt-2">{t.achieve_desc}</p>
                 </div>
                 <div className="flex gap-4 mt-6 md:mt-0">
                    <div className="px-6 py-3 bg-white rounded-full shadow-sm text-sm font-bold text-zinc-600 flex items-center border border-zinc-100">
                       <Award className="w-4 h-4 text-orange-500 mr-2"/> {t.achieve_1}
                    </div>
                    <div className="px-6 py-3 bg-white rounded-full shadow-sm text-sm font-bold text-zinc-600 flex items-center border border-zinc-100">
                       <Clapperboard className="w-4 h-4 text-purple-500 mr-2"/> {t.achieve_2}
                    </div>
                 </div>
             </div>

             <div className="grid md:grid-cols-2 gap-8">
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex items-start space-x-6">
                    <img src="https://images.help-education.com/helppage/academy/comm_achieve1.jpg" alt="Student 1" className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"/>
                    <div>
                       <div className="text-orange-600 font-bold text-sm mb-1 uppercase tracking-wider">Alumni Story</div>
                       <h3 className="text-xl font-bold text-zinc-900 mb-2">{t.story_1_t}</h3>
                       <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                          {t.story_1_d}
                       </p>
                       <div className="font-bold text-zinc-800 text-sm">{t.story_1_role}</div>
                    </div>
                 </div>

                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex items-start space-x-6">
                    <img src="https://images.help-education.com/helppage/academy/comm_achieve2.jpg" alt="Student 2" className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"/>
                    <div>
                       <div className="text-purple-600 font-bold text-sm mb-1 uppercase tracking-wider">Student Work</div>
                       <h3 className="text-xl font-bold text-zinc-900 mb-2">{t.story_2_t}</h3>
                       <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                          {t.story_2_d}
                       </p>
                       <div className="font-bold text-zinc-800 text-sm">{t.story_2_role}</div>
                    </div>
                 </div>
             </div>
         </div>
      </div>

      {/* 6. Creative CTA */}
      <div className="max-w-5xl mx-auto px-4 py-24 text-center">
         <div className="relative rounded-[3rem] overflow-hidden bg-zinc-900 text-white p-12 md:p-20 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500 to-pink-600 rounded-full blur-[100px] opacity-40 -mr-20 -mt-20"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-full blur-[100px] opacity-40 -ml-20 -mb-20"></div>
            
            <div className="relative z-10">
               <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">{t.cta_title}</h2>
               <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light">
                  {t.cta_desc}
               </p>
               <div className="flex flex-col sm:flex-row gap-5 justify-center">
                  <button 
                     onClick={() => navigate(['contact'])}
                     className="bg-white text-zinc-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all shadow-lg transform hover:scale-105"
                  >
                     {t.cta_btn_apply}
                  </button>
                  <button 
                     onClick={() => navigate(['admissions'])}
                     className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
                  >
                     {t.cta_btn_req}
                  </button>
               </div>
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
