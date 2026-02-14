
import React from 'react';
import { 
  Quote, 
  Award, 
  Users, 
  Star 
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface LeadershipViewProps {
  onNavigate?: (path: string[]) => void;
}

export const LeadershipView: React.FC<LeadershipViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const leaders = [
    { 
      name: '拿督 陈德鸿 博士', 
      enName: 'Datuk Dr Paul Chan',
      title: '精英大学名誉校长兼创办人',
      role: 'Founder & President',
      img: 'https://images.help-education.com/helppage/head/headmaster.jpg',
      featured: true
    },
    { 
      name: '拿汀 陈刘金玉', 
      enName: 'Datin Chan-Low Kam Yoke',
      title: '精英大学联合创始人兼集团CEO',
      role: 'Co-Founder & Group CEO',
      img: 'https://images.help-education.com/helppage/head/head2.jpg',
      featured: true
    },
    { 
      name: '陈耀坚', 
      enName: 'Mr. Chan Yew Kien',
      title: '精英大学副董事长',
      role: 'Deputy Chairman',
      img: 'https://images.help-education.com/helppage/head/head3.jpg'
    },
    { 
      name: '刘德贵 博士/教授', 
      enName: 'Prof. Dr. Liew Teik Kooi',
      title: '精英大学校长',
      role: 'Vice-Chancellor',
      img: 'https://images.help-education.com/helppage/head/head4.jpg'
    },
    { 
      name: '伍子建', 
      enName: 'Mr. Stephen Wu',
      title: '副校长兼商业，经济与会计学院院长',
      role: 'Vice President & Dean, FBEA',
      img: 'https://images.help-education.com/helppage/head/head5.jpg'
    },
    { 
      name: '胡玉凤 博士', 
      enName: 'Dr. Khong Yuet Fong',
      title: '精英大学副校长',
      role: 'Vice President',
      img: 'https://images.help-education.com/helppage/head/head6.jpg'
    },
    { 
      name: '刘慧敏 博士', 
      enName: 'Dr. Liew Hui Min',
      title: '商业、经济与会计学院副院长兼系主任',
      role: 'Deputy Dean, FBEA',
      img: 'https://images.help-education.com/helppage/head/head7.jpg'
    },
    { 
      name: '林树敏 博士/副教授', 
      enName: 'Assoc. Prof. Dr. Lim Siew Min',
      title: '酒店与旅游管理系主任',
      role: 'Head, School of Hospitality',
      img: 'https://images.help-education.com/helppage/head/head8.jpg'
    }
  ];

  const t = {
    zh: {
      badge: 'Visionary Leadership',
      title: '领导团队',
      subtitle: <>以卓越的远见与坚定的承诺，<br/>引领精英大学走向<span className="text-help-gold font-bold">世界级学府</span>。</>,
      msg_title: '校长致辞',
      msg_p1: '精英大学是一所办学严谨, 教育素质和学术成绩杰出的学府。我们欢迎同学们选择精英大学作为学习殿堂。我们的使命是通过教育培养英才, 让年轻学子学会规划生涯, 树立终生价值观以及实现理想。',
      msg_p2: '精英大学获得许多顶尖的学术及专业组织颁发的优秀奖状和奖章。如今, 精英大学已被视为是品格卓越、素质高超的金字招牌,并已成为一所具有世界水准的高等学府。',
      msg_p3: '今后我们将继续开办更多课程 – 力求确保学生能终生受惠的课程, 同时塑造思想开放, 深具创意的未来领袖, 进而服务社会, 让人生更有意义。',
      msg_quote: '"在此, 我诚挚地邀请各位学子加入精英大学的发展激流, 相互砥砺, 迈向成功人生。"',
      team_badge: 'Our Governance',
      team_title: '核心领导团队',
      val_title: '领导理念与承诺',
      val_1_t: '追求卓越', val_1_d: '致力于在教学、研究和服务方面达到最高标准，确保持续的质量提升。',
      val_2_t: '以人为本', val_2_d: '重视每一位学生和教职员工的发展，营造包容、支持和激励的校园环境。',
      val_3_t: '创新引领', val_3_d: '拥抱变革，积极探索新的教育模式和技术，培养适应未来挑战的领袖人才。'
    },
    en: {
      badge: 'Visionary Leadership',
      title: 'Our Leadership',
      subtitle: <>Leading HELP University towards becoming a <span className="text-help-gold font-bold">world-class institution</span> <br/>with vision, dedication, and integrity.</>,
      msg_title: 'President\'s Message',
      msg_p1: 'HELP University is an institution of quality and leadership. We are distinguished by our commitment to high academic standards and educational excellence. Our mission is to help people succeed in life and to live a life of significance through education.',
      msg_p2: 'We have received numerous awards and recognitions from top academic and professional bodies. Today, the HELP brand is synonymous with quality, integrity, and excellence, and we have established ourselves as a university of international standing.',
      msg_p3: 'We will continue to offer relevant courses that ensure our students are future-ready. We aim to shape open-minded, creative future leaders who contribute meaningfully to society.',
      msg_quote: '"I invite you to join the HELP community, where we challenge each other to achieve success and significance."',
      team_badge: 'Our Governance',
      team_title: 'Key Leadership Team',
      val_title: 'Leadership Philosophy',
      val_1_t: 'Excellence', val_1_d: 'Committed to the highest standards in teaching, research, and service, ensuring continuous quality improvement.',
      val_2_t: 'People-Centric', val_2_d: 'Valuing the development of every student and staff member, fostering an inclusive and supportive environment.',
      val_3_t: 'Innovation', val_3_d: 'Embracing change and exploring new educational models to groom leaders ready for future challenges.'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/head/leadership.webp" 
            alt="University Leadership" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-help-gold/90 text-slate-900 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. President's Message (Featured Section) */}
      <div className="max-w-7xl mx-auto px-4 py-20 -mt-20 relative z-20">
         <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            {/* Image Side - object-top ensuring head is not cut off */}
            <div className="lg:w-5/12 relative h-[400px] sm:h-[550px] lg:h-auto lg:min-h-full">
               <img 
                  src="https://images.help-education.com/helppage/head/headmaster.jpg" 
                  alt="Datuk Dr Paul Chan" 
                  className="absolute inset-0 w-full h-full object-cover object-top"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/10"></div>
               <div className="absolute bottom-0 left-0 p-8 text-white lg:hidden">
                  <h3 className="text-2xl font-serif font-bold">{leaders[0].name}</h3>
                  <p className="text-sm opacity-90">{leaders[0].title}</p>
               </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-7/12 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white relative">
               <Quote className="absolute top-10 right-10 w-20 h-20 text-help-gold/10 rotate-180" />
               
               <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark mb-2">{t.msg_title}</h2>
                  <div className="w-12 h-1 bg-help-red rounded-full"></div>
               </div>

               <div className="prose prose-lg text-slate-600 leading-relaxed mb-8">
                  <p className="first-letter:text-5xl first-letter:font-serif first-letter:text-help-red first-letter:float-left first-letter:mr-3 first-letter:font-bold">
                     {t.msg_p1}
                  </p>
                  <p>
                     {t.msg_p2}
                  </p>
                  <p>
                     {t.msg_p3}
                  </p>
                  <p className="text-help-dark font-medium border-l-4 border-help-gold pl-4 py-1 bg-slate-50">
                     {t.msg_quote}
                  </p>
               </div>

               <div className="flex items-center mt-auto pt-8 border-t border-slate-100">
                  <div>
                     <h4 className="text-2xl font-bold text-help-dark font-serif">
                        {language === 'zh' ? leaders[0].name : leaders[0].enName}
                     </h4>
                     <p className="text-sm font-bold text-help-red uppercase tracking-widest mt-1">
                        {language === 'zh' ? leaders[0].title : leaders[0].role}
                     </p>
                  </div>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Signature_sample.svg/1200px-Signature_sample.svg.png" className="h-12 ml-auto opacity-30" alt="Signature" />
               </div>
            </div>
         </div>
      </div>

      {/* 3. Leadership Team Grid */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-20">
            <span className="text-help-red font-bold tracking-[0.2em] uppercase text-xs mb-2 block">{t.team_badge}</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.team_title}</h2>
            <div className="w-20 h-1 bg-help-gold mx-auto mt-4 rounded-full"></div>
         </div>

         {/* Founders & Top Management */}
         <div className="grid md:grid-cols-2 gap-8 mb-16">
            {leaders.filter(l => l.featured).map((leader, idx) => (
               <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-help-red flex items-center space-x-6 hover:-translate-y-1 transition-transform">
                  <div className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-slate-100">
                     <img src={leader.img} alt={leader.name} className="w-full h-full object-cover object-top" />
                  </div>
                  <div>
                     <h3 className="text-xl font-bold text-help-dark mb-1">{language === 'zh' ? leader.name : leader.enName}</h3>
                     {language === 'zh' && <p className="text-sm font-serif text-slate-500 italic mb-3">{leader.enName}</p>}
                     <div className="inline-block bg-help-red/10 text-help-red text-xs font-bold px-3 py-1 rounded-full mb-1">
                        {language === 'zh' ? leader.title : leader.role}
                     </div>
                  </div>
               </div>
            ))}
         </div>

         {/* Other Leaders */}
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {leaders.filter(l => !l.featured).map((leader, idx) => (
               <div key={idx} className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-help-gold/30 transition-all text-center flex flex-col items-center h-full relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-help-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-5 border-4 border-slate-50 group-hover:border-help-gold transition-colors shadow-inner">
                     <img src={leader.img} alt={leader.name} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  
                  <h4 className="font-bold text-lg text-slate-900 mb-1 leading-tight group-hover:text-help-red transition-colors">
                     {language === 'zh' ? leader.name : leader.enName}
                  </h4>
                  {language === 'zh' && <p className="text-xs text-slate-400 font-medium mb-3">{leader.enName}</p>}
                  
                  <div className="w-8 h-0.5 bg-slate-200 mb-4 group-hover:w-16 group-hover:bg-help-gold transition-all"></div>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed px-2 bg-slate-50 py-1 rounded-lg w-full">
                     {language === 'zh' ? leader.title : leader.role}
                  </p>
               </div>
            ))}
         </div>
      </div>

      {/* 4. Leadership Philosophy */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-5xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-12">{t.val_title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
               <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-red-50 text-help-red rounded-full flex items-center justify-center mx-auto mb-6">
                     <Award className="w-7 h-7"/>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 mb-3">{t.val_1_t}</h4>
                  <p className="text-slate-600 text-sm">
                     {t.val_1_d}
                  </p>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-amber-50 text-help-gold rounded-full flex items-center justify-center mx-auto mb-6">
                     <Users className="w-7 h-7"/>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 mb-3">{t.val_2_t}</h4>
                  <p className="text-slate-600 text-sm">
                     {t.val_2_d}
                  </p>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-sm">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                     <Star className="w-7 h-7"/>
                  </div>
                  <h4 className="font-bold text-lg text-slate-900 mb-3">{t.val_3_t}</h4>
                  <p className="text-slate-600 text-sm">
                     {t.val_3_d}
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
