import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  GraduationCap, 
  Calendar, 
  DollarSign, 
  CheckCircle,
  Briefcase,
  BookOpen,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '@/contexts/website/LanguageContext';
import { trpc } from '@/lib/trpc';

interface ProgramDetailViewProps {
  programId: number;
  onBack: () => void;
}

export const ProgramDetailView: React.FC<ProgramDetailViewProps> = ({ programId, onBack }) => {
  const { language } = useLanguage();
  
  // Fetch program details from API
  const { data: program, isLoading, error } = trpc.programs.get.useQuery({ id: programId });
  
  // Record page view mutation
  const recordViewMutation = trpc.analytics.recordView.useMutation();
  
  // Record page view when component mounts
  useEffect(() => {
    recordViewMutation.mutate({
      contentType: 'program',
      contentId: programId,
      userAgent: navigator.userAgent,
      referrer: document.referrer,
    });
  }, [programId]);

  const t = {
    zh: {
      back: '返回',
      duration: '学制',
      credits: '学分',
      intake: '入学时间',
      tuition: '学费',
      requirements: '入学要求',
      career: '就业前景',
      overview: '课程概述',
      details: '课程详情',
      loading: '加载中...',
      error: '加载失败',
      noContent: '该课程详情正在完善中，请稍后再来查看。',
      contactUs: '如有疑问，请联系我们获取更多信息。'
    },
    en: {
      back: 'Back',
      duration: 'Duration',
      credits: 'Credits',
      intake: 'Intake',
      tuition: 'Tuition Fee',
      requirements: 'Entry Requirements',
      career: 'Career Prospects',
      overview: 'Program Overview',
      details: 'Program Details',
      loading: 'Loading...',
      error: 'Failed to load',
      noContent: 'Program details are being updated. Please check back later.',
      contactUs: 'For inquiries, please contact us for more information.'
    }
  }[language];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-help-red mx-auto mb-4" />
          <p className="text-slate-600">{t.loading}</p>
        </div>
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 mb-4">{t.error}</p>
          <button 
            onClick={onBack}
            className="px-4 py-2 bg-help-red text-white rounded-lg hover:bg-red-700"
          >
            {t.back}
          </button>
        </div>
      </div>
    );
  }

  const name = language === 'zh' ? program.name : (program.nameEn || program.name);
  const description = language === 'zh' ? program.description : (program.descriptionEn || program.description);
  const content = language === 'zh' ? program.contentZh : (program.contentEn || program.contentZh);
  const duration = language === 'zh' ? program.duration : (program.durationEn || program.duration);
  const tuitionFee = language === 'zh' ? program.tuitionFee : (program.tuitionFeeEn || program.tuitionFee);
  const requirements = language === 'zh' ? program.requirements : (program.requirementsEn || program.requirements);
  const careerProspects = language === 'zh' ? program.careerProspects : (program.careerProspectsEn || program.careerProspects);
  const tags = program.tags ? JSON.parse(program.tags) : [];
  const tagsEn = program.tagsEn ? JSON.parse(program.tagsEn) : [];
  const displayTags = language === 'zh' ? tags : (tagsEn.length > 0 ? tagsEn : tags);

  const hasDetailedContent = content || requirements || careerProspects;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="relative h-[300px] md:h-[400px] bg-gradient-to-br from-help-red to-red-800">
        {program.coverImage && (
          <img 
            src={program.coverImage} 
            alt={name}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full hover:bg-white/30 transition-all z-10"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.back}
        </button>

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-help-gold text-slate-900 text-xs font-semibold rounded-full">
                {program.programType === 'undergraduate' 
                  ? (language === 'zh' ? '本科课程' : 'Undergraduate')
                  : (language === 'zh' ? '硕博课程' : 'Postgraduate')
                }
              </span>
              <span className="px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full">
                {program.faculty}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {name}
            </h1>
            {displayTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {displayTags.map((tag: string, index: number) => (
                  <span key={index} className="px-3 py-1 bg-white/10 text-white/90 text-sm rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {duration && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <Clock className="w-6 h-6 text-help-red mb-2" />
              <p className="text-xs text-slate-500 mb-1">{t.duration}</p>
              <p className="font-semibold text-slate-900">{duration}</p>
            </div>
          )}
          {program.credits && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <GraduationCap className="w-6 h-6 text-help-red mb-2" />
              <p className="text-xs text-slate-500 mb-1">{t.credits}</p>
              <p className="font-semibold text-slate-900">{program.credits}</p>
            </div>
          )}
          {program.intakeMonths && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <Calendar className="w-6 h-6 text-help-red mb-2" />
              <p className="text-xs text-slate-500 mb-1">{t.intake}</p>
              <p className="font-semibold text-slate-900">{program.intakeMonths}</p>
            </div>
          )}
          {tuitionFee && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
              <DollarSign className="w-6 h-6 text-help-red mb-2" />
              <p className="text-xs text-slate-500 mb-1">{t.tuition}</p>
              <p className="font-semibold text-slate-900">{tuitionFee}</p>
            </div>
          )}
        </div>

        {hasDetailedContent ? (
          <>
            {/* Overview */}
            {description && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-help-red" />
                  {t.overview}
                </h2>
                <p className="text-slate-700 leading-relaxed">{description}</p>
              </div>
            )}

            {/* Detailed Content */}
            {content && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">{t.details}</h2>
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>
            )}

            {/* Entry Requirements */}
            {requirements && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-help-red" />
                  {t.requirements}
                </h2>
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700"
                  dangerouslySetInnerHTML={{ __html: requirements }}
                />
              </div>
            )}

            {/* Career Prospects */}
            {careerProspects && (
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Briefcase className="w-6 h-6 text-help-red" />
                  {t.career}
                </h2>
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-slate-900 prose-p:text-slate-700"
                  dangerouslySetInnerHTML={{ __html: careerProspects }}
                />
              </div>
            )}
          </>
        ) : (
          /* No Content Placeholder */
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-slate-100 text-center">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">{t.noContent}</h3>
            <p className="text-slate-500">{t.contactUs}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgramDetailView;
