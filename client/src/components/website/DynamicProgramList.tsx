import React, { useState } from 'react';
import { ArrowRight, BookOpen, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { useProgramClick } from '@/hooks/useProgramClick';
import { trpc } from '@/lib/trpc';

interface DynamicProgramListProps {
  faculty: string;
  /** Tab config: key is subType value, label is display text */
  tabs: { key: string; labelZh: string; labelEn: string }[];
  /** Accent color class for hover effects, e.g. "help-red", "cyan-500" */
  accentColor?: string;
  /** Section title */
  titleZh?: string;
  titleEn?: string;
  descZh?: string;
  descEn?: string;
}

export const DynamicProgramList: React.FC<DynamicProgramListProps> = ({
  faculty,
  tabs,
  accentColor = 'help-red',
  titleZh = '专业课程设置',
  titleEn = 'Programme Structure',
  descZh = '涵盖全领域的多元化课程体系',
  descEn = 'A diversified curriculum covering the full spectrum.',
}) => {
  const { language } = useLanguage();
  const { handleProgramClick } = useProgramClick();
  const [activeTab, setActiveTab] = useState(tabs[0]?.key || 'degree');

  const { data: allPrograms, isLoading } = trpc.programs.listAll.useQuery();

  // Filter programs for this faculty
  const facultyPrograms = (allPrograms || []).filter(p => p.faculty === faculty);

  // Group by subType
  const programsByTab = (subType: string) =>
    facultyPrograms.filter(p => p.subType === subType || (!p.subType && subType === 'degree'));

  const currentPrograms = programsByTab(activeTab);

  const title = language === 'zh' ? titleZh : titleEn;
  const desc = language === 'zh' ? descZh : descEn;

  return (
    <div id="programmes" className="max-w-7xl mx-auto px-4 py-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-help-dark mb-4">{title}</h2>
          <p className="text-slate-500 text-lg">{desc}</p>
        </div>

        {tabs.length > 1 && (
          <div className="flex bg-slate-100 p-1 rounded-lg mt-6 md:mt-0">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${
                  activeTab === tab.key
                    ? 'bg-white text-help-red shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {language === 'zh' ? tab.labelZh : tab.labelEn}
              </button>
            ))}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : currentPrograms.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          {language === 'zh' ? '暂无课程' : 'No programmes available'}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {currentPrograms.map(prog => {
            const name = language === 'zh' ? prog.name : (prog.nameEn || prog.name);
            const nameSecondary = language === 'zh' ? (prog.nameEn || '') : '';
            const tags = language === 'zh'
              ? (prog.tags ? JSON.parse(prog.tags) : [])
              : (prog.tagsEn ? JSON.parse(prog.tagsEn) : (prog.tags ? JSON.parse(prog.tags) : []));
            const desc = language === 'zh' ? (prog.description || '') : (prog.descriptionEn || prog.description || '');

            return (
              <div
                key={prog.id}
                className={`bg-white border border-slate-100 rounded-xl p-6 hover:shadow-lg hover:border-${accentColor}/30 transition-all group cursor-pointer`}
                onClick={() => handleProgramClick(prog.nameEn || prog.name, prog.name)}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 bg-slate-50 rounded-lg text-slate-500 group-hover:bg-${accentColor} group-hover:text-white transition-colors`}>
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <ArrowRight className={`w-5 h-5 text-slate-300 group-hover:text-${accentColor} group-hover:translate-x-1 transition-all`} />
                </div>
                <h3 className="font-bold text-lg text-help-dark mb-1">{name}</h3>
                {nameSecondary && (
                  <p className="text-xs text-slate-500 font-medium mb-2">{nameSecondary}</p>
                )}
                {desc && (
                  <p className="text-sm text-slate-600 leading-relaxed mb-3 line-clamp-2">{desc}</p>
                )}
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag: string, tIdx: number) => (
                      <span
                        key={tIdx}
                        className="text-[10px] bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
