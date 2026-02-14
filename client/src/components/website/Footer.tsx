import React from 'react';
import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

export const Footer: React.FC = () => {
  const { language } = useLanguage();

  const t = {
    zh: {
      desc: '成立于1986年，致力于通过卓越的教育塑造未来的全球领袖。东南亚首家QS 5星评级私立大学。',
      contact_title: '官方联系方式',
      wechat_label: '微信：',
      campus_subang: '马来西亚吉隆坡 Subang Bestari 校区',
      campus_elm: '马来西亚吉隆坡 Damansara Heights 校区',
      tianjin_label: '天津办公室：',
      tianjin_addr: '天津市西青区友谊南路111号印力中心1408室',
      tianjin_phone: '+86 130 0228 8456',
      scan_qr: '扫码添加官方微信',
      rights: '© 2024 HELP University. All rights reserved. HELP Education Portal.'
    },
    en: {
      desc: 'Established in 1986, dedicated to shaping future global leaders through educational excellence. The first private university in SE Asia to achieve QS 5-Star rating.',
      contact_title: 'Official Contacts',
      wechat_label: 'WeChat: ',
      campus_subang: 'Subang Bestari Campus, Kuala Lumpur, Malaysia',
      campus_elm: 'Damansara Heights Campus, Kuala Lumpur, Malaysia',
      tianjin_label: 'Tianjin Office:',
      tianjin_addr: 'Room 1408, SCPG Center, No. 111 Youyi South Road, Xiqing District, Tianjin',
      tianjin_phone: '+86 130 0228 8456',
      scan_qr: 'Scan to add Official WeChat',
      rights: '© 2024 HELP University. All rights reserved. HELP Education Portal.'
    }
  }[language];

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t-4 border-help-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-white">HELP University</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t.desc}
            </p>
            <div className="flex items-center space-x-2 text-help-gold">
               <span className="text-sm font-semibold tracking-wide uppercase">Educating is our Cause</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
             <h4 className="text-lg font-bold text-gray-100">{t.contact_title}</h4>
             <ul className="space-y-3 text-gray-300">
                <li className="flex items-center group">
                   <MessageCircle className="h-5 w-5 mr-3 text-help-red group-hover:scale-110 transition-transform" />
                   <span className="text-sm">{t.wechat_label}HELP_ChinaOffice</span>
                </li>
                <li className="flex items-center group">
                   <Mail className="h-5 w-5 mr-3 text-help-red group-hover:scale-110 transition-transform" />
                   <a href="mailto:jingying@helplive.edu.my" className="text-sm hover:text-help-gold transition-colors">jingying@helplive.edu.my</a>
                </li>
                <li className="flex items-start group">
                   <MapPin className="h-5 w-5 mr-3 mt-1 text-help-red group-hover:scale-110 transition-transform" />
                   <span className="text-sm">{t.campus_subang}</span>
                </li>
                <li className="flex items-start group">
                   <MapPin className="h-5 w-5 mr-3 mt-1 text-help-red group-hover:scale-110 transition-transform" />
                   <span className="text-sm">{t.campus_elm}</span>
                </li>
                
                {/* Tianjin Office Section */}
                <li className="pt-4 mt-2 border-t border-gray-800">
                   <div className="flex items-start group mb-2">
                      <MapPin className="h-5 w-5 mr-3 mt-1 text-help-red group-hover:scale-110 transition-transform" />
                      <div className="flex flex-col">
                         <span className="text-xs font-bold text-gray-400 mb-0.5">{t.tianjin_label}</span>
                         <span className="text-sm">{t.tianjin_addr}</span>
                      </div>
                   </div>
                   <div className="flex items-center group">
                      <Phone className="h-5 w-5 mr-3 text-help-red group-hover:scale-110 transition-transform" />
                      <span className="text-sm">{t.tianjin_phone}</span>
                   </div>
                </li>
             </ul>
          </div>

          {/* QR Code / CTA */}
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="bg-white p-2 rounded-xl w-32 h-32 flex items-center justify-center shadow-lg border-2 border-help-gold/20 overflow-hidden">
                 <img src="https://images.help-education.com/helppage/home/QR%20code.jpg" alt="WeChat QR Code" className="w-full h-full object-cover rounded-lg" />
            </div>
            <p className="text-xs text-center md:text-right leading-relaxed">
              <span className="text-help-gold font-bold">{t.scan_qr}</span>
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs text-gray-500">
          <p>{t.rights}</p>
        </div>
      </div>
    </footer>
  );
};