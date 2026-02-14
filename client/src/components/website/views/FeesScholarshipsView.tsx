
import React, { useState } from 'react';
import { 
  DollarSign, 
  Award, 
  TrendingUp, 
  Users, 
  FileText, 
  CheckCircle, 
  ArrowRight, 
  HelpCircle,
  Download,
  Calculator,
  BookOpen,
  Zap
} from 'lucide-react';

interface FeesScholarshipsViewProps {
  onNavigate?: (path: string[]) => void;
}

export const FeesScholarshipsView: React.FC<FeesScholarshipsViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'scholarships' | 'fees'>('scholarships');

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[550px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1920" 
            alt="Financial Planning" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-amber-900/30"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diamond-upholstery.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-amber-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            Study Awards & Financial Aid
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            学费与奖助学金
          </h1>
          <p className="text-lg md:text-2xl text-amber-100 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            我们致力于提供高性价比的优质教育，<br className="hidden md:block"/>并通过慷慨的奖学金计划，嘉奖每一份卓越与努力。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setActiveTab('scholarships')}
              className={`px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center ${activeTab === 'scholarships' ? 'bg-amber-500 text-white shadow-xl transform scale-105' : 'bg-white/10 text-white border border-white/30 hover:bg-white/20'}`}
            >
               <Award className="mr-2 w-5 h-5"/> 奖学金计划
            </button>
            <button 
              onClick={() => setActiveTab('fees')}
              className={`px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center ${activeTab === 'fees' ? 'bg-amber-500 text-white shadow-xl transform scale-105' : 'bg-white/10 text-white border border-white/30 hover:bg-white/20'}`}
            >
               <Calculator className="mr-2 w-5 h-5"/> 学费概览
            </button>
          </div>
        </div>
      </div>

      {/* 2. Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        
        {/* TAB: SCHOLARSHIPS */}
        {activeTab === 'scholarships' && (
          <div className="animate-fade-in space-y-16">
             <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">精英大学奖学金体系</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                   精英大学提供多种类型的奖学金，以表彰在学术、领导力及体育方面表现优异的学生。我们将根据您的申请材料进行综合评估。
                </p>
             </div>

             <div className="grid md:grid-cols-2 gap-8">
                {/* Merit Award */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-amber-500 hover:-translate-y-2 transition-transform duration-300">
                   <div className="flex items-center mb-6">
                      <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mr-4 text-amber-600">
                         <Award className="w-8 h-8"/>
                      </div>
                      <div>
                         <h3 className="text-2xl font-bold text-slate-900">学术卓越奖学金</h3>
                         <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">HELP Merit Award</p>
                      </div>
                   </div>
                   <p className="text-slate-600 mb-6 leading-relaxed">
                      颁发给入学成绩优异的学生。根据您在 SPM, STPM, UEC, O-Levels 或 A-Levels 等考试中的成绩等级（如 A/A- 的数量），提供不同比例的学费减免。
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 最高可获 100% 第一年学费减免
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 适用于预科及本科课程
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 需维持一定的 GPA 以续领
                      </li>
                   </ul>
                   <button onClick={() => navigate(['contact'])} className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-amber-500 hover:text-white transition-colors">
                      咨询具体成绩要求
                   </button>
                </div>

                {/* SAS Award */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-blue-500 hover:-translate-y-2 transition-transform duration-300">
                   <div className="flex items-center mb-6">
                      <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mr-4 text-blue-600">
                         <Users className="w-8 h-8"/>
                      </div>
                      <div>
                         <h3 className="text-2xl font-bold text-slate-900">杰出领袖奖学金 (SAS)</h3>
                         <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">School Achiever Scholarship</p>
                      </div>
                   </div>
                   <p className="text-slate-600 mb-6 leading-relaxed">
                      专为具有卓越领导潜质的学生设立。如果您在高中时期担任过学生会主席、社团负责人或组织过大型活动，此奖学金将助您一臂之力。
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> 需通过面试评估
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> 需提交课外活动证明/推荐信
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-blue-500 mr-2"/> 培养未来的行业领袖
                      </li>
                   </ul>
                   <button onClick={() => navigate(['contact'])} className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-blue-600 hover:text-white transition-colors">
                      了解申请细节
                   </button>
                </div>

                {/* Sports Award */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-emerald-500 hover:-translate-y-2 transition-transform duration-300">
                   <div className="flex items-center mb-6">
                      <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mr-4 text-emerald-600">
                         <Zap className="w-8 h-8"/>
                      </div>
                      <div>
                         <h3 className="text-2xl font-bold text-slate-900">体育特长奖学金</h3>
                         <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Sports Scholarship</p>
                      </div>
                   </div>
                   <p className="text-slate-600 mb-6 leading-relaxed">
                      奖励在国家级或州级体育赛事中取得优异成绩的运动员。精英大学支持学生在追求学术的同时，继续发展体育特长。
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> 代表国家/州出赛记录
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> 需承诺代表学校参加比赛
                      </li>
                   </ul>
                </div>

                {/* Financial Aid */}
                <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-purple-500 hover:-translate-y-2 transition-transform duration-300">
                   <div className="flex items-center mb-6">
                      <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mr-4 text-purple-600">
                         <TrendingUp className="w-8 h-8"/>
                      </div>
                      <div>
                         <h3 className="text-2xl font-bold text-slate-900">特别助学金/优惠</h3>
                         <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Bursaries & Discounts</p>
                      </div>
                   </div>
                   <p className="text-slate-600 mb-6 leading-relaxed">
                      我们也为校友及现有学生的家庭成员提供学费回馈。
                   </p>
                   <ul className="space-y-3 mb-8">
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-purple-500 mr-2"/> 兄弟姐妹优惠 (Sibling Discount)
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-purple-500 mr-2"/> 校友进修助学金 (Alumni Bursary)
                      </li>
                      <li className="flex items-center text-sm text-slate-700 font-medium">
                         <CheckCircle className="w-4 h-4 text-purple-500 mr-2"/> 升学衔接优惠 (Foundation to Degree)
                      </li>
                   </ul>
                </div>
             </div>

             {/* Application Steps */}
             <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">如何申请奖学金？</h3>
                <div className="grid md:grid-cols-4 gap-8 relative">
                   {/* Line */}
                   <div className="hidden md:block absolute top-6 left-0 w-full h-0.5 bg-slate-200 -z-10"></div>
                   
                   {[
                      { step: 1, text: '提交入学申请，获得录取通知书 (Offer Letter)。' },
                      { step: 2, text: '填写《奖学金申请表》并附上相关证明材料。' },
                      { step: 3, text: '奖学金委员会审核 (部分需面试)。' },
                      { step: 4, text: '获得批准函，签署接受并缴纳注册费。' }
                   ].map((s) => (
                      <div key={s.step} className="text-center bg-slate-50">
                         <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 border-4 border-white shadow-md">
                            {s.step}
                         </div>
                         <p className="text-sm font-medium text-slate-700 leading-relaxed px-2">{s.text}</p>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* TAB: FEES */}
        {activeTab === 'fees' && (
          <div className="animate-fade-in space-y-12">
             <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">高性价比的国际教育</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                   马来西亚以相对低廉的生活成本和学费，提供英美澳等同等质量的教育资源。以下费用仅供参考，具体以官方最新发布的学费单为准。
                </p>
             </div>

             {/* Fee Table Cards */}
             <div className="grid md:grid-cols-3 gap-8">
                {/* Foundation */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-slate-400 hover:shadow-xl transition-all">
                   <div className="text-center mb-6">
                      <div className="inline-block p-3 bg-slate-100 rounded-xl mb-4 text-slate-600">
                         <BookOpen className="w-8 h-8"/>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">大学预科</h3>
                      <p className="text-sm text-slate-500">Foundation (1年)</p>
                   </div>
                   <div className="text-center py-6 border-y border-slate-100">
                      <p className="text-xs text-slate-400 uppercase font-bold mb-1">预估总学费</p>
                      <div className="text-3xl font-black text-slate-800">
                         RM 25,000 <span className="text-sm font-medium text-slate-400">起</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">约 ¥38,000 人民币</p>
                   </div>
                   <ul className="mt-6 space-y-3 text-sm text-slate-600">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> 文理科同价</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> 含教材费</li>
                   </ul>
                </div>

                {/* Degree */}
                <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-amber-500 transform md:-translate-y-4 hover:shadow-2xl transition-all relative">
                   <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">MOST POPULAR</div>
                   <div className="text-center mb-6">
                      <div className="inline-block p-3 bg-amber-100 rounded-xl mb-4 text-amber-600">
                         <Award className="w-8 h-8"/>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">本科学位</h3>
                      <p className="text-sm text-slate-500">Bachelor Degree (3年)</p>
                   </div>
                   <div className="text-center py-6 border-y border-slate-100">
                      <p className="text-xs text-slate-400 uppercase font-bold mb-1">预估总学费 (3年合计)</p>
                      <div className="text-3xl font-black text-slate-800">
                         RM 65,000 <span className="text-sm font-medium text-slate-400">起</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">约 ¥100,000 人民币</p>
                   </div>
                   <ul className="mt-6 space-y-3 text-sm text-slate-600">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 平均每年仅约 ¥3.3万</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 商科/IT/心理学热门专业</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-amber-500 mr-2"/> 费用约为英美留学 1/4</li>
                   </ul>
                </div>

                {/* Postgraduate */}
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-slate-800 hover:shadow-xl transition-all">
                   <div className="text-center mb-6">
                      <div className="inline-block p-3 bg-slate-100 rounded-xl mb-4 text-slate-800">
                         <Users className="w-8 h-8"/>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">硕士学位</h3>
                      <p className="text-sm text-slate-500">Masters (1-2年)</p>
                   </div>
                   <div className="text-center py-6 border-y border-slate-100">
                      <p className="text-xs text-slate-400 uppercase font-bold mb-1">预估总学费</p>
                      <div className="text-3xl font-black text-slate-800">
                         RM 35,000 <span className="text-sm font-medium text-slate-400">起</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">约 ¥53,000 人民币</p>
                   </div>
                   <ul className="mt-6 space-y-3 text-sm text-slate-600">
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> MBA / 管理学硕士</li>
                      <li className="flex items-center"><CheckCircle className="w-4 h-4 text-emerald-500 mr-2"/> 周末课程或模块化授课</li>
                   </ul>
                </div>
             </div>

             {/* Disclaimer */}
             <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start">
                   <HelpCircle className="w-6 h-6 text-amber-600 mr-4 mt-1 flex-shrink-0"/>
                   <div>
                      <h4 className="font-bold text-amber-900 text-sm">学费说明</h4>
                      <p className="text-xs text-amber-800 mt-1 leading-relaxed">
                         * 上述费用仅供参考，不包含签证费、住宿费及生活费。具体学费因专业不同而异。学校保留每年微调学费的权利。
                         <br/>* 汇率参考：1 马币 (RM) ≈ 1.54 人民币 (CNY)。
                      </p>
                   </div>
                </div>
                <button className="bg-amber-600 text-white px-6 py-3 rounded-lg font-bold text-sm hover:bg-amber-700 transition-all flex items-center whitespace-nowrap shadow-md">
                   <Download className="w-4 h-4 mr-2"/> 下载完整费用表 (PDF)
                </button>
             </div>
          </div>
        )}

        {/* 3. FAQ */}
        <div className="mt-20 border-t border-slate-200 pt-16">
           <h2 className="text-2xl font-bold text-center mb-10 text-slate-900">常见财务问题</h2>
           <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-md transition-all">
                 <h4 className="font-bold text-slate-800 mb-2 flex items-center"><DollarSign className="w-4 h-4 mr-2 text-amber-500"/> 学费可以分期付款吗？</h4>
                 <p className="text-sm text-slate-600">
                    可以。通常学费是按学期缴纳的（每年2-3个学期）。部分研究生课程支持按模块灵活缴费。
                 </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-md transition-all">
                 <h4 className="font-bold text-slate-800 mb-2 flex items-center"><FileText className="w-4 h-4 mr-2 text-amber-500"/> 何时缴纳第一笔费用？</h4>
                 <p className="text-sm text-slate-600">
                    在收到录取通知书 (Offer Letter) 后，需先缴纳申请费及签证处理费。首学期学费通常在抵达学校注册时或之前缴纳。
                 </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-md transition-all">
                 <h4 className="font-bold text-slate-800 mb-2 flex items-center"><Users className="w-4 h-4 mr-2 text-amber-500"/> 生活费大概多少？</h4>
                 <p className="text-sm text-slate-600">
                    马来西亚生活成本较低。吉隆坡留学生平均生活费（含食宿）约为 RM 1,500 - RM 2,500 /月，丰俭由人。
                 </p>
              </div>
              <div className="bg-slate-50 p-6 rounded-xl hover:shadow-md transition-all">
                 <h4 className="font-bold text-slate-800 mb-2 flex items-center"><TrendingUp className="w-4 h-4 mr-2 text-amber-500"/> 有打工机会吗？</h4>
                 <p className="text-sm text-slate-600">
                    持有学生签的国际学生在假期期间可以兼职（需申请许可，每周不超过20小时），但我们建议学生以学业为重。
                 </p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};
