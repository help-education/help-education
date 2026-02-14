
import React, { useState } from 'react';
import { 
  Bus, 
  Coffee, 
  Dumbbell, 
  Wifi, 
  CreditCard, 
  Printer, 
  HelpCircle, 
  ArrowRight, 
  MapPin, 
  Clock,
  Utensils,
  Monitor,
  FileText,
  UserCheck
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface CampusServicesViewProps {
  onNavigate?: (path: string[]) => void;
}

export const CampusServicesView: React.FC<CampusServicesViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'transport' | 'dining' | 'sports' | 'general'>('transport');
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'One-Stop Student Services',
      title: '校园服务',
      subtitle: <>从便捷的穿梭巴士到丰富的餐饮选择，<br className="hidden md:block"/>我们为您打造<span className="font-bold text-blue-300">无忧、高效、舒适</span>的校园生活体验。</>,
      btn_menu: '浏览服务目录',
      btn_contact: '联系服务台',
      tab_trans: '交通出行', tab_trans_sub: '穿梭巴士与停车',
      tab_dine: '餐饮美食', tab_dine_sub: '餐厅与咖啡厅',
      tab_sport: '运动康乐', tab_sport_sub: '健身房与球场',
      tab_admin: '行政服务', tab_admin_sub: '学生证与缴费',
      
      trans_title: '校园穿梭巴士 (Shuttle Bus)',
      trans_desc: '精英大学提供便捷的免费穿梭巴士服务，连接主要校区与附近的 MRT 地铁站。学生凭学生证即可免费搭乘。',
      trans_r1: 'Subang 2 校区 ↔ MRT Kwasa Sentral', trans_r1_d: '高峰期每 20 分钟一班 | 车程约 10 分钟',
      trans_r2: 'ELM 校区 ↔ MRT Semantan', trans_r2_d: '高峰期每 15 分钟一班 | 步行亦可达 (约5分钟)',
      trans_r3: '跨校区专线 (Subang 2 ↔ ELM/Damansara)', trans_r3_d: '特定时段运行 | 方便跨校区选课学生',
      trans_time: '运营时间',
      trans_time_d: <>周一至周五: 07:00 - 19:30 <br/>周六: 08:00 - 13:00 (仅限部分路线) <br/>周日及公共假期: 暂停服务</>,

      dine_title: '餐饮美食',
      dine_hive: 'The Hive Cafeteria', dine_hive_loc: 'Subang 2 Campus',
      dine_hive_d: '主要的校园食堂。提供多元化的美食选择，包括马来餐、中餐杂饭、印度档口及西式快餐。环境宽敞，是学生午餐和社交的热门地点。',
      dine_tag_1: '经济实惠', dine_tag_2: '清真 (Halal)',
      dine_cafe: 'Coffee & Bites', dine_cafe_loc: 'All Campuses',
      dine_cafe_d: '分布在各校区的咖啡小站。提供现磨咖啡、三明治、糕点及鲜榨果汁。适合课间快速补充能量或小组讨论。',
      dine_tag_3: 'WiFi 覆盖', dine_tag_4: '休闲氛围',
      dine_nearby: '周边美食探索',
      dine_nearby_d: 'Subang Bestari 校区外即有商业区，步行可达 McDonald\'s, KFC, Pizza Hut 及各类华人茶室。Damansara 校区毗邻 Pavilion Damansara Heights 购物中心，拥有丰富的高端餐饮选择。',

      sport_title: '运动与康乐',
      sport_1: '健身房 (Gym)', sport_2: '篮球/羽毛球场', sport_3: '学生活动中心',
      sport_guide: '使用指南',
      sport_rule_1: '所有设施对在籍学生免费开放 (需凭学生证)。',
      sport_rule_2: '开放时间通常为 08:00 - 22:00。',
      sport_rule_3: '羽毛球场等热门场地建议通过学生门户网站提前预约。',

      admin_title: '综合行政服务',
      admin_id: '学生证 (Student ID)', admin_id_d: '新生入学注册后即可办理。遗失补办请前往 DSA 办公室（需缴纳工本费 RM 50）。学生证是进出校园、图书馆及考场的必备证件。',
      admin_print: '打印与复印', admin_print_d: '图书馆及电脑实验室均提供自助打印服务。需使用学生卡充值（e-Wallet）支付。提供黑白及彩色打印、扫描服务。',
      admin_it: 'IT 服务台', admin_it_d: '位于 Subang 2 校区图书馆一层。协助解决校园 WiFi 连接、LMS 账号登录、Office 365 安装及学生邮箱问题。',
      admin_fee: '财务处 (Bursary)', admin_fee_d: '处理学费缴纳、账单查询及退费事宜。支持信用卡、JomPAY 及 Flywire (国际汇款) 等多种支付方式。',

      cta_title: '需要更多协助？',
      cta_desc: '学生服务中心 (Student Concierge) 位于各校区大堂，随时为您解答疑问。',
      cta_btn_ticket: '提交在线工单',
      cta_btn_safe: '查看安全指南',

      tab_t_trans: '交通服务', tab_t_dine: '餐饮设施', tab_t_sport: '体育设施', tab_t_gen: '综合服务'
    },
    en: {
      badge: 'One-Stop Student Services',
      title: 'Campus Services',
      subtitle: <>From convenient shuttle buses to diverse dining options,<br className="hidden md:block"/>we create a <span className="font-bold text-blue-300">hassle-free, efficient, and comfortable</span> campus life experience for you.</>,
      btn_menu: 'Browse Directory',
      btn_contact: 'Contact Helpdesk',
      tab_trans: 'Transport', tab_trans_sub: 'Shuttle & Parking',
      tab_dine: 'Dining', tab_dine_sub: 'Cafes & Canteen',
      tab_sport: 'Sports', tab_sport_sub: 'Gym & Courts',
      tab_admin: 'Admin', tab_admin_sub: 'ID & Fees',

      trans_title: 'Shuttle Bus Service',
      trans_desc: 'HELP University provides free shuttle bus services connecting main campuses and nearby MRT stations. Free for students with ID.',
      trans_r1: 'Subang 2 Campus ↔ MRT Kwasa Sentral', trans_r1_d: 'Every 20 mins (Peak) | Approx. 10 mins ride',
      trans_r2: 'ELM Campus ↔ MRT Semantan', trans_r2_d: 'Every 15 mins (Peak) | Walkable (approx. 5 mins)',
      trans_r3: 'Inter-Campus (Subang 2 ↔ ELM/Damansara)', trans_r3_d: 'Scheduled times | For cross-campus students',
      trans_time: 'Operating Hours',
      trans_time_d: <>Mon - Fri: 07:00 - 19:30 <br/>Sat: 08:00 - 13:00 (Selected routes) <br/>Sun & Public Holidays: No Service</>,

      dine_title: 'Dining Options',
      dine_hive: 'The Hive Cafeteria', dine_hive_loc: 'Subang 2 Campus',
      dine_hive_d: 'Main campus cafeteria offering diverse food choices including Malay, Chinese mixed rice, Indian stalls, and Western fast food. Spacious environment, popular for lunch and socializing.',
      dine_tag_1: 'Affordable', dine_tag_2: 'Halal',
      dine_cafe: 'Coffee & Bites', dine_cafe_loc: 'All Campuses',
      dine_cafe_d: 'Coffee stations across campuses offering brewed coffee, sandwiches, pastries, and fresh juices. Great for quick energy boost or group discussions.',
      dine_tag_3: 'WiFi Access', dine_tag_4: 'Relaxed',
      dine_nearby: 'Nearby Dining',
      dine_nearby_d: 'Commercial areas outside Subang Bestari campus offer McDonald\'s, KFC, Pizza Hut, and Chinese kopitiams within walking distance. Damansara campus is next to Pavilion Damansara Heights with premium dining options.',

      sport_title: 'Sports & Recreation',
      sport_1: 'Gymnasium', sport_2: 'Basketball/Badminton', sport_3: 'Student Lounge',
      sport_guide: 'Usage Guide',
      sport_rule_1: 'Free for all active students (Student ID required).',
      sport_rule_2: 'Operating hours usually 08:00 - 22:00.',
      sport_rule_3: 'Booking via student portal recommended for popular courts like badminton.',

      admin_title: 'General Services',
      admin_id: 'Student ID', admin_id_d: 'Issued upon registration. Replacement available at DSA office (RM 50 fee). Essential for campus access, library, and exams.',
      admin_print: 'Printing & Copying', admin_print_d: 'Self-service printing available in library and labs. Payment via student card (e-Wallet). Supports B&W/Color printing and scanning.',
      admin_it: 'IT Helpdesk', admin_it_d: 'Located at Subang 2 Library Level 1. Assists with WiFi connection, LMS login, Office 365 installation, and student email issues.',
      admin_fee: 'Bursary', admin_fee_d: 'Handles tuition payments, billing inquiries, and refunds. Accepts Credit Card, JomPAY, and Flywire (International Transfer).',

      cta_title: 'Need More Assistance?',
      cta_desc: 'Student Concierge desks are located at campus lobbies to answer your queries.',
      cta_btn_ticket: 'Submit Ticket',
      cta_btn_safe: 'Safety Guide',

      tab_t_trans: 'Transport', tab_t_dine: 'Dining', tab_t_sport: 'Sports', tab_t_gen: 'General Services'
    }
  }[language];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/life/facility_banner.webp" 
            alt="Student Services" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-blue-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight leading-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('services-menu')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-blue-600 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_menu} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_contact}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Quick Access Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 -mt-16 relative z-20">
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform text-center group cursor-pointer" onClick={() => setActiveTab('transport')}>
               <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Bus className="w-7 h-7"/>
               </div>
               <h4 className="font-bold text-slate-900">{t.tab_trans}</h4>
               <p className="text-xs text-slate-500 mt-1">{t.tab_trans_sub}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform text-center group cursor-pointer" onClick={() => setActiveTab('dining')}>
               <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                  <Utensils className="w-7 h-7"/>
               </div>
               <h4 className="font-bold text-slate-900">{t.tab_dine}</h4>
               <p className="text-xs text-slate-500 mt-1">{t.tab_dine_sub}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform text-center group cursor-pointer" onClick={() => setActiveTab('sports')}>
               <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Dumbbell className="w-7 h-7"/>
               </div>
               <h4 className="font-bold text-slate-900">{t.tab_sport}</h4>
               <p className="text-xs text-slate-500 mt-1">{t.tab_sport_sub}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform text-center group cursor-pointer" onClick={() => setActiveTab('general')}>
               <div className="w-14 h-14 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <CreditCard className="w-7 h-7"/>
               </div>
               <h4 className="font-bold text-slate-900">{t.tab_admin}</h4>
               <p className="text-xs text-slate-500 mt-1">{t.tab_admin_sub}</p>
            </div>
         </div>
      </div>

      {/* 3. Main Content Area */}
      <div id="services-menu" className="max-w-7xl mx-auto px-4 pb-24">
         <div className="flex flex-col md:flex-row gap-8">
            
            {/* Sidebar Navigation */}
            <div className="md:w-1/4">
               <div className="bg-slate-50 p-4 rounded-2xl sticky top-24">
                  <button 
                     onClick={() => setActiveTab('transport')}
                     className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all mb-2 ${activeTab === 'transport' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                  >
                     <Bus className="w-5 h-5 mr-3"/> {t.tab_t_trans}
                  </button>
                  <button 
                     onClick={() => setActiveTab('dining')}
                     className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all mb-2 ${activeTab === 'dining' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                  >
                     <Coffee className="w-5 h-5 mr-3"/> {t.tab_t_dine}
                  </button>
                  <button 
                     onClick={() => setActiveTab('sports')}
                     className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all mb-2 ${activeTab === 'sports' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                  >
                     <Dumbbell className="w-5 h-5 mr-3"/> {t.tab_t_sport}
                  </button>
                  <button 
                     onClick={() => setActiveTab('general')}
                     className={`w-full text-left px-6 py-4 rounded-xl font-bold flex items-center transition-all ${activeTab === 'general' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-600 hover:bg-white hover:shadow-sm'}`}
                  >
                     <HelpCircle className="w-5 h-5 mr-3"/> {t.tab_t_gen}
                  </button>
               </div>
            </div>

            {/* Content Panel */}
            <div className="md:w-3/4">
               
               {/* Transport Tab */}
               {activeTab === 'transport' && (
                  <div className="animate-fade-in space-y-8">
                     <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                           <Bus className="w-8 h-8 text-blue-600 mr-3"/> {t.trans_title}
                        </h2>
                        <p className="text-slate-600 mb-8 leading-relaxed">
                           {t.trans_desc}
                        </p>
                        
                        <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 mb-8">
                           <h4 className="font-bold text-blue-900 mb-4 flex items-center"><MapPin className="w-5 h-5 mr-2"/> {language === 'zh' ? '主要路线' : 'Main Routes'}</h4>
                           <div className="space-y-4">
                              <div className="flex items-center bg-white p-4 rounded-xl shadow-sm">
                                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs mr-4">A</div>
                                 <div>
                                    <span className="font-bold text-slate-800">{t.trans_r1}</span>
                                    <p className="text-xs text-slate-500 mt-1">{t.trans_r1_d}</p>
                                 </div>
                              </div>
                              <div className="flex items-center bg-white p-4 rounded-xl shadow-sm">
                                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs mr-4">B</div>
                                 <div>
                                    <span className="font-bold text-slate-800">{t.trans_r2}</span>
                                    <p className="text-xs text-slate-500 mt-1">{t.trans_r2_d}</p>
                                 </div>
                              </div>
                              <div className="flex items-center bg-white p-4 rounded-xl shadow-sm">
                                 <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-xs mr-4">C</div>
                                 <div>
                                    <span className="font-bold text-slate-800">{t.trans_r3}</span>
                                    <p className="text-xs text-slate-500 mt-1">{t.trans_r3_d}</p>
                                 </div>
                              </div>
                           </div>
                        </div>

                        <div className="flex items-start gap-4 p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                           <Clock className="w-6 h-6 text-slate-400 mt-1"/>
                           <div>
                              <h5 className="font-bold text-slate-800 text-sm">{t.trans_time}</h5>
                              <p className="text-sm text-slate-600 mt-1">
                                 {t.trans_time_d}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
               )}

               {/* Dining Tab */}
               {activeTab === 'dining' && (
                  <div className="animate-fade-in space-y-8">
                     <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                           <Utensils className="w-8 h-8 text-orange-500 mr-3"/> {t.dine_title}
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100 hover:shadow-md transition-all">
                              <h4 className="font-bold text-orange-900 text-lg mb-2">{t.dine_hive}</h4>
                              <p className="text-xs text-orange-700 font-bold uppercase tracking-wider mb-4">{t.dine_hive_loc}</p>
                              <p className="text-sm text-slate-600 mb-4">
                                 {t.dine_hive_d}
                              </p>
                              <div className="flex gap-2">
                                 <span className="text-[10px] bg-white px-2 py-1 rounded text-slate-500 border border-slate-200">{t.dine_tag_1}</span>
                                 <span className="text-[10px] bg-white px-2 py-1 rounded text-slate-500 border border-slate-200">{t.dine_tag_2}</span>
                              </div>
                           </div>

                           <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-all">
                              <h4 className="font-bold text-slate-900 text-lg mb-2">{t.dine_cafe}</h4>
                              <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-4">{t.dine_cafe_loc}</p>
                              <p className="text-sm text-slate-600 mb-4">
                                 {t.dine_cafe_d}
                              </p>
                              <div className="flex gap-2">
                                 <span className="text-[10px] bg-white px-2 py-1 rounded text-slate-500 border border-slate-200">{t.dine_tag_3}</span>
                                 <span className="text-[10px] bg-white px-2 py-1 rounded text-slate-500 border border-slate-200">{t.dine_tag_4}</span>
                              </div>
                           </div>
                        </div>
                        
                        <div className="mt-8 p-6 bg-gradient-to-r from-orange-100 to-amber-50 rounded-2xl">
                           <h4 className="font-bold text-orange-900 mb-2">{t.dine_nearby}</h4>
                           <p className="text-sm text-slate-700 leading-relaxed">
                              {t.dine_nearby_d}
                           </p>
                        </div>
                     </div>
                  </div>
               )}

               {/* Sports Tab */}
               {activeTab === 'sports' && (
                  <div className="animate-fade-in space-y-8">
                     <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                           <Dumbbell className="w-8 h-8 text-emerald-600 mr-3"/> {t.sport_title}
                        </h2>
                        
                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                           <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
                              <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" alt="Gym"/>
                              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                                 <span className="text-white font-bold">{t.sport_1}</span>
                              </div>
                           </div>
                           <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
                              <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=400" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" alt="Basketball"/>
                              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                                 <span className="text-white font-bold">{t.sport_2}</span>
                              </div>
                           </div>
                           <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
                              <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=400" className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500" alt="Lounge"/>
                              <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                                 <span className="text-white font-bold">{t.sport_3}</span>
                              </div>
                           </div>
                        </div>

                        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                           <h4 className="font-bold text-emerald-900 mb-4">{t.sport_guide}</h4>
                           <ul className="space-y-3 text-sm text-slate-700">
                              <li className="flex items-center"><UserCheck className="w-4 h-4 text-emerald-600 mr-2"/> {t.sport_rule_1}</li>
                              <li className="flex items-center"><Clock className="w-4 h-4 text-emerald-600 mr-2"/> {t.sport_rule_2}</li>
                              <li className="flex items-center"><FileText className="w-4 h-4 text-emerald-600 mr-2"/> {t.sport_rule_3}</li>
                           </ul>
                        </div>
                     </div>
                  </div>
               )}

               {/* General Services Tab */}
               {activeTab === 'general' && (
                  <div className="animate-fade-in space-y-8">
                     <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                           <HelpCircle className="w-8 h-8 text-purple-600 mr-3"/> {t.admin_title}
                        </h2>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="p-6 border border-slate-100 rounded-2xl hover:shadow-md transition-all">
                              <div className="flex items-center mb-3 text-purple-600">
                                 <CreditCard className="w-6 h-6 mr-3"/>
                                 <h4 className="font-bold text-slate-800">{t.admin_id}</h4>
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                 {t.admin_id_d}
                              </p>
                           </div>

                           <div className="p-6 border border-slate-100 rounded-2xl hover:shadow-md transition-all">
                              <div className="flex items-center mb-3 text-purple-600">
                                 <Printer className="w-6 h-6 mr-3"/>
                                 <h4 className="font-bold text-slate-800">{t.admin_print}</h4>
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                 {t.admin_print_d}
                              </p>
                           </div>

                           <div className="p-6 border border-slate-100 rounded-2xl hover:shadow-md transition-all">
                              <div className="flex items-center mb-3 text-purple-600">
                                 <Wifi className="w-6 h-6 mr-3"/>
                                 <h4 className="font-bold text-slate-800">{t.admin_it}</h4>
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                 {t.admin_it_d}
                              </p>
                           </div>

                           <div className="p-6 border border-slate-100 rounded-2xl hover:shadow-md transition-all">
                              <div className="flex items-center mb-3 text-purple-600">
                                 <Monitor className="w-6 h-6 mr-3"/>
                                 <h4 className="font-bold text-slate-800">{t.admin_fee}</h4>
                              </div>
                              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                 {t.admin_fee_d}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
               )}

            </div>
         </div>
      </div>

      {/* 4. Help Desk CTA */}
      <div className="bg-slate-50 py-16 text-center border-t border-slate-200">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{t.cta_title}</h2>
            <p className="text-slate-600 mb-8">
               {t.cta_desc}
            </p>
            <div className="flex justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-800 transition-all shadow-lg">
                  {t.cta_btn_ticket}
               </button>
               <button onClick={() => navigate(['campus', 'safety'])} className="bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold hover:border-slate-400 transition-all">
                  {t.cta_btn_safe}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
