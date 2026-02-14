import React, { useState } from 'react';
import { 
  Home, 
  Shield, 
  Wifi, 
  Coffee, 
  Bus, 
  Star, 
  CheckCircle, 
  MapPin, 
  ArrowRight, 
  Wind, 
  Droplets, 
  Utensils, 
  Users, 
  Sun, 
  Tv, 
  Thermometer,
  Image as ImageIcon,
  ShoppingBag,
  Train,
  Lock,
  Car,
  Trees,
  Stethoscope,
  ShoppingBasket,
  UtensilsCrossed,
  Armchair,
  Monitor,
  Shirt,
  BedDouble,
  Briefcase,
  Clock,
  Filter,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface EliteVillaViewProps {
  onNavigate?: (path: string[]) => void;
}

export const EliteVillaView: React.FC<EliteVillaViewProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  // Set default tab to 'exterior' instead of 'all'
  const [activeGalleryTab, setActiveGalleryTab] = useState<'exterior' | 'interior' | 'surroundings'>('exterior');

  const navigate = (path: string[]) => {
    if (onNavigate) onNavigate(path);
  };

  const t = {
    zh: {
      badge: 'Elite Villa Residence',
      title: '精英别墅宿舍',
      subtitle: <>不仅是住所，更是精英社群的生活方式。<br/>位于 Subang Bestari 高端社区，安全、静谧、便捷。</>,
      
      close_title: '紧邻精英大学',
      close_sub: '通勤无忧，专注学业',
      close_p1: 'Elite Villa 距离精英大学 Subang 2 校区仅 5 分钟车程。优越的地理位置让您每天早上可以多睡一会，轻松抵达教室。',
      close_f1: '5分钟车程直达校区',
      close_f2: '免费穿梭巴士接送',
      close_f3: '步行可达便利商店',

      intro_title: '理想的海外栖息地',
      intro_desc: 'Elite Villa 坐落于低密度的双层排屋/半独立式别墅区。这里远离城市的喧嚣，却又紧邻生活的便利。我们为精英大学的学生提供了一个既能专注学业，又能享受高品质生活的完美空间。',
      
      amenity_title: '精致居住配置',
      amenity_sub: '拎包入住，尽享无忧生活',
      
      cat_room: '房间内配置',
      cat_common: '公共区域配置',
      
      neigh_title: '5分钟黄金生活圈',
      neigh_desc: '别墅周边配套成熟，步行或短途车程即可满足所有生活所需。',
      
      n_shop_t: '购物与超市',
      n_shop_d: '车程 5 分钟可达 Star Avenue 商场，内设 Giant 大型超市、MR.DIY 家居店。',
      
      n_food_t: '餐饮美食',
      n_food_d: '周边汇聚 Subway, Sushi King 等连锁餐饮。亦有大量华人茶室及特色咖啡馆。',
      
      n_park_t: '公园与绿地',
      n_park_d: '临近 Lake Island Park，拥有环湖慢跑道，是晨练与散步的绝佳去处。',
      
      n_med_t: '医疗设施',
      n_med_d: '社区内设有 Klinik Mediviron 等多家全科诊所。距离 Thomson Hospital 仅 15 分钟。',

      sec_title: '安全与社区',
      sec_desc: '安全是我们的首要承诺。别墅区实行严格的门禁管理。',
      sec_1: '24小时保安亭与巡逻',
      sec_2: '社区围墙与门禁系统',
      sec_3: '低密度高素质邻里',
      
      room_title: '房型鉴赏',
      r_ensuite: '尊享单人间 (En-suite)', r_ensuite_d: '配备独立卫浴。私密性极佳，适合追求独立空间的学生。',
      r_single: '标准单人间 (Single)', r_single_d: '独立卧室，共用卫浴。采光良好，安静舒适，性价比高。',
      r_twin: '双人共享间 (Twin)', r_twin_d: '结伴同行首选。空间宽敞，配备两套书桌衣柜，互不干扰。',

      gallery_title: '实景图集',
      gallery_sub: '沉浸式浏览别墅环境与生活配套',
      tab_ext: '外观建筑',
      tab_int: '室内空间',
      tab_sur: '周边环境',

      cta_title: '立即预订您的专属空间',
      cta_desc: '别墅房间数量非常有限，热门房型通常在开学前 2 个月即告罄。',
      cta_btn: '联系宿管预订',
      cta_btn_tour: '预约视频看房'
    },
    en: {
      badge: 'Elite Villa Residence',
      title: 'Elite Villa Residence',
      subtitle: <>More than housing, it's an elite lifestyle.<br/>Located in the premium Subang Bestari enclave. Safe, Quiet, Convenient.</>,
      
      close_title: 'Close to HELP University',
      close_sub: 'Hassle-free Commute',
      close_p1: 'Elite Villa is just a 5-minute drive from HELP Subang 2 Campus. The strategic location allows you to sleep in a little longer and reach class with ease.',
      close_f1: '5 Mins Drive to Campus',
      close_f2: 'Free Shuttle Bus Service',
      close_f3: 'Walk to Convenience Stores',

      intro_title: 'Ideal Sanctuary for Scholars',
      intro_desc: 'Situated in a low-density terrace/semi-d villa community. Away from the hustle, yet close to conveniences. We offer HELP students a perfect space to focus on studies while enjoying a high quality of life.',
      
      amenity_title: 'Premium Amenities',
      amenity_sub: 'Fully Furnished, Ready to Move In',

      cat_room: 'In-Room Features',
      cat_common: 'Common Area Features',

      neigh_title: '5-Minute Living Circle',
      neigh_desc: 'Mature neighborhood with everything you need within walking distance or a short drive.',

      n_shop_t: 'Shopping & Groceries',
      n_shop_d: '5 mins drive to Star Avenue Mall featuring Giant Hypermarket and MR.DIY.',

      n_food_t: 'Dining Options',
      n_food_d: 'Home to Subway, Sushi King. Plenty of Chinese Kopitiams and cafes nearby.',

      n_park_t: 'Parks & Recreation',
      n_park_d: 'Near Lake Island Park featuring jogging tracks. Perfect for morning jogs.',

      n_med_t: 'Medical Facilities',
      n_med_d: 'Multiple GP clinics nearby. 15 mins drive to Thomson Hospital.',

      sec_title: 'Security & Community',
      sec_desc: 'Safety is our top priority. The villa community enforces strict access control.',
      sec_1: '24/7 Guard House & Patrol',
      sec_2: 'Gated Perimeter & Access Control',
      sec_3: 'Low Density, Decent Neighborhood',
      
      room_title: 'Room Options',
      r_ensuite: 'Premium En-suite', r_ensuite_d: 'With private attached bathroom. Ultimate privacy for independent students.',
      r_single: 'Standard Single', r_single_d: 'Private room, shared bathroom. Good lighting, quiet, and cost-effective.',
      r_twin: 'Twin Sharing', r_twin_d: 'Best for friends. Spacious room with two sets of desks and wardrobes.',

      gallery_title: 'Photo Gallery',
      gallery_sub: 'Immerse yourself in the living environment',
      tab_ext: 'Exterior',
      tab_int: 'Interior',
      tab_sur: 'Surroundings',

      cta_title: 'Book Your Space Now',
      cta_desc: 'Villa rooms are extremely limited. Popular room types usually sell out 2 months before intake.',
      cta_btn: 'Contact to Book',
      cta_btn_tour: 'Book Video Tour'
    }
  }[language];

  const galleryImages = [
    // Exterior & Facade
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa-front.jpg', category: 'exterior', label: 'Villa Front' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_cover1.jpg', category: 'exterior', label: 'Exterior View' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_cover2.JPG', category: 'exterior', label: 'Community Street' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_model.webp', category: 'exterior', label: 'Villa Architecture' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_night.jpg', category: 'exterior', label: 'Night View' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_out.jpg', category: 'exterior', label: 'Outdoor Area' },
    { src: 'https://images.help-education.com/helppage/life/villa_cover.jpg', category: 'exterior', label: 'Entrance' },

    // Interior & Living
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/single_prime.jpg', category: 'interior', label: 'Premium Single Room' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_doubledesk.jpg', category: 'interior', label: 'Twin Room Desk' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_kitchen.jpg', category: 'interior', label: 'Kitchen' },
    { src: 'https://images.help-education.com/helppage/life/villa_room.jpg', category: 'interior', label: 'Twin Bedroom' },
    { src: 'https://images.help-education.com/helppage/life/villa_single.jpg', category: 'interior', label: 'Standard Single' },
    { src: 'https://images.help-education.com/helppage/life/villa_kit1.png', category: 'interior', label: 'Dining Area' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/public_desk.jpg', category: 'interior', label: 'Study Area' },

    // Surroundings & Amenities
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/green_sur.jpg', category: 'surroundings', label: 'Nearby Park' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/mall_day.jpg', category: 'surroundings', label: 'Star Avenue Mall' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/mall_night3.jpg', category: 'surroundings', label: 'Shopping & Dining' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/mall_night4.jpg', category: 'surroundings', label: 'Night Life' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/medical_centre.jpg', category: 'surroundings', label: 'Medical Centre' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_eat2.jpg', category: 'surroundings', label: 'Local Food Court' },
    { src: 'https://images.help-education.com/helppage/villa/selected%20images/villa_medical.jpg', category: 'surroundings', label: 'Clinic' },
  ];

  const filteredImages = galleryImages.filter(img => img.category === activeGalleryTab);

  return (
    <div className="animate-fade-in bg-white min-h-screen pb-20 font-sans">
      
      {/* 1. Hero Section */}
      <div className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img 
            src="https://images.help-education.com/helppage/villa/selected%20images/villa_model.webp" 
            alt="Elite Villa" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center py-1.5 px-5 rounded-full bg-amber-500/90 text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 backdrop-blur-md shadow-lg border border-white/10">
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
            {t.title}
          </h1>
          <p className="text-lg md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light drop-shadow-md px-4">
            {t.subtitle}
          </p>
        </div>
      </div>

      {/* 2. Close to Campus Highlight */}
      <div className="bg-white py-16 lg:py-24">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-12">
               <div className="lg:w-1/2">
                  <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-3 block">Location Advantage</span>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{t.close_title}</h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                     {t.close_p1}
                  </p>
                  <div className="grid gap-4">
                     <div className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <Car className="w-6 h-6 text-help-red mr-4"/>
                        <span className="font-bold text-slate-800">{t.close_f1}</span>
                     </div>
                     <div className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <Bus className="w-6 h-6 text-help-red mr-4"/>
                        <span className="font-bold text-slate-800">{t.close_f2}</span>
                     </div>
                     <div className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <ShoppingBag className="w-6 h-6 text-help-red mr-4"/>
                        <span className="font-bold text-slate-800">{t.close_f3}</span>
                     </div>
                  </div>
               </div>
               <div className="lg:w-1/2 relative h-[400px] w-full rounded-3xl overflow-hidden shadow-2xl group">
                  <img 
                     src="https://images.help-education.com/helppage/home/Subang_Campus.webp" 
                     className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                     alt="HELP University Campus"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                     <div className="text-white">
                        <div className="flex items-center mb-2">
                           <MapPin className="w-5 h-5 text-help-gold mr-2"/>
                           <span className="font-bold text-lg">HELP Subang 2 Campus</span>
                        </div>
                        <div className="flex items-center text-sm text-slate-200">
                           <Clock className="w-4 h-4 mr-2"/> 5 mins distance
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 3. Visual Amenities */}
      <div className="bg-slate-50 py-24 border-y border-slate-200">
         <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{t.amenity_title}</h2>
               <p className="text-slate-500">{t.amenity_sub}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
               {/* In-Room */}
               <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
                  <div className="h-64 overflow-hidden relative">
                     <img src="https://images.help-education.com/helppage/life/villa_single.jpg" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Room Interior"/>
                     <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold text-slate-900 flex items-center">
                        <BedDouble className="w-4 h-4 mr-2"/> {t.cat_room}
                     </div>
                  </div>
                  <div className="p-8">
                     <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> AC Air-Con</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> Study Desk</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> Wardrobe</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> Ceiling Fan</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> Curtains</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-help-red mr-2"/> Comfy Bed</div>
                     </div>
                  </div>
               </div>

               {/* Common Area */}
               <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100">
                  <div className="h-64 overflow-hidden relative">
                     <img src="https://images.help-education.com/helppage/life/villa_kit1.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Kitchen Area"/>
                     <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-sm font-bold text-slate-900 flex items-center">
                        <Armchair className="w-4 h-4 mr-2"/> {t.cat_common}
                     </div>
                  </div>
                  <div className="p-8">
                     <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> High-Speed WiFi</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> Washing Machine</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> Fridge & Microwave</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> Water Filter</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> Induction Cooker</div>
                        <div className="flex items-center text-slate-600 text-sm"><CheckCircle className="w-4 h-4 text-emerald-600 mr-2"/> Sofa Lounge</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 4. Visual Neighborhood Guide */}
      <div className="py-24 max-w-7xl mx-auto px-4">
         <div className="text-center mb-16">
            <span className="text-help-red font-bold tracking-widest text-xs uppercase mb-2 block">Surroundings</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900">{t.neigh_title}</h2>
            <p className="text-slate-500 mt-2">{t.neigh_desc}</p>
         </div>

         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Shopping */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://images.help-education.com/helppage/villa/selected%20images/villa_cover2.JPG" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Shopping"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="text-orange-400 mb-2"><ShoppingBasket className="w-8 h-8"/></div>
                  <h4 className="text-white font-bold text-lg mb-1">{t.n_shop_t}</h4>
                  <p className="text-slate-300 text-xs line-clamp-3">{t.n_shop_d}</p>
               </div>
            </div>

            {/* Card 2: Food */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://images.help-education.com/helppage/villa/selected%20images/villa_eat2.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Dining"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="text-amber-400 mb-2"><UtensilsCrossed className="w-8 h-8"/></div>
                  <h4 className="text-white font-bold text-lg mb-1">{t.n_food_t}</h4>
                  <p className="text-slate-300 text-xs line-clamp-3">{t.n_food_d}</p>
               </div>
            </div>

            {/* Card 3: Nature */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://images.help-education.com/helppage/villa/selected%20images/green_sur.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Park"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="text-emerald-400 mb-2"><Trees className="w-8 h-8"/></div>
                  <h4 className="text-white font-bold text-lg mb-1">{t.n_park_t}</h4>
                  <p className="text-slate-300 text-xs line-clamp-3">{t.n_park_d}</p>
               </div>
            </div>

            {/* Card 4: Medical */}
            <div className="relative h-80 rounded-2xl overflow-hidden group cursor-pointer">
               <img src="https://images.help-education.com/helppage/villa/selected%20images/villa_medical.jpg" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Medical"/>
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <div className="text-blue-400 mb-2"><Stethoscope className="w-8 h-8"/></div>
                  <h4 className="text-white font-bold text-lg mb-1">{t.n_med_t}</h4>
                  <p className="text-slate-300 text-xs line-clamp-3">{t.n_med_d}</p>
               </div>
            </div>
         </div>
      </div>

      {/* 5. Security & Community (Compact Redesign) */}
      <div className="pb-24 pt-0 bg-white">
         <div className="max-w-6xl mx-auto px-4">
            <div className="bg-slate-50 rounded-[2rem] p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-center gap-8 lg:gap-12 border border-slate-100 shadow-sm">
               
               {/* Content */}
               <div className="w-full md:w-3/5 order-2 md:order-1">
                  <div className="flex items-center space-x-3 mb-4">
                     <div className="bg-red-100 p-2 rounded-full">
                        <Lock className="w-5 h-5 text-help-red"/>
                     </div>
                     <span className="text-help-red font-bold text-sm tracking-wider uppercase">Safety First</span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-4">
                     {t.sec_title}
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-2xl">
                     {t.sec_desc}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                     <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <Shield className="w-5 h-5 text-help-red mr-3 mt-0.5 flex-shrink-0" />
                        <span className="font-bold text-slate-800 text-sm">{t.sec_1}</span>
                     </div>

                     <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <Lock className="w-5 h-5 text-help-red mr-3 mt-0.5 flex-shrink-0" />
                        <span className="font-bold text-slate-800 text-sm">{t.sec_2}</span>
                     </div>

                     <div className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100 sm:col-span-2 md:col-span-1">
                        <Users className="w-5 h-5 text-help-red mr-3 mt-0.5 flex-shrink-0" />
                        <span className="font-bold text-slate-800 text-sm">{t.sec_3}</span>
                     </div>
                  </div>
               </div>

               {/* Image */}
               <div className="w-full md:w-2/5 order-1 md:order-2">
                  <div className="relative rounded-2xl overflow-hidden shadow-lg aspect-video md:aspect-[4/3] lg:aspect-[4/3]">
                     <img 
                        src="https://images.help-education.com/helppage/life/villa_cover.jpg" 
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" 
                        alt="Security"
                     />
                     <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 border border-slate-100">
                        <ShieldCheck className="w-4 h-4 text-green-600" />
                        <span className="text-xs font-bold text-slate-800">Secure Zone</span>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </div>

      {/* 6. Room Options */}
      <div className="bg-slate-50 py-24">
         <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center justify-center">
               <Star className="w-6 h-6 text-help-gold mr-2 fill-current"/> {t.room_title}
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
               {/* Room 1 */}
               <div className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300 bg-white">
                  <div className="h-56 overflow-hidden relative">
                     <img src="https://images.help-education.com/helppage/villa/selected%20images/single_prime.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Ensuite"/>
                     <div className="absolute top-4 left-4 bg-help-gold text-slate-900 text-xs font-bold px-2 py-1 rounded">Premium</div>
                  </div>
                  <div className="p-6">
                     <h4 className="text-lg font-bold text-slate-900 mb-2">{t.r_ensuite}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.r_ensuite_d}</p>
                  </div>
               </div>

               {/* Room 2 */}
               <div className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300 bg-white">
                  <div className="h-56 overflow-hidden relative">
                     <img src="https://images.help-education.com/helppage/life/villa_single.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Single"/>
                  </div>
                  <div className="p-6">
                     <h4 className="text-lg font-bold text-slate-900 mb-2">{t.r_single}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.r_single_d}</p>
                  </div>
               </div>

               {/* Room 3 */}
               <div className="group rounded-2xl overflow-hidden shadow-lg border border-slate-100 hover:-translate-y-2 transition-transform duration-300 bg-white">
                  <div className="h-56 overflow-hidden relative">
                     <img src="https://images.help-education.com/helppage/life/villa_room.jpg" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="Twin"/>
                     <div className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">Value</div>
                  </div>
                  <div className="p-6">
                     <h4 className="text-lg font-bold text-slate-900 mb-2">{t.r_twin}</h4>
                     <p className="text-sm text-slate-600 leading-relaxed">{t.r_twin_d}</p>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* 7. Gallery with Tabs */}
      <div id="gallery" className="py-24 max-w-7xl mx-auto px-4">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-3">{t.gallery_title}</h2>
            <p className="text-slate-500 mb-8">{t.gallery_sub}</p>
            <div className="flex flex-wrap justify-center gap-3">
               {[
                  { id: 'exterior', label: t.tab_ext },
                  { id: 'interior', label: t.tab_int },
                  { id: 'surroundings', label: t.tab_sur },
               ].map((tab) => (
                  <button
                     key={tab.id}
                     onClick={() => setActiveGalleryTab(tab.id as any)}
                     className={`px-6 py-2 rounded-full font-bold text-sm transition-all border ${
                        activeGalleryTab === tab.id
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                     }`}
                  >
                     {tab.label}
                  </button>
               ))}
            </div>
         </div>

         <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((img, i) => (
               <div key={i} className="break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all group relative border border-slate-100">
                  <img src={img.src} alt={img.label} className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                     <span className="text-white font-bold text-lg">{img.label}</span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* 8. CTA */}
      <div className="bg-gradient-to-r from-amber-600 to-red-600 py-16 text-white text-center">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-serif font-bold mb-6">{t.cta_title}</h2>
            <p className="text-white/90 mb-8 text-lg">
               {t.cta_desc}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button onClick={() => navigate(['contact'])} className="bg-white text-slate-900 px-10 py-3 rounded-full font-bold shadow-lg hover:bg-slate-100 transition-all transform hover:scale-105">
                  {t.cta_btn}
               </button>
               <button onClick={() => navigate(['contact'])} className="bg-transparent border-2 border-white text-white px-10 py-3 rounded-full font-bold hover:bg-white hover:text-red-700 transition-all">
                  {t.cta_btn_tour}
               </button>
            </div>
         </div>
      </div>

    </div>
  );
};
