
import React from 'react';
import { ArrowRight, BookOpen, Users, Globe, Briefcase, Cpu, PenTool, Shield } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface FacultiesViewProps {
  onNavigate: (path: string[]) => void;
}

export const FacultiesView: React.FC<FacultiesViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  // 使用用户提供的最新 Banner 图片链接
  const heroImageUrl = 'https://images.help-education.com/helppage/home/ELM_Campus.webp';

  const t = {
    zh: {
      badge: 'Elite Academic Excellence',
      title: '学院与研究所',
      subtitle: <>精英大学设有七大核心学院及权威研究机构，<br className="hidden md:block" />以卓越的教学水平与前沿的学术视野，赋能每一位求知者。</>,
      explore_title: '探索学术领域',
      cta_title: '尚未确定您的专业方向？',
      cta_desc: '我们的资深课程顾问将为您提供 1 对 1 的专业选择指导与背景评估服务，助您开启最适合自己的学术旅程。',
      cta_btn: '预约学术咨询评估',
      view_details: '浏览院系详情'
    },
    en: {
      badge: 'Elite Academic Excellence',
      title: 'Faculties & Institutes',
      subtitle: <>HELP University houses seven core faculties and authoritative research institutes, <br className="hidden md:block" />empowering every learner with teaching excellence and cutting-edge academic vision.</>,
      explore_title: 'Explore Academic Fields',
      cta_title: 'Undecided on Your Major?',
      cta_desc: 'Our senior course advisors provide 1-on-1 guidance on major selection and background assessment to help you start the academic journey best suited for you.',
      cta_btn: 'Book Academic Consultation',
      view_details: 'View Faculty Details'
    }
  }[language];

  const faculties = {
    zh: [
      { 
        id: 'business', 
        label: '商业、经济与会计学院', 
        desc: '亚洲最大的商学院之一，会计与金融专业享誉全球。AACSB会员成员，提供ACCA/CFA等专业认证豁免。',
        icon: <Briefcase className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'communication', 
        label: '传播、媒体与创意产业学院', 
        desc: '提供传媒、公关、营销传播及影视制作等前沿课程。拥有现代化演播室与制作设备。',
        icon: <Globe className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'behavioral', 
        label: '行为科学学院 (心理学)', 
        desc: '拥有全马最顶尖的心理学系，被誉为“亚洲心理学的摇篮”。课程获BPS（英国心理学会）认证。',
        icon: <Users className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'computing', 
        label: '计算与数字技术学院', 
        desc: '致力于培养数据科学、软件工程及网络安全领域的实战人才。与行业巨头保持紧密合作。',
        icon: <Cpu className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'education', 
        label: '教育与语言学院', 
        desc: '提供TESL、早期儿童教育及教育管理课程，致力于提升教育工作者的专业素养与教学能力。',
        icon: <BookOpen className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'hospitality', 
        label: '酒店与旅游学院', 
        desc: '配备完善的实训设施（餐厅、厨房、客房），培养具备国际视野的高素质酒店管理人才。',
        icon: <Globe className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'criminology', 
        label: '犯罪与犯罪学研究所', 
        desc: '该领域的权威研究机构，提供独特的犯罪学硕士课程，关注社会安全与正义。',
        icon: <Shield className="w-8 h-8 text-help-red"/>
      }
    ],
    en: [
      { 
        id: 'business', 
        label: 'Faculty of Business, Economics & Accounting', 
        desc: 'One of the largest business schools in Asia. Renowned for Accounting and Finance. AACSB member with ACCA/CFA exemptions.',
        icon: <Briefcase className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'communication', 
        label: 'Faculty of Communication & Media', 
        desc: 'Offers cutting-edge courses in Media, PR, Marketing Comm, and Film. Equipped with modern studios and production facilities.',
        icon: <Globe className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'behavioral', 
        label: 'Faculty of Behavioral Sciences (Psychology)', 
        desc: 'Home to Malaysia’s top Psychology department, known as the "Cradle of Psychology in Asia". BPS (UK) accredited.',
        icon: <Users className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'computing', 
        label: 'Faculty of Computing & Digital Technology', 
        desc: 'Focuses on Data Science, Software Engineering, and Cybersecurity. Close industry partnerships with tech giants.',
        icon: <Cpu className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'education', 
        label: 'Faculty of Education & Languages', 
        desc: 'Offers TESL, Early Childhood Education, and Leadership programs. Dedicated to enhancing educator professionalism.',
        icon: <BookOpen className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'hospitality', 
        label: 'School of Hospitality & Tourism', 
        desc: 'Features complete training facilities (restaurant, kitchen, mock rooms). Cultivates high-quality talents with a global outlook.',
        icon: <Globe className="w-8 h-8 text-help-red"/>
      },
      { 
        id: 'criminology', 
        label: 'Institute of Crime & Criminology', 
        desc: 'An authoritative research institute in the region offering unique Criminology masters, focusing on social justice and security.',
        icon: <Shield className="w-8 h-8 text-help-red"/>
      }
    ]
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen">
      {/* Hero with High-Resolution Campus Image */}
      <div className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImageUrl} 
            alt="HELP University Campus View" 
            className="w-full h-full object-cover opacity-80"
          />
          {/* Balanced Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/20 to-slate-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 via-transparent to-slate-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-2 px-5 rounded-full bg-help-red text-white text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-6 shadow-xl animate-fade-in-up">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-white max-w-3xl mx-auto leading-relaxed font-medium drop-shadow-lg px-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* Grid Content */}
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif font-bold text-help-dark mb-4 tracking-tight">{t.explore_title}</h2>
          <div className="w-20 h-1.5 bg-help-red mx-auto rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {faculties.map((f) => (
            <div 
              key={f.id}
              onClick={() => onNavigate(['academics', 'faculties', f.id])}
              className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-2xl hover:border-help-red/20 transition-all cursor-pointer group flex flex-col h-full transform hover:-translate-y-2"
            >
              <div className="mb-6 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-help-red transition-all duration-300 group-hover:rotate-6 shadow-sm">
                 {React.cloneElement(f.icon as React.ReactElement<{ className?: string }>, { 
                   className: "w-8 h-8 text-help-red group-hover:text-white transition-colors" 
                 })}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-help-red transition-colors">
                {f.label}
              </h3>
              <p className="text-gray-600 text-base leading-relaxed flex-grow">
                {f.desc}
              </p>
              <div className="mt-8 pt-6 border-t border-gray-50 flex items-center text-help-red font-black text-sm uppercase tracking-wider">
                 {t.view_details} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform"/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-slate-50 py-24 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
           <h3 className="text-3xl md:text-4xl font-serif font-bold text-help-dark mb-6 tracking-tight">{t.cta_title}</h3>
           <p className="text-gray-500 mb-10 text-lg md:text-xl leading-relaxed">
             {t.cta_desc}
           </p>
           <button 
             onClick={() => onNavigate(['contact'])}
             className="bg-white text-slate-900 border-2 border-slate-200 px-12 py-5 rounded-full font-bold text-lg hover:bg-slate-50 transition-all shadow-xl transform hover:scale-105 active:scale-95">
             {t.cta_btn}
           </button>
        </div>
      </div>
    </div>
  );
};
