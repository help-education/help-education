
import React from 'react';
import { 
  ArrowRight, 
  CheckCircle, 
  Terminal, 
  Award,
  Globe,
  Briefcase
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { DynamicProgramList } from '@/components/website/DynamicProgramList';

interface ComputingFacultyViewProps {
  onNavigate?: (path: string[]) => void;
}

export const ComputingFacultyView: React.FC<ComputingFacultyViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Faculty of Computing and Digital Technology',
      title: '计算与数字技术学院',
      subtitle: <>赋能数字未来，<br className="md:hidden"/>成为<span className="text-cyan-400 font-bold">工业 4.0</span> 时代的架构师。</>,
      btn_consult: '预约入学咨询',
      btn_explore: '探索热门专业',
      pdti_badge: 'Premier Digital Tech',
      pdti_title: 'MDEC PDTI 认证',
      pdti_main_title: '马来西亚首选数字技术机构 (PDTI)',
      pdti_desc: '精英大学荣获马来西亚数字经济公司 (MDEC) 颁发的 <strong>Premier Digital Tech Institution (PDTI)</strong> 认证。这一殊荣仅授予在数字技术教育领域表现最卓越的少数顶尖高校，标志着我们的课程质量、师资力量及毕业生就业率均达到国家级最高标准。',
      pdti_points: ['96%+ 毕业生就业率', '行业导向课程设计', '顶尖科技巨头合作伙伴', '丰富的奖学金机会'],
      partner_badge: 'Strategic Partnerships',
      partner_title: '与科技巨头同行',
      partner_desc: '通过嵌入式课程与联合认证，让学生在校期间即可掌握行业主流技术栈。',
      part_aws_d: '提供云计算基础架构课程。学生可备考 AWS Certified Cloud Practitioner 等高含金量证书。',
      part_sas_d: '数据分析专业的学生毕业时可获得 SAS 联合专业证书，证明其在高级数据分析领域的实战能力。',
      part_ora_d: '深入学习数据库设计、SQL 与 Java 编程，为企业级应用开发打下坚实基础。',

      inno_title: '创新实践与学生活动',
      inno_1_t: 'Makerspace 创客空间', inno_1_d: '一个开放的协作实验室，配备 3D 打印机、IoT 开发板与高性能工作站，鼓励学生将创意转化为原型。',
      inno_2_t: '黑客松与竞赛常胜军', inno_2_d: '我们的学生经常在 NASA Space Apps Challenge, Datathon 及各类编程马拉松中斩获大奖，实战能力备受业界认可。',
      inno_3_t: '全球学分转移', inno_3_d: '除本校学位外，我们提供极其灵活的 2+1 或 1+2 方案，可转移至澳大利亚昆士兰大学 (UQ)、北京交通大学、爱尔兰都柏林大学等。',
      cta_title: '准备好编写你的未来代码了吗？',
      cta_desc: '加入精英大学计算与数字技术学院，与未来的技术领袖并肩同行。',
      cta_btn1: '立即申请',
      cta_btn2: '入学要求'
    },
    en: {
      badge: 'Faculty of Computing and Digital Technology',
      title: 'Faculty of Computing & Digital Technology',
      subtitle: <>Empowering the digital future,<br className="md:hidden"/>becoming architects of <span className="text-cyan-400 font-bold">Industry 4.0</span>.</>,
      btn_consult: 'Book Consultation',
      btn_explore: 'Explore Programmes',
      pdti_badge: 'Premier Digital Tech',
      pdti_title: 'MDEC PDTI',
      pdti_main_title: 'Premier Digital Tech Institution (PDTI)',
      pdti_desc: 'HELP University is awarded the <strong>Premier Digital Tech Institution (PDTI)</strong> status by MDEC. This prestigious recognition is only granted to top-tier institutions delivering first-class theoretical and practical training in digital technology.',
      pdti_points: ['96%+ Graduate Employability', 'Industry-Relevant Curriculum', 'Top Tech Partners', 'Abundant Scholarships'],
      partner_badge: 'Strategic Partnerships',
      partner_title: 'Partnering with Tech Giants',
      partner_desc: 'Through embedded curriculum and joint certifications, students master industry-standard tech stacks while studying.',
      part_aws_d: 'Offers cloud computing foundation courses. Students can prepare for AWS Certified Cloud Practitioner exams.',
      part_sas_d: 'Data Analytics students graduate with a SAS Joint Certificate, proving their expertise in advanced analytics.',
      part_ora_d: 'Deep dive into database design, SQL, and Java programming, building a solid foundation for enterprise app development.',

      inno_title: 'Innovation & Student Life',
      inno_1_t: 'Makerspace', inno_1_d: 'An open collaboration lab equipped with 3D printers, IoT boards, and high-performance workstations for prototyping ideas.',
      inno_2_t: 'Hackathon Winners', inno_2_d: 'Our students frequently win awards at NASA Space Apps Challenge, Datathons, and coding marathons.',
      inno_3_t: 'Global Credit Transfer', inno_3_d: 'Flexible 2+1 or 1+2 options transferring to University of Queensland (UQ), Beijing Jiaotong, UCD Dublin, etc.',
      cta_title: 'Ready to Code Your Future?',
      cta_desc: 'Join the Faculty of Computing & Digital Technology and walk alongside future tech leaders.',
      cta_btn1: 'Apply Now',
      cta_btn2: 'Entry Requirements'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section - Tech & Futuristic */}
      <div className="relative h-[500px] md:h-[650px] flex items-center justify-center overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/academy/Fac_computer.webp" 
            alt="Coding and Tech" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-blue-900/20"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-cyan-500/30">
            <Terminal className="w-3 h-3 mr-2" />
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-cyan-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-cyan-600 transition-all shadow-xl shadow-cyan-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_consult} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('programmes')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-slate-800/50 backdrop-blur-md border border-slate-600 text-white px-8 py-4 rounded-full font-bold hover:bg-slate-700 transition-all flex items-center justify-center"
            >
              {t.btn_explore}
            </button>
          </div>
        </div>
      </div>

      {/* 2. PDTI Status & Intro */}
      <div className="bg-slate-50 py-16 border-b border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
               <div className="w-full md:w-1/3">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg group h-64 md:h-80">
                     <img 
                       src="https://images.help-education.com/helppage/academy/pdti.jpg" 
                       alt="Digital Tech Excellence" 
                       className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/90 to-transparent flex items-end p-6">
                        <div className="text-white">
                           <p className="text-xs font-bold uppercase tracking-wider mb-1 text-cyan-300">{t.pdti_badge}</p>
                           <p className="text-xl font-bold leading-tight">{t.pdti_title}</p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="w-full md:w-2/3">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 flex items-center">
                     <Award className="w-8 h-8 text-cyan-600 mr-3"/>
                     {t.pdti_main_title}
                  </h2>
                  <div className="w-16 h-1 bg-cyan-500 mb-6 rounded-full"></div>
                  <p className="text-slate-600 leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: t.pdti_desc }} />
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {t.pdti_points.map((point, i) => (
                        <li key={i} className="flex items-center text-sm font-bold text-slate-700 bg-slate-50 p-3 rounded-lg">
                           <CheckCircle className="w-5 h-5 text-cyan-500 mr-3"/> {point}
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Industry Partners (Tech Giants) */}
      <div className="py-20 max-w-7xl mx-auto px-4">
         <div className="text-center mb-16">
            <span className="text-cyan-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.partner_badge}</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.partner_title}</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
               {t.partner_desc}
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-orange-200 transition-all group text-center">
               <div className="h-16 flex items-center justify-center mb-6">
                  {/* AWS Logo Placeholder - Text for stability */}
                  <span className="text-3xl font-black text-slate-800">aws <span className="font-light text-slate-500 text-lg">Academy</span></span>
               </div>
               <h3 className="font-bold text-lg text-slate-900 mb-3">AWS Academy</h3>
               <p className="text-sm text-slate-500 leading-relaxed">
                  {t.part_aws_d}
               </p>
            </div>

            <div className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group text-center">
               <div className="h-16 flex items-center justify-center mb-6">
                  <span className="text-3xl font-black text-blue-800">SAS</span>
               </div>
               <h3 className="font-bold text-lg text-slate-900 mb-3">SAS Joint Certificate</h3>
               <p className="text-sm text-slate-500 leading-relaxed">
                  {t.part_sas_d}
               </p>
            </div>

            <div className="bg-white border border-slate-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:border-red-200 transition-all group text-center">
               <div className="h-16 flex items-center justify-center mb-6">
                  <span className="text-3xl font-black text-red-700">ORACLE <span className="font-light text-slate-500 text-lg">Academy</span></span>
               </div>
               <h3 className="font-bold text-lg text-slate-900 mb-3">Oracle Academy</h3>
               <p className="text-sm text-slate-500 leading-relaxed">
                  {t.part_ora_d}
               </p>
            </div>
         </div>
      </div>

      {/* 4. Programmes List - Dynamic from CMS */}
      <DynamicProgramList
        faculty="computing"
        tabs={[
          { key: 'degree', labelZh: '本科学位 (Degree)', labelEn: 'Degree' },
          { key: 'diploma', labelZh: '文凭课程 (Diploma)', labelEn: 'Diploma' },
        ]}
        titleZh="前沿课程体系"
        titleEn="Cutting-Edge Curriculum"
        descZh="涵盖数据科学、人工智能、网络安全等热门领域，紧跟技术迭代步伐。"
        descEn="Covering Data Science, AI, Cybersecurity, and more, keeping pace with technological iterations."
      />

      {/* 5. Innovation & Student Life */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">{t.inno_title}</h2>
         <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
               <div className="space-y-8">
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 text-slate-700">
                        <Briefcase className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="font-bold text-xl text-slate-900 mb-2">{t.inno_1_t}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           {t.inno_1_d}
                        </p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 text-slate-700">
                        <Award className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="font-bold text-xl text-slate-900 mb-2">{t.inno_2_t}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           {t.inno_2_d}
                        </p>
                     </div>
                  </div>
                  <div className="flex gap-4">
                     <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0 text-slate-700">
                        <Globe className="w-6 h-6"/>
                     </div>
                     <div>
                        <h4 className="font-bold text-xl text-slate-900 mb-2">{t.inno_3_t}</h4>
                        <p className="text-slate-600 text-sm leading-relaxed">
                           {t.inno_3_d}
                        </p>
                     </div>
                  </div>
               </div>
            </div>
            <div className="relative">
               <div className="absolute inset-0 bg-cyan-100 rounded-3xl transform rotate-3"></div>
               <img src="https://images.help-education.com/helppage/academy/computer_achieve.webp" className="relative rounded-3xl shadow-xl border-4 border-white" alt="Students Collaboration"/>
            </div>
         </div>
      </div>

      {/* 6. CTA */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 py-16 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-8 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-all">
                  {t.cta_btn1}
               </button>
               <button onClick={() => navigate(['admissions'])} className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-cyan-700 transition-all">
                  {t.cta_btn2}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
