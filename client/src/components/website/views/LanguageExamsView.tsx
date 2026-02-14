
import React, { useState } from 'react';
import { 
  Languages, 
  BookOpen, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  GraduationCap, 
  ArrowRight, 
  HelpCircle, 
  Award, 
  Globe,
  Mic,
  PenTool,
  Headphones
} from 'lucide-react';

interface LanguageExamsViewProps {
  onNavigate?: (path: string[]) => void;
}

export const LanguageExamsView: React.FC<LanguageExamsViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'requirements' | 'ierp' | 'muet'>('requirements');

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1920" 
            alt="English Learning" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-teal-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            Language Proficiency & Exams
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            语言与考试
          </h1>
          <p className="text-lg md:text-2xl text-teal-100 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            在全英文的学术环境中，语言是开启知识大门的钥匙。<br/>
            我们提供灵活的语言入学方案，助您无障碍衔接专业课程。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setActiveTab('requirements')}
              className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'requirements' ? 'bg-teal-500 text-white shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               入学要求标准
            </button>
            <button 
              onClick={() => setActiveTab('ierp')}
              className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'ierp' ? 'bg-teal-500 text-white shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               IERP 语言班
            </button>
            <button 
              onClick={() => setActiveTab('muet')}
              className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'muet' ? 'bg-teal-500 text-white shadow-xl scale-105' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
               MUET 考试
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        
        {/* TAB 1: REQUIREMENTS */}
        {activeTab === 'requirements' && (
          <div className="animate-fade-in space-y-12">
             <div className="text-center max-w-3xl mx-auto mb-12">
                <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">认可的英语考试</h2>
                <p className="text-slate-600">
                   作为全英文授课的大学，我们要求国际学生在进入专业课前达到一定的英语水平。您可以提交以下任一考试的成绩单。
                </p>
             </div>

             <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center hover:shadow-lg transition-all group">
                   <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 text-help-red font-bold text-xl group-hover:bg-help-red group-hover:text-white transition-colors">
                      IELTS
                   </div>
                   <h3 className="font-bold text-lg text-slate-900 mb-2">雅思 (Academic)</h3>
                   <div className="text-sm text-slate-600 space-y-2">
                      <p>预科/文凭: <span className="font-bold text-help-red">5.0</span></p>
                      <p>本科: <span className="font-bold text-help-red">5.0 - 6.0</span></p>
                      <p>研究生: <span className="font-bold text-help-red">6.0</span></p>
                   </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center hover:shadow-lg transition-all group">
                   <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 font-bold text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      TOEFL
                   </div>
                   <h3 className="font-bold text-lg text-slate-900 mb-2">托福 (iBT)</h3>
                   <div className="text-sm text-slate-600 space-y-2">
                      <p>预科/文凭: <span className="font-bold text-blue-600">34</span></p>
                      <p>本科: <span className="font-bold text-blue-600">34 - 60</span></p>
                      <p>研究生: <span className="font-bold text-blue-600">60+</span></p>
                   </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center hover:shadow-lg transition-all group">
                   <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6 text-orange-600 font-bold text-xl group-hover:bg-orange-600 group-hover:text-white transition-colors">
                      PTE
                   </div>
                   <h3 className="font-bold text-lg text-slate-900 mb-2">PTE Academic</h3>
                   <div className="text-sm text-slate-600 space-y-2">
                      <p>预科/文凭: <span className="font-bold text-orange-600">36</span></p>
                      <p>本科: <span className="font-bold text-orange-600">36 - 50</span></p>
                      <p>研究生: <span className="font-bold text-orange-600">50+</span></p>
                   </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl text-center hover:shadow-lg transition-all group">
                   <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-600 font-bold text-xl group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      MUET
                   </div>
                   <h3 className="font-bold text-lg text-slate-900 mb-2">MUET</h3>
                   <div className="text-sm text-slate-600 space-y-2">
                      <p>预科/文凭: <span className="font-bold text-teal-600">Band 3</span></p>
                      <p>本科: <span className="font-bold text-teal-600">Band 3 - 4</span></p>
                      <p>研究生: <span className="font-bold text-teal-600">Band 4</span></p>
                   </div>
                </div>
             </div>

             <div className="bg-slate-50 border-l-4 border-slate-400 p-6 rounded-r-xl mt-8">
                <h4 className="font-bold text-slate-800 mb-2 flex items-center"><HelpCircle className="w-5 h-5 mr-2"/> 豁免条件 (Exemptions)</h4>
                <p className="text-sm text-slate-600">
                   如果您的前置学历（如高中 A-Level, IB 或本科）是完全以<strong>英语授课</strong>的，您可能申请豁免语言成绩。需提供学校出具的“全英文授课证明” (Medium of Instruction Letter) 供审核。
                </p>
             </div>
          </div>
        )}

        {/* TAB 2: IERP */}
        {activeTab === 'ierp' && (
          <div className="animate-fade-in">
             <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
                <div className="lg:w-1/2">
                   <div className="inline-block bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded mb-4">校内语言班</div>
                   <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6">IERP 英语强化课程</h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-6">
                      没有雅思成绩？不用担心。精英大学提供名为 <strong>Intensive English Programme (IERP)</strong> 的校内语言强化课程。
                   </p>
                   <p className="text-slate-600 mb-6">
                      这不仅是学英语，更是为大学学术生活做准备。课程侧重于 Academic English，包括论文写作、学术演讲及听课笔记技巧。
                   </p>
                   <div className="flex gap-4">
                      <div className="flex items-center text-sm font-bold text-slate-700">
                         <CheckCircle className="w-5 h-5 text-teal-500 mr-2"/> 小班教学
                      </div>
                      <div className="flex items-center text-sm font-bold text-slate-700">
                         <CheckCircle className="w-5 h-5 text-teal-500 mr-2"/> 每月开课
                      </div>
                      <div className="flex items-center text-sm font-bold text-slate-700">
                         <CheckCircle className="w-5 h-5 text-teal-500 mr-2"/> 校内考核
                      </div>
                   </div>
                </div>
                <div className="lg:w-1/2">
                   <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
                      <h3 className="text-xl font-bold mb-6">分级制度</h3>
                      <div className="space-y-4">
                         <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold mr-4">L1</div>
                            <div className="flex-1">
                               <h4 className="font-bold">初级 (Elementary)</h4>
                               <p className="text-xs text-slate-400">建立基础词汇与语法</p>
                            </div>
                         </div>
                         <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-teal-700 flex items-center justify-center font-bold mr-4">L3</div>
                            <div className="flex-1">
                               <h4 className="font-bold">中级 (Intermediate)</h4>
                               <p className="text-xs text-slate-400">可进行日常流畅沟通</p>
                            </div>
                         </div>
                         <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center font-bold mr-4">L5</div>
                            <div className="flex-1">
                               <h4 className="font-bold">高级 (Advanced)</h4>
                               <p className="text-xs text-slate-200">本科入学标准</p>
                            </div>
                         </div>
                         <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-help-gold text-slate-900 flex items-center justify-center font-bold mr-4">L6</div>
                            <div className="flex-1">
                               <h4 className="font-bold text-help-gold">学术精修</h4>
                               <p className="text-xs text-slate-400">研究生入学标准</p>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="bg-teal-50 rounded-2xl p-8 border border-teal-100 text-center">
                <h3 className="text-xl font-bold text-teal-900 mb-4">如何入读 IERP？</h3>
                <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-12">
                   <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-600 mb-3 shadow-sm font-bold">1</div>
                      <p className="text-sm text-teal-800">抵达学校报到</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-600 mb-3 shadow-sm font-bold">2</div>
                      <p className="text-sm text-teal-800">参加英语分级测试 (EPT)</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-600 mb-3 shadow-sm font-bold">3</div>
                      <p className="text-sm text-teal-800">根据测试结果分班</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-teal-600 mb-3 shadow-sm font-bold">4</div>
                      <p className="text-sm text-teal-800">通过最高级考核进入专业课</p>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* TAB 3: MUET */}
        {activeTab === 'muet' && (
          <div className="animate-fade-in space-y-12">
             <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
                <div className="flex items-center mb-6">
                   <Globe className="w-10 h-10 text-teal-600 mr-4"/>
                   <div>
                      <h2 className="text-2xl font-bold text-slate-900">MUET (马来西亚大学英语考试)</h2>
                      <p className="text-slate-500 text-sm">Malaysian University English Test</p>
                   </div>
                </div>
                <p className="text-slate-600 leading-relaxed mb-8">
                   MUET 是马来西亚教育部主办的英语水平测试，类似于雅思，主要用于马来西亚公立大学及部分私立大学的入学与毕业要求。部分专业（如法律、医学）可能强制要求 MUET 成绩。
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                   <div className="bg-slate-50 p-6 rounded-xl">
                      <div className="flex items-center mb-3 text-slate-800 font-bold">
                         <Headphones className="w-5 h-5 mr-2 text-teal-500"/> 听力 (Listening)
                      </div>
                      <p className="text-xs text-slate-500">满分 90 分，时长 50 分钟。</p>
                   </div>
                   <div className="bg-slate-50 p-6 rounded-xl">
                      <div className="flex items-center mb-3 text-slate-800 font-bold">
                         <Mic className="w-5 h-5 mr-2 text-teal-500"/> 口语 (Speaking)
                      </div>
                      <p className="text-xs text-slate-500">满分 90 分，小组讨论形式。</p>
                   </div>
                   <div className="bg-slate-50 p-6 rounded-xl">
                      <div className="flex items-center mb-3 text-slate-800 font-bold">
                         <PenTool className="w-5 h-5 mr-2 text-teal-500"/> 读写 (Reading & Writing)
                      </div>
                      <p className="text-xs text-slate-500">阅读 90 分，写作 90 分。</p>
                   </div>
                </div>

                <div className="bg-teal-50 border border-teal-100 p-6 rounded-xl flex items-start">
                   <AlertCircle className="w-5 h-5 text-teal-600 mr-3 mt-0.5 flex-shrink-0"/>
                   <div>
                      <h4 className="font-bold text-teal-800 text-sm mb-1">精英大学是 MUET 考点</h4>
                      <p className="text-xs text-teal-700 leading-relaxed">
                         在校生可以直接在学校报名并参加 MUET 考试。我们也为学生提供 MUET 考前辅导班 (Workshop)，帮助大家熟悉题型，提升应试技巧。
                      </p>
                   </div>
                </div>
             </div>
          </div>
        )}

      </div>

      {/* 3. CTA */}
      <div className="bg-slate-50 border-t border-slate-200 py-20 text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">不确定您的语言成绩是否达标？</h2>
            <p className="text-slate-500 mb-8">
               您可以将现有的成绩单发送给我们，招生老师将为您进行免费评估。
            </p>
            <button onClick={() => navigate(['contact'])} className="bg-teal-600 text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-teal-700 transition-all">
               联系我们进行评估
            </button>
         </div>
      </div>
    </div>
  );
};
