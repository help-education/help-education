
import React from 'react';
import { 
  Home, 
  MapPin, 
  Wifi, 
  Shield, 
  Coffee, 
  Bus, 
  Droplets, 
  Wind, 
  ArrowRight, 
  CheckCircle, 
  BedDouble, 
  Users, 
  Sun,
  UserCheck,
  Thermometer,
  Tv,
  Image as ImageIcon
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface AccommodationViewProps {
  onNavigate?: (path: string[]) => void;
}

export const AccommodationView: React.FC<AccommodationViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Accommodation Environment',
      title: '住宿环境',
      subtitle: <>A Home Away from Home.<br className="hidden md:block"/>安全、舒适、多元。不仅是居住空间，更是您在海外的<span className="font-bold text-emerald-300">温暖港湾</span>。</>,
      btn_apply: '申请宿舍',
      btn_details: '了解居住详情',
      villa_badge: 'Premium Choice',
      villa_title: '精英别墅宿舍',
      villa_sub: '专为追求卓越生活品质的学生打造',
      intro_badge: 'Premium Experience',
      intro_title: '高端别墅居住体验',
      intro_desc: '位于 Subang 核心高端社区，环境静谧且极具私密性。这是“精英赋能计划”学生的首选方案，也欢迎所有希望在海外获得如家般全方位照料的学生申请。在这里，您不仅拥有舒适的私人空间，更能融入一个共同进步的精英社群。',
      serv_1_t: '管家式服务', serv_1_d: '定期保洁打扫，生活导师同住，协助解决生活琐事与文化适应。',
      serv_2_t: '豪华设施配置', serv_2_d: '宽敞的公共活动空间、私家花园、高配开放式厨房及高速网络。',
      serv_3_t: '专属交通接送', serv_3_d: '根据学生课表安排专车，安全准时往返校区，无需操心通勤。',
      btn_villa_more: '查看别墅详情',
      btn_book_view: '立即预约看房',
      grid_title: '全方位的住宿配套服务',
      g_sec: '24小时安保',
      g_wifi: '高速 Wi-Fi',
      g_aircon: '全室冷气',
      g_comm: '学生社区',
      g_trans: '穿梭巴士',
      g_warden: '宿管支持',
      amenities_title: '设施配置一览',
      am_1: '高速 Wi-Fi', am_2: '冷气空调', am_3: '热水淋浴', am_4: '舒适大床', 
      am_5: '学习桌椅', am_6: '冰箱/洗衣机', am_7: '智能电视', am_8: '户外花园',
      room_type_t: '房型选择',
      room_type_d: '根据个人喜好与预算，我们提供多种房型组合。所有房间均采光良好，配备高品质家具。',
      rt_1: '尊享单人间 (En-suite)', rt_1d: '带独立卫浴，极致私密',
      rt_2: '标准单人间', rt_2d: '公用卫浴，安静舒适',
      rt_3: '双人共享间', rt_3d: '结伴同行，性价比高',
      gallery_badge: 'Visual Tour',
      gallery_title: '别墅实景图集',
      gallery_desc: '沉浸式浏览我们为您精心打造的生活空间，每一处细节都彰显品质。',
      gal_1: '建筑概览', gal_1l: '别墅外观全景',
      gal_2: '居住空间', gal_2l: '尊享主卧',
      gal_3: '静谧私享', gal_3l: '标准单人间',
      gal_4: '生活配套', gal_4l: '现代化厨房',
      gal_5: '社区配套', gal_5l: '周边绿化环境',
      gal_6: '地理位置', gal_6l: 'Subang 社区景观',
      loc_badge: 'Prime Location',
      loc_title: 'Subang: 绿意环绕的静谧港湾',
      loc_desc: 'Elite Villa 坐落于 Subang Bestari 核心区域，紧邻精英大学旗舰校区。',
      loc_1: '安全保障：', loc_1d: '该区域为低密度高档住宅区，治安良好，环境清幽。',
      loc_2: '生活便利：', loc_2d: '周边配有超市、餐厅及诊所，生活所需一应俱全。',
      loc_3: '交通枢纽：', loc_3d: '临近 Kwasa Sentral MRT 地铁站，连接吉隆坡主要区域。',
      cta_title: '准备好预订您的房间了吗？',
      cta_desc: '热门房型（尤其是单人间）通常在开学前 2-3 个月即告罄。建议您在收到录取通知书后尽早提交住宿申请，以确保理想的居住环境。',
      cta_btn_apply: '立即申请住宿',
      cta_btn_contact: '联系宿管中心'
    },
    en: {
      badge: 'Accommodation Environment',
      title: 'Accommodation',
      subtitle: <>A Home Away from Home.<br className="hidden md:block"/>Safe, Comfortable, Diverse. More than just a room, it's your <span className="font-bold text-emerald-300">warm haven</span> overseas.</>,
      btn_apply: 'Apply Housing',
      btn_details: 'View Details',
      villa_badge: 'Premium Choice',
      villa_title: 'Elite Villa Residence',
      villa_sub: 'Designed for students seeking quality living',
      intro_badge: 'Premium Experience',
      intro_title: 'Premium Villa Living',
      intro_desc: 'Located in the upscale Subang residential area, minutes from campus. Quiet and private. This is the preferred choice for "Elite Empowerment" students, but open to all who seek comprehensive care. Here, you get comfort and an elite community.',
      serv_1_t: 'Butler Service', serv_1_d: 'Regular cleaning, live-in mentors to assist with daily needs and cultural adaptation.',
      serv_2_t: 'Luxury Amenities', serv_2_d: 'Spacious common areas, private garden, high-spec open kitchen, and high-speed internet.',
      serv_3_t: 'Exclusive Transport', serv_3_d: 'Scheduled shuttle service based on class timetables. Safe and punctual commuting.',
      btn_villa_more: 'View Villa Details',
      btn_book_view: 'Book Viewing',
      grid_title: 'Comprehensive Accommodation Services',
      g_sec: '24/7 Security',
      g_wifi: 'High-speed Wi-Fi',
      g_aircon: 'Air-Conditioned',
      g_comm: 'Student Community',
      g_trans: 'Shuttle Bus',
      g_warden: 'Warden Support',
      amenities_title: 'Amenities Checklist',
      am_1: 'High-speed Wi-Fi', am_2: 'Air-Conditioning', am_3: 'Hot Shower', am_4: 'Comfy Bed',
      am_5: 'Study Desk', am_6: 'Fridge/Washer', am_7: 'Smart TV', am_8: 'Outdoor Garden',
      room_type_t: 'Room Types',
      room_type_d: 'We offer various room combinations to suit your preference and budget. All rooms are well-lit and fully furnished.',
      rt_1: 'Premium Single (En-suite)', rt_1d: 'With private bathroom, ultimate privacy',
      rt_2: 'Standard Single', rt_2d: 'Shared bathroom, quiet & comfortable',
      rt_3: 'Twin Sharing', rt_3d: 'Share with a friend, high value',
      gallery_badge: 'Visual Tour',
      gallery_title: 'Villa Gallery',
      gallery_desc: 'Immerse yourself in the living space we have carefully crafted for you.',
      gal_1: 'Overview', gal_1l: 'Villa Exterior',
      gal_2: 'Living Space', gal_2l: 'Master Bedroom',
      gal_3: 'Privacy', gal_3l: 'Standard Single',
      gal_4: 'Lifestyle', gal_4l: 'Modern Kitchen',
      gal_5: 'Community', gal_5l: 'Green Surroundings',
      gal_6: 'Location', gal_6l: 'Subang Landscape',
      loc_badge: 'Prime Location',
      loc_title: 'Subang: A Quiet Sanctuary',
      loc_desc: 'Elite Villa is situated in the heart of Subang Bestari, close to HELP University flagship campus.',
      loc_1: 'Security:', loc_1d: 'Low-density high-end residential area, safe and quiet.',
      loc_2: 'Convenience:', loc_2d: 'Nearby supermarkets, restaurants, and clinics.',
      loc_3: 'Transport:', loc_3d: 'Close to Kwasa Sentral MRT station, connecting to KL city.',
      cta_title: 'Ready to Book Your Room?',
      cta_desc: 'Popular room types (especially singles) often sell out 2-3 months before semester starts. We recommend applying early upon receiving your Offer Letter.',
      cta_btn_apply: 'Apply Now',
      cta_btn_contact: 'Contact Housing'
    }
  }[language];

  const galleryItems = [
    { src: 'https://images.help-education.com/helppage/life/villa_cover.jpg', label: t.gal_1l, category: t.gal_1 },
    { src: 'https://images.help-education.com/helppage/life/villa_room.jpg', label: t.gal_2l, category: t.gal_2 },
    { src: 'https://images.help-education.com/helppage/life/villa_single.jpg', label: t.gal_3l, category: t.gal_3 },
    { src: 'https://images.help-education.com/helppage/life/villa_kit1.png', label: t.gal_4l, category: t.gal_4 },
    { src: 'https://images.help-education.com/helppage/life/villa_sur.png', label: t.gal_5l, category: t.gal_5 },
    { src: 'https://images.help-education.com/helppage/life/villa_subang1.png', label: t.gal_6l, category: t.gal_6 },
  ];

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      {/* 1. Hero Section */}
      <div className="relative h-[450px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/villa/selected%20images/villa_cover1.jpg" 
            alt="Student Accommodation" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-emerald-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-emerald-50 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4 mb-10">
            {t.subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate(['contact'])}
              className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-emerald-600 transition-all shadow-xl shadow-emerald-600/30 flex items-center justify-center transform hover:-translate-y-1"
            >
              {t.btn_apply} <ArrowRight className="ml-2 w-5 h-5"/>
            </button>
            <button 
              onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/20 transition-all flex items-center justify-center"
            >
              {t.btn_details}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Accommodation Detail - Elite Villa */}
      <div id="details" className="max-w-7xl mx-auto px-4 py-24">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="flex flex-col lg:flex-row">
            {/* Image Side */}
            <div className="lg:w-1/2 relative h-[350px] lg:h-auto overflow-hidden">
               <img 
                  src="https://images.help-education.com/helppage/villa/selected%20images/villa_cover2.JPG" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
                  alt="Elite Villa Student Housing"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8">
                  <div className="text-white">
                     <div className="bg-help-gold text-slate-900 text-[10px] font-black px-3 py-1 rounded w-fit mb-2 uppercase tracking-widest">
                        {t.villa_badge}
                     </div>
                     <h3 className="text-3xl font-bold">{t.villa_title}</h3>
                     <p className="opacity-90">{t.villa_sub}</p>
                  </div>
               </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
               <div className="mb-8">
                  <span className="text-amber-600 font-bold tracking-widest text-xs uppercase mb-2 block">{t.intro_badge}</span>
                  <h4 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">{t.intro_title}</h4>
                  <p className="text-slate-600 leading-relaxed text-lg mb-8">
                     {t.intro_desc}
                  </p>
               </div>
               
               <div className="space-y-6 mb-10">
                  <div className="flex items-start">
                     <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mr-4 shrink-0 text-help-gold">
                        <UserCheck className="w-6 h-6"/>
                     </div>
                     <div>
                        <h5 className="font-bold text-slate-800">{t.serv_1_t}</h5>
                        <p className="text-sm text-slate-500">{t.serv_1_d}</p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mr-4 shrink-0 text-help-gold">
                        <Sun className="w-6 h-6"/>
                     </div>
                     <div>
                        <h5 className="font-bold text-slate-800">{t.serv_2_t}</h5>
                        <p className="text-sm text-slate-500">{t.serv_2_d}</p>
                     </div>
                  </div>
                  <div className="flex items-start">
                     <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mr-4 shrink-0 text-help-gold">
                        <Bus className="w-6 h-6"/>
                     </div>
                     <div>
                        <h5 className="font-bold text-slate-800">{t.serv_3_t}</h5>
                        <p className="text-sm text-slate-500">{t.serv_3_d}</p>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <button onClick={() => navigate(['campus', 'life', 'villa'])} className="bg-help-gold text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all shadow-md text-center">
                     {t.btn_villa_more}
                  </button>
                  <button onClick={() => navigate(['contact'])} className="bg-white border-2 border-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold hover:border-help-red hover:text-help-red transition-all text-center">
                     {t.btn_book_view}
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Consolidated Service Grid */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-900 mb-16">{t.grid_title}</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <Shield className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_sec}</h4>
               </div>

               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <Wifi className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_wifi}</h4>
               </div>

               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <Wind className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_aircon}</h4>
               </div>

               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <Users className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_comm}</h4>
               </div>

               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <Bus className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_trans}</h4>
               </div>

               <div className="text-center group">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                     <UserCheck className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors"/>
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm">{t.g_warden}</h4>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Amenities Checklist */}
      <div id="amenities" className="bg-white py-24 border-y border-slate-100">
         <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold text-center text-slate-900 mb-16">{t.amenities_title}</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
               {[
                  { label: t.am_1, icon: <Wifi/> },
                  { label: t.am_2, icon: <Wind/> },
                  { label: t.am_3, icon: <Droplets/> },
                  { label: t.am_4, icon: <Home/> },
                  { label: t.am_5, icon: <Coffee/> },
                  { label: t.am_6, icon: <Thermometer/> },
                  { label: t.am_7, icon: <Tv/> },
                  { label: t.am_8, icon: <Sun/> },
               ].map((item, i) => (
                  <div key={i} className="flex items-center p-4 bg-slate-50 rounded-xl shadow-sm border border-slate-100 hover:border-help-gold/50 transition-colors">
                     <div className="text-help-gold mr-3">{React.cloneElement(item.icon as React.ReactElement<{className?: string}>, { className: 'w-6 h-6' })}</div>
                     <span className="font-bold text-slate-700">{item.label}</span>
                  </div>
               ))}
            </div>

            <div className="mt-12 bg-slate-50 p-8 rounded-2xl border border-slate-200 flex flex-col md:flex-row items-center gap-8">
               <div className="w-full md:w-1/3">
                  <img src="https://images.help-education.com/helppage/life/villa_room.jpg" className="rounded-xl w-full h-48 object-cover" alt="Room Interior"/>
               </div>
               <div className="w-full md:w-2/3">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{t.room_type_t}</h4>
                  <p className="text-slate-600 mb-4 text-sm">
                     {t.room_type_d}
                  </p>
                  <div className="space-y-2">
                     <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                        <span className="font-bold text-slate-700">{t.rt_1}</span>
                        <span className="text-sm text-slate-500">{t.rt_1d}</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                        <span className="font-bold text-slate-700">{t.rt_2}</span>
                        <span className="text-sm text-slate-500">{t.rt_2d}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700">{t.rt_3}</span>
                        <span className="text-sm text-slate-500">{t.rt_3d}</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Dynamic Grid Gallery */}
      <div className="py-24 bg-stone-50 overflow-hidden relative border-t border-stone-200">
         <div className="max-w-7xl mx-auto px-4 mb-12 text-center">
            <div className="inline-flex items-center text-help-red mb-2 bg-red-50 px-4 py-1 rounded-full">
               <ImageIcon className="w-4 h-4 mr-2"/>
               <span className="font-bold uppercase tracking-wider text-xs">{t.gallery_badge}</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900">{t.gallery_title}</h2>
            <p className="text-slate-500 mt-3 max-w-2xl mx-auto">
               {t.gallery_desc}
            </p>
         </div>

         <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
               {galleryItems.map((item, index) => (
                  <div 
                     key={index} 
                     className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-stone-200"
                  >
                     <img 
                        src={item.src} 
                        alt={item.label} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                           <span className="inline-block bg-help-gold text-slate-900 text-[10px] font-bold px-2 py-1 rounded mb-2 uppercase tracking-wide">
                              {item.category}
                           </span>
                           <h3 className="font-bold text-white mb-1 text-xl">
                              {item.label}
                           </h3>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* 6. Location */}
      <div className="max-w-7xl mx-auto px-4 py-24">
         <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
               <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">{t.loc_badge}</span>
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.loc_title}</h2>
               <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  {t.loc_desc}
               </p>
               <ul className="space-y-4 text-slate-600">
                  <li className="flex items-start">
                     <CheckCircle className="w-5 h-5 text-help-red mr-3 mt-1 flex-shrink-0"/>
                     <span><strong>{t.loc_1}</strong> {t.loc_1d}</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle className="w-5 h-5 text-help-red mr-3 mt-1 flex-shrink-0"/>
                     <span><strong>{t.loc_2}</strong> {t.loc_2d}</span>
                  </li>
                  <li className="flex items-start">
                     <CheckCircle className="w-5 h-5 text-help-red mr-3 mt-1 flex-shrink-0"/>
                     <span><strong>{t.loc_3}</strong> {t.loc_3d}</span>
                  </li>
               </ul>
            </div>
            <div className="md:w-1/2 h-80 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
               <img src="https://images.help-education.com/helppage/life/villa_subang1.png" className="w-full h-full object-cover" alt="Map Location Concept"/>
            </div>
         </div>
      </div>

      {/* 7. CTA */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-16 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-8 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white text-slate-900 px-10 py-3 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-all transform hover:scale-105">
                  {t.cta_btn_apply}
               </button>
               <button onClick={() => navigate(['contact'])} className="bg-transparent border-2 border-white text-white px-10 py-3 rounded-full font-bold hover:bg-white hover:text-emerald-700 transition-all">
                  {t.cta_btn_contact}
               </button>
            </div>
         </div>
      </div>
    </div>
  );
};
