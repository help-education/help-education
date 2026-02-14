
import React, { useState, useEffect } from 'react';
import { PageNode } from '@/types/website';
import { Menu, X, ChevronDown, ChevronRight, ArrowRight, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';

interface NavbarProps {
  structure: PageNode[];
  currentPath: string[];
  onNavigate: (path: string[]) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ structure, currentPath, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();
  
  // State for mobile accordion: tracks which IDs are expanded
  const [expandedMobileKeys, setExpandedMobileKeys] = useState<string[]>([]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavClick = (node: PageNode, parentPath: string[] = []) => {
    const fullPath = [...parentPath, node.id];
    onNavigate(fullPath);
    setIsOpen(false);
    setHoveredPath(null);
  };

  const toggleMobileExpand = (id: string) => {
    setExpandedMobileKeys(prev => 
      prev.includes(id) ? prev.filter(key => key !== id) : [...prev, id]
    );
  };

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  const getLabel = (node: PageNode) => language === 'zh' ? node.label : node.labelEn;

  // --- Desktop Menu Render Helper ---
  const renderDesktopMenuItem = (node: PageNode, level: number = 1, parentPath: string[] = []) => {
    if (node.isHidden) return null;

    // Filter out hidden children for the hasChildren check
    const visibleChildren = node.children?.filter(child => !child.isHidden) || [];
    const hasChildren = visibleChildren.length > 0;
    const fullPath = [...parentPath, node.id];
    const isActive = currentPath.includes(node.id);

    return (
      <div 
        key={node.id} 
        className={`relative ${level === 1 ? 'group/l1' : 'group/l2'}`}
        onMouseEnter={() => level === 1 && setHoveredPath(node.id)}
        onMouseLeave={() => level === 1 && setHoveredPath(null)}
      >
        <button
          onClick={() => handleNavClick(node, parentPath)}
          className={`
            flex items-center whitespace-nowrap transition-colors duration-200
            ${level === 1 
              ? `px-3 py-2 text-[13px] lg:text-sm font-bold rounded-full ${isActive ? 'text-help-red bg-red-50' : 'text-gray-700 hover:text-help-red hover:bg-gray-50'}` 
              : `w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-help-red justify-between`
            }
          `}
        >
          {getLabel(node)}
          {hasChildren && level === 1 && <ChevronDown className="ml-1 w-3 h-3 opacity-50" />}
          {hasChildren && level > 1 && <ChevronRight className="ml-2 w-4 h-4 opacity-50" />}
        </button>

        {/* Dropdown Container */}
        {hasChildren && (
          <div 
            className={`
              absolute bg-white rounded-xl shadow-xl border border-gray-100 overflow-visible py-2 w-60 z-50
              transition-all duration-200
              ${level === 1 
                ? 'left-0 mt-0 opacity-0 invisible group-hover/l1:opacity-100 group-hover/l1:visible translate-y-2 group-hover/l1:translate-y-0' 
                : 'left-full top-0 ml-1 opacity-0 invisible group-hover/l2:opacity-100 group-hover/l2:visible translate-x-2 group-hover/l2:translate-x-0'
              }
            `}
          >
            {visibleChildren.map((child) => renderDesktopMenuItem(child, level + 1, fullPath))}
          </div>
        )}
      </div>
    );
  };

  // --- Mobile Menu Render Helper (Accordion Style) ---
  const renderMobileMenuItem = (node: PageNode, level: number = 1, parentPath: string[] = []) => {
    if (node.isHidden) return null;

    // Filter out hidden children
    const visibleChildren = node.children?.filter(child => !child.isHidden) || [];
    const hasChildren = visibleChildren.length > 0;
    const isExpanded = expandedMobileKeys.includes(node.id);
    const isActive = currentPath.includes(node.id);
    const paddingLeft = level === 1 ? 'pl-0' : level === 2 ? 'pl-4' : 'pl-8';
    
    // Background style for different levels to visual hierarchy
    const bgClass = level === 1 ? 'border-b border-gray-50' : '';

    return (
      <div key={node.id} className={`${bgClass}`}>
        <div className={`flex items-center justify-between py-3 pr-4 ${paddingLeft}`}>
          <button
            onClick={() => {
              if (hasChildren) {
                toggleMobileExpand(node.id);
              } else {
                handleNavClick(node, parentPath);
              }
            }}
            className={`flex-1 text-left font-bold flex items-center ${
              isActive ? 'text-help-red' : level === 1 ? 'text-gray-800 text-base' : 'text-gray-600 text-sm'
            }`}
          >
            {getLabel(node)}
          </button>
          
          {hasChildren && (
            <button 
              onClick={(e) => {
                e.stopPropagation(); // Prevent navigation, just toggle
                toggleMobileExpand(node.id);
              }}
              className="p-2 -mr-2 text-gray-400 hover:text-help-red transition-colors"
            >
              <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-help-red' : ''}`} />
            </button>
          )}
        </div>

        {/* Mobile Children Container with Smooth Expansion Logic */}
        {hasChildren && isExpanded && (
          <div className="flex flex-col pb-3 animate-fade-in">
            {node.type !== 'category' && node.id !== 'empower' && (
               <button
                  onClick={() => handleNavClick(node, parentPath)}
                  className={`text-left text-sm font-medium text-help-red py-2 pr-4 ${level === 1 ? 'pl-4' : level === 2 ? 'pl-8' : 'pl-12'} flex items-center bg-red-50/50 rounded-r-lg mr-4 mb-2`}
               >
                  <ArrowRight className="w-3 h-3 mr-2"/> 
                  {t('浏览概览', 'Overview')}
               </button>
            )}
            
            {visibleChildren.map(child => renderMobileMenuItem(child, level + 1, [...parentPath, node.id]))}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center cursor-pointer mr-4" onClick={() => onNavigate(['home'])}>
              <img 
                src="https://i0.wp.com/university.help.edu.my/wp-content/uploads/2023/07/HU-logo-v1.png" 
                alt="HELP University" 
                className="h-10 lg:h-12 w-auto object-contain hover:opacity-90 transition-opacity"
              />
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
              {structure.map((node) => {
                 if (node.id === 'home') return null; 
                 return renderDesktopMenuItem(node);
              })}
            </div>
              
            {/* Desktop Right Buttons */}
            <div className="hidden lg:flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200 flex-shrink-0">
                {/* Language Switcher */}
                <button 
                  onClick={toggleLanguage}
                  className="flex items-center text-xs font-bold text-gray-600 hover:text-help-red px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <Globe className="w-4 h-4 mr-1"/>
                  {language === 'zh' ? 'EN' : '中文'}
                </button>

                <button 
                  onClick={() => onNavigate(['admissions', 'how-to-apply'])}
                  className="bg-white text-red-700 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-red-700 hover:text-white transition-all shadow-md whitespace-nowrap hover:-translate-y-0.5 active:translate-y-0 border-2 border-red-700">
                  {t('开始申请', 'Apply Now')}
                </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center lg:hidden gap-3">
              <button 
                  onClick={toggleLanguage}
                  className="flex items-center text-xs font-bold text-gray-600 border border-gray-200 px-2 py-1 rounded"
                >
                  {language === 'zh' ? 'EN' : 'CN'}
              </button>
              <button
                onClick={() => setIsOpen(true)}
                className="text-gray-700 p-2 rounded-md hover:bg-gray-100 transition-colors"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= Mobile Side Drawer (Off-canvas) ================= */}
      {/* 1. Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] transition-opacity duration-300 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 2. Drawer Panel */}
      <div 
        className={`
          fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] shadow-2xl 
          transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 bg-white">
           <span className="font-serif font-bold text-lg text-help-dark">Menu</span>
           <button 
              onClick={() => setIsOpen(false)}
              className="p-2 -mr-2 text-gray-500 hover:text-help-red hover:bg-red-50 rounded-full transition-all"
           >
              <X className="h-6 w-6" />
           </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto py-4 px-6">
           <div className="flex flex-col">
              {/* Home Link explicitly */}
              <div className="border-b border-gray-50">
                 <button 
                    onClick={() => handleNavClick(structure.find(n => n.id === 'home')!)}
                    className={`w-full text-left py-3 font-bold text-base ${currentPath[0] === 'home' ? 'text-help-red' : 'text-gray-800'}`}
                 >
                    {t('首页 Home', 'Home')}
                 </button>
              </div>

              {/* Dynamic Structure */}
              {structure.map((node) => {
                 if (node.id === 'home') return null;
                 return renderMobileMenuItem(node);
              })}
           </div>
        </div>

        {/* Footer / CTA Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-200 safe-area-bottom">
           <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => {
                   onNavigate(['admissions', 'how-to-apply']);
                   setIsOpen(false);
                }}
                className="bg-red-700 text-white py-3 rounded-lg font-bold text-sm shadow-lg hover:bg-red-800 transition-colors flex items-center justify-center"
              >
                 <ArrowRight className="w-4 h-4 mr-1.5"/> {t('开始申请', 'Apply')}
              </button>
              <button 
                onClick={() => {
                   onNavigate(['contact']);
                   setIsOpen(false);
                }}
                className="bg-white border border-gray-300 text-gray-700 py-3 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors"
              >
                 {t('在线咨询', 'Contact')}
              </button>
           </div>
           <p className="text-[10px] text-gray-400 text-center mt-4">
              © 2024 HELP University
           </p>
        </div>
      </div>
    </>
  );
};
