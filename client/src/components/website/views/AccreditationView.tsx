
import React from 'react';
import { Star, Award, CheckCircle, Globe, Briefcase, Trophy, Medal, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

export const AccreditationView: React.FC = () => {
  const { language } = useLanguage();

  const t = {
    zh: {
      badge: 'World-Class Recognition',
      title: '权威认证与荣誉',
      subtitle: <>从国家级教育评定到国际顶尖专业认证，<br/>精英大学始终保持卓越标准，为学生提供受全球认可的优质教育。</>,
      qs_title: 'QS 世界大学评测',
      qs_desc: <><strong>东南亚首家</strong>在9项类别中均获得5星评级的大学。</>,
      setara_title: '大马高教部最高荣誉',
      setara_desc: <>被马来西亚高等教育部评定为 <strong>"BERDAYA SAING" (Competitive)</strong> 顶级类别。</>,
      setara_note: '同时也包括 MyQUEST 2022 学院评级',
      talent_title: '雇主首选大学',
      talent_desc: <>荣获 <strong>6星级高就业力大学</strong> 评级。</>,
      talent_badge: '100% 由知名毕业生雇主投票选出',
      gov_title: '中马两国政府双重认证',
      gov_cn_t: '中国教育部认可',
      gov_cn_d: '精英大学 (HELP University) 是中国教育部涉外监管网（JSJ）推荐院校，学位受中国教育部留学服务中心认证。',
      gov_my_t: 'MQA 全面认证',
      gov_my_d: '所有课程均获得马来西亚学术资格鉴定机构 (MQA) 的全面认证 (Full Accreditation)。',
      rank_asia: '亚洲大学排名',
      rank_no1: '亚洲第一',
      rank_desc: '2021年QS亚洲大学排名：出国交换生指标荣获',
      prof_title: '行业导向的',
      prof_hl: '顶尖教学与认证',
      prof_desc: '精英大学是新加坡和中国招聘会中备受认可的大学之一，我们的毕业生在就业市场上极具竞争力。',
      acc_check: '会计专业核心优势',
      acc_list: [
        '获得 ACCA、ICAEW、CPA Australia、MIA、ISCA 等全球认证。',
        '最多可豁免 ACCA 9门科目（F1-F9），直通战略专业阶段。',
        '纳入 ACCA Accelerate Programme，在校期间即可开始考取专业资格。'
      ],
      partner_title: '部分合作高校',
      partner_desc: '通过双联课程（Twinning）或学分转移（Credit Transfer），学生可前往全球顶尖学府深造。',
      uk: '英国合作院校 (部分)',
      aus: '澳大利亚合作院校 (部分)'
    },
    en: {
      badge: 'World-Class Recognition',
      title: 'Accreditation & Awards',
      subtitle: <>From national ratings to top-tier international professional accreditations,<br/>HELP University maintains standards of excellence to provide globally recognized education.</>,
      qs_title: 'QS Star Rating',
      qs_desc: <>The <strong>First in SE Asia</strong> to be awarded 5 Stars in 9 categories of the QS Star Rating System.</>,
      setara_title: 'MoHE Highest Rating',
      setara_desc: <>Rated as <strong>"BERDAYA SAING" (Competitive)</strong>, the highest category by the Ministry of Higher Education Malaysia.</>,
      setara_note: 'Also includes MyQUEST 2022 College Rating',
      talent_title: 'Employers’ Choice',
      talent_desc: <>Awarded the <strong>6-Star Employability Rating</strong>.</>,
      talent_badge: 'Voted 100% by Leading Graduate Employers',
      gov_title: 'Dual Government Recognition',
      gov_cn_t: 'Recognized by MoE China',
      gov_cn_d: 'HELP University is recommended by the JSJ (Ministry of Education China) and degrees are verified by CSCSE.',
      gov_my_t: 'Full MQA Accreditation',
      gov_my_d: 'All programmes are fully accredited by the Malaysian Qualifications Agency (MQA).',
      rank_asia: 'Asia University Rankings',
      rank_no1: 'No.1 in Asia',
      rank_desc: 'QS Asia University Rankings 2021: Outbound Exchange Indicator',
      prof_title: 'Industry Driven',
      prof_hl: 'Top Accreditation',
      prof_desc: 'HELP University is highly recognized in career fairs across Singapore and China. Our graduates are competitive in the global job market.',
      acc_check: 'Accounting Key Advantages',
      acc_list: [
        'Recognized by ACCA, ICAEW, CPA Australia, MIA, ISCA, etc.',
        'Max 9-paper exemption for ACCA (F1-F9), fast-track to Strategic Professional level.',
        'Part of the ACCA Accelerate Programme, start professional papers while studying degree.'
      ],
      partner_title: 'Partner Universities',
      partner_desc: 'Through Twinning or Credit Transfer pathways, students can progress to top universities worldwide.',
      uk: 'UK Partners (Selected)',
      aus: 'Australia Partners (Selected)'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20">
      
      {/* 1. Hero / Awards Overview */}
      <div className="bg-slate-900 pt-24 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-help-red/20 blur-[100px] rounded-full"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <span className="inline-block py-1 px-4 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            {t.badge}
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-8 tracking-tight">
            {t.title}
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-light mb-16">
            {t.subtitle}
          </p>

          {/* Core Awards Grid - Floating */}
          <div className="grid md:grid-cols-3 gap-6 text-left">
             {/* QS Stars */}
             <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-help-gold/10 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                   <div className="flex items-center space-x-1 mb-4">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 fill-help-gold text-help-gold" />)}
                   </div>
                   <h3 className="text-xl font-bold text-help-dark mb-2">{t.qs_title}</h3>
                   <div className="h-1 w-12 bg-help-gold mb-4"></div>
                   <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {t.qs_desc}
                   </p>
                   <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{language === 'zh' ? '教学质量' : 'Teaching'}</span>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{language === 'zh' ? '国际化' : 'International'}</span>
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded">{language === 'zh' ? '就业能力' : 'Employability'}</span>
                   </div>
                </div>
             </div>

             {/* SETARA / MyQUEST */}
             <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-help-red/10 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                   <div className="flex items-center space-x-2 mb-4 text-help-red">
                      <Award className="w-8 h-8" />
                      <span className="font-black text-lg">SETARA</span>
                   </div>
                   <h3 className="text-xl font-bold text-help-dark mb-2">{t.setara_title}</h3>
                   <div className="h-1 w-12 bg-help-red mb-4"></div>
                   <p className="text-slate-600 text-sm leading-relaxed">
                      {t.setara_desc}
                   </p>
                   <p className="text-xs text-slate-400 mt-4 pt-4 border-t border-slate-100">
                      {t.setara_note}
                   </p>
                </div>
             </div>

             {/* Talentbank */}
             <div className="bg-white rounded-2xl p-8 shadow-2xl transform hover:-translate-y-2 transition-all duration-300 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-10 -mt-10 group-hover:scale-110 transition-transform"></div>
                <div className="relative z-10">
                   <div className="flex items-center space-x-2 mb-4 text-blue-600">
                      <Trophy className="w-8 h-8" />
                      <span className="font-black text-lg">Talentbank</span>
                   </div>
                   <h3 className="text-xl font-bold text-help-dark mb-2">{t.talent_title}</h3>
                   <div className="h-1 w-12 bg-blue-600 mb-4"></div>
                   <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {t.talent_desc}
                   </p>
                   <div className="bg-blue-50 text-blue-800 text-xs font-bold p-3 rounded-lg leading-tight">
                      {t.talent_badge}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 2. Government Recognition */}
      <div className="max-w-7xl mx-auto px-4 mt-20 md:mt-32 mb-20">
         <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div>
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-help-dark mb-6">{t.gov_title}</h2>
                  <div className="space-y-6">
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-help-red flex-shrink-0">
                           <Globe className="w-6 h-6"/>
                        </div>
                        <div>
                           <h4 className="font-bold text-lg text-gray-800">{t.gov_cn_t}</h4>
                           <p className="text-slate-600 text-sm mt-1">
                              {t.gov_cn_d}
                           </p>
                        </div>
                     </div>
                     <div className="flex gap-4">
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-help-red flex-shrink-0">
                           <ShieldCheck className="w-6 h-6"/>
                        </div>
                        <div>
                           <h4 className="font-bold text-lg text-gray-800">{t.gov_my_t}</h4>
                           <p className="text-slate-600 text-sm mt-1">
                              {t.gov_my_d}
                           </p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                  <span className="text-6xl md:text-8xl font-serif font-bold text-help-red/10 mb-4">#1</span>
                  <p className="font-serif text-xl font-bold text-help-dark mb-2">{t.rank_asia}</p>
                  <p className="text-slate-500 text-sm">{t.rank_desc}</p>
                  <p className="text-help-red font-bold text-lg mt-1">{t.rank_no1}</p>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Professional Accreditation (Accounting Focus) */}
      <div className="relative py-20 text-white overflow-hidden">
         <div className="absolute inset-0">
            <img src="https://images.help-education.com/helppage/home/ELM_Campus.webp" className="w-full h-full object-cover" alt="Professional Accreditation"/>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/60"></div>
         </div>
         
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
               <div className="md:w-1/2">
                  <div className="inline-flex items-center space-x-2 text-help-gold font-bold mb-4">
                     <Medal className="w-5 h-5" />
                     <span className="uppercase tracking-widest text-sm">Industry Driven</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 leading-tight">
                     {t.prof_title}<br/><span className="text-help-red">{t.prof_hl}</span>
                  </h2>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8">
                     {t.prof_desc}
                  </p>
                  
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 backdrop-blur-sm">
                     <h4 className="font-bold text-white text-lg mb-3 flex items-center">
                        <CheckCircle className="w-5 h-5 text-help-gold mr-3"/>
                        {t.acc_check}
                     </h4>
                     <ul className="space-y-3 text-slate-300 text-sm">
                        {t.acc_list.map((item, i) => (
                           <li key={i} className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-help-gold rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              <span>{item}</span>
                           </li>
                        ))}
                     </ul>
                  </div>
               </div>

               <div className="md:w-1/2 grid grid-cols-2 gap-4 content-center">
                  {[
                     { name: 'ACCA', desc: 'Global Accounting Body', sub: language === 'zh' ? '9门顶格豁免' : '9 Papers Exemption', color: 'bg-red-600' },
                     { name: 'CPA Australia', desc: 'Australian Accounting Body', color: 'bg-blue-900' },
                     { name: 'ICAEW', desc: 'Institute of Chartered Accountants', color: 'bg-red-700' },
                     { name: 'ISCA', desc: 'Institute of Singapore Chartered Accountants', sub: language === 'zh' ? '5门顶格豁免' : '5 Papers Exemption', color: 'bg-blue-600' },
                     { name: 'CFA Institute', desc: 'Chartered Financial Analyst', color: 'bg-indigo-600' },
                     { name: 'MIA', desc: 'Malaysian Institute of Accountants', color: 'bg-teal-700' },
                  ].map((org, i) => (
                     <div key={i} className="bg-white rounded-xl p-6 flex flex-col justify-center items-center text-center shadow-lg group hover:-translate-y-1 transition-transform duration-300">
                        <div className={`w-full h-2 rounded-full mb-4 ${org.color} opacity-80`}></div>
                        <h4 className="font-black text-xl text-gray-800 mb-1">{org.name}</h4>
                        <p className="text-xs text-gray-500 font-medium">{org.desc}</p>
                        {org.sub && <span className="mt-2 text-[10px] font-bold text-white bg-help-red px-2 py-0.5 rounded">{org.sub}</span>}
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* 4. Global Partners */}
      <div className="max-w-7xl mx-auto px-4 py-20">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark mb-4">{t.partner_title}</h2>
            <div className="w-20 h-1.5 bg-help-red mx-auto mb-6"></div>
            <p className="text-slate-500 max-w-2xl mx-auto">
               {t.partner_desc}
            </p>
         </div>

         {/* UK Partners */}
         <div className="mb-16">
            <div className="flex items-center mb-8">
               <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-800 font-bold text-xs">UK</div>
               <h3 className="text-2xl font-bold text-help-dark">{t.uk}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
               {[
                  { cn: '布里斯托大学', en: 'University of Bristol' },
                  { cn: '利兹大学', en: 'University of Leeds' },
                  { cn: '谢菲尔德大学', en: 'University of Sheffield' },
                  { cn: '卡迪夫大学', en: 'Cardiff University' },
                  { cn: '利物浦大学', en: 'University of Liverpool' },
                  { cn: '曼彻斯特大学', en: 'University of Manchester' },
                  { cn: '贝尔法斯特女王大学', en: 'Queen’s University Belfast' },
                  { cn: '萨塞克斯大学', en: 'University of Sussex' },
                  { cn: '赫特福德大学', en: 'University of Hertfordshire' },
                  { cn: '西英格兰大学', en: 'UWE Bristol' },
                  { cn: '阿伯里斯特威斯大学', en: 'Aberystwyth University' },
                  { cn: '考文垂大学', en: 'Coventry University' }
               ].map((uni, i) => (
                  <div key={i} className="bg-white border border-slate-100 p-4 rounded-xl flex flex-col items-center justify-center text-center h-24 shadow-sm hover:shadow-md hover:border-help-red/30 transition-all">
                     <span className="font-bold text-slate-800 text-sm mb-1">{language === 'zh' ? uni.cn : uni.en}</span>
                     {language === 'zh' && <span className="text-xs text-slate-500">{uni.en}</span>}
                  </div>
               ))}
            </div>
         </div>

         {/* Australia Partners */}
         <div>
            <div className="flex items-center mb-8">
               <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mr-3 text-amber-800 font-bold text-xs">AUS</div>
               <h3 className="text-2xl font-bold text-help-dark">{t.aus}</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
               {[
                  { cn: '昆士兰大学', en: 'The University of Queensland' },
                  { cn: '新南威尔士大学', en: 'UNSW Sydney' },
                  { cn: '澳大利亚国立大学', en: 'Australian National University' },
                  { cn: '南澳大学', en: 'University of South Australia' },
                  { cn: '悉尼科技大学', en: 'UTS' },
                  { cn: '麦考瑞大学', en: 'Macquarie University' },
                  { cn: '格里菲斯大学', en: 'Griffith University' },
                  { cn: '昆士兰科技大学', en: 'QUT' },
                  { cn: '斯威本科技大学', en: 'Swinburne University' },
                  { cn: '卧龙岗大学', en: 'University of Wollongong' },
                  { cn: '塔斯马尼亚大学', en: 'University of Tasmania' },
                  { cn: '迪肯大学', en: 'Deakin University' },
                  { cn: '埃迪斯科文大学', en: 'Edith Cowan University' }
               ].map((uni, i) => (
                  <div key={i} className="bg-white border border-slate-100 p-4 rounded-xl flex flex-col items-center justify-center text-center h-24 shadow-sm hover:shadow-md hover:border-help-red/30 transition-all">
                     <span className="font-bold text-slate-800 text-sm mb-1">{language === 'zh' ? uni.cn : uni.en}</span>
                     {language === 'zh' && <span className="text-xs text-slate-500">{uni.en}</span>}
                  </div>
               ))}
            </div>
         </div>
      </div>

    </div>
  );
};
