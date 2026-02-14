import React, { useEffect } from 'react';
import { HashRouter, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/website/Navbar';
import { Footer } from '@/components/website/Footer';
import { LanguageProvider } from '@/contexts/website/LanguageContext';
import { HomeView } from '@/components/website/views/HomeView';
import { AccountingView } from '@/components/website/views/AccountingView';
import { EliteView } from '@/components/website/views/EliteView';
import { ProjectPlanView } from '@/components/website/views/ProjectPlanView';
import { FacultiesView } from '@/components/website/views/FacultiesView';
import { ContactView } from '@/components/website/views/ContactView';
import { AccreditationView } from '@/components/website/views/AccreditationView';
import { StandardPageView } from '@/components/website/views/StandardPageView';
import { BusinessFacultyView } from '@/components/website/views/BusinessFacultyView';
import { CommunicationFacultyView } from '@/components/website/views/CommunicationFacultyView';
import { BehavioralFacultyView } from '@/components/website/views/BehavioralFacultyView';
import { ComputingFacultyView } from '@/components/website/views/ComputingFacultyView';
import { EducationFacultyView } from '@/components/website/views/EducationFacultyView';
import { HospitalityFacultyView } from '@/components/website/views/HospitalityFacultyView';
import { CriminologyFacultyView } from '@/components/website/views/CriminologyFacultyView';
import { ApelQView } from '@/components/website/views/ApelQView';
import { ElmGraduateSchoolView } from '@/components/website/views/ElmGraduateSchoolView';
import { FoundationHMCView } from '@/components/website/views/FoundationHMCView';
import { HowToApplyView } from '@/components/website/views/HowToApplyView';
import { FeesScholarshipsView } from '@/components/website/views/FeesScholarshipsView';
import { OneStopEscortView } from '@/components/website/views/OneStopEscortView';
import { TransferPathwayView } from '@/components/website/views/TransferPathwayView';
import { LanguageSupportView } from '@/components/website/views/LanguageSupportView';
import { AccommodationView } from '@/components/website/views/AccommodationView';
import { StudentActivitiesView } from '@/components/website/views/StudentActivitiesView';
import { InternationalStudentLifeView } from '@/components/website/views/InternationalStudentLifeView';
import { AlumniStoriesView } from '@/components/website/views/AlumniStoriesView';
import { OverviewView } from '@/components/website/views/OverviewView';
import { MissionVisionView } from '@/components/website/views/MissionVisionView';
import { LeadershipView } from '@/components/website/views/LeadershipView';
import { AdmissionRequirementsView } from '@/components/website/views/AdmissionRequirementsView';
import { VisaArrivalView } from '@/components/website/views/VisaArrivalView';
import { AdmissionsFAQView } from '@/components/website/views/AdmissionsFAQView';
import { DownloadsView } from '@/components/website/views/DownloadsView';
import { LearningSupportResourcesView } from '@/components/website/views/LearningSupportResourcesView';
import { SafetySupportView } from '@/components/website/views/SafetySupportView';
import { CampusServicesView } from '@/components/website/views/CampusServicesView';
import { NewsListView } from '@/components/website/views/NewsListView';
import { EliteVillaView } from '@/components/website/views/EliteVillaView';
import { AcademicsOverview } from '@/components/website/views/AcademicsOverview';
import { AdmissionsOverview } from '@/components/website/views/AdmissionsOverview';
import { EliteProgramApplicationView } from '@/components/website/views/EliteProgramApplicationView';
import { LanguageExamsView } from '@/components/website/views/LanguageExamsView';
import { IntensiveClassView } from '@/components/website/views/IntensiveClassView';
import { ProgramDetailView } from '@/components/website/views/ProgramDetailView';

// Types
interface PageNode {
  id: string;
  label: string;
  labelEn: string;
  type: 'page' | 'category' | 'custom';
  componentKey?: string;
  children?: PageNode[];
  isHidden?: boolean;
}

// Site Structure Definition
const SITE_STRUCTURE: PageNode[] = [
  { id: 'home', label: '首页', labelEn: 'Home', type: 'page', componentKey: 'HomeView' },
  
  {
    id: 'about',
    label: '学校概览',
    labelEn: 'About Us',
    type: 'category',
    children: [
      { id: 'overview', label: '学校简介', labelEn: 'University Overview', type: 'custom', componentKey: 'OverviewView' },
      { id: 'mission', label: '办学理念', labelEn: 'Vision & Mission', type: 'custom', componentKey: 'MissionVisionView' },
      { id: 'accreditation', label: '认证与排名', labelEn: 'Awards & Accreditation', type: 'custom', componentKey: 'AccreditationView' },
      { id: 'leadership', label: '领导团队', labelEn: 'Leadership', type: 'custom', componentKey: 'LeadershipView' }
    ]
  },

  {
    id: 'academics',
    label: '学术与院系',
    labelEn: 'Academics',
    type: 'category',
    children: [
       { id: 'overview', label: '学术概览', labelEn: 'Academic Overview', type: 'custom', componentKey: 'AcademicsOverview' },
       { 
         id: 'faculties', 
         label: '本科', 
         labelEn: 'Undergraduate',
         type: 'custom', 
         componentKey: 'FacultiesView',
         children: [
            { id: 'business', label: '商业、经济与会计学院', labelEn: 'Faculty of Business', type: 'custom', componentKey: 'BusinessFacultyView' },
            { id: 'communication', label: '传播、媒体与创意产业学院', labelEn: 'Faculty of Communication', type: 'custom', componentKey: 'CommunicationFacultyView' },
            { id: 'behavioral', label: '行为科学学院 (心理学)', labelEn: 'Faculty of Behavioral Sciences', type: 'custom', componentKey: 'BehavioralFacultyView' },
            { id: 'computing', label: '计算与数字技术学院', labelEn: 'Faculty of Computing', type: 'custom', componentKey: 'ComputingFacultyView' },
            { id: 'education', label: '教育与语言学院', labelEn: 'Faculty of Education', type: 'custom', componentKey: 'EducationFacultyView' },
            { id: 'hospitality', label: '酒店与旅游学院', labelEn: 'School of Hospitality', type: 'custom', componentKey: 'HospitalityFacultyView' },
            { id: 'criminology', label: '犯罪与犯罪学研究所', labelEn: 'Institute of Crime & Criminology', type: 'custom', componentKey: 'CriminologyFacultyView' }
         ]
       },
       { id: 'postgraduate-elm', label: '硕士博士', labelEn: 'Postgraduate & PhD (ELM)', type: 'custom', componentKey: 'ElmGraduateSchoolView' },
       { id: 'foundation-hmc', label: '预科中心', labelEn: 'Foundation (HMC)', type: 'custom', componentKey: 'FoundationHMCView' },
       { id: 'accounting-centre', label: '专升本硕中心', labelEn: 'Accounting Centre', type: 'custom', componentKey: 'AccountingView' },
       { id: 'apel-q', label: 'APEL.Q (经验认证)', labelEn: 'APEL.Q (Work Experience)', type: 'custom', componentKey: 'ApelQView' },
       { id: 'learning-support', label: '学习支持与资源', labelEn: 'Learning Support', type: 'custom', componentKey: 'LearningSupportResourcesView' },
    ]
  },

  {
    id: 'admissions',
    label: '招生与申请',
    labelEn: 'Admissions',
    type: 'category',
    children: [
       { id: 'overview', label: '招生概览', labelEn: 'Admissions Overview', type: 'custom', componentKey: 'AdmissionsOverview' },
       { id: 'how-to-apply', label: '申请流程', labelEn: 'How to Apply', type: 'custom', componentKey: 'HowToApplyView' },
       { id: 'requirements', label: '入学要求', labelEn: 'Entry Requirements', type: 'custom', componentKey: 'AdmissionRequirementsView' },
       { id: 'visa', label: '签证与入境', labelEn: 'Visa & Arrival', type: 'custom', componentKey: 'VisaArrivalView' },
       { id: 'faq', label: '常见问题', labelEn: 'FAQ', type: 'custom', componentKey: 'AdmissionsFAQView' }
    ]
  },

  {
     id: 'empower',
     label: '精英赋能',
     labelEn: 'Elite Empower',
     type: 'custom',
     componentKey: 'EliteView', 
     children: [
        { id: 'overview', label: '精英赋能中心', labelEn: 'Elite Empowerment Centre', type: 'custom', componentKey: 'EliteView' },
        { id: 'degree', label: '主推：会计专升本硕', labelEn: 'Accounting Pathway', type: 'custom', componentKey: 'AccountingView' },
        { id: 'transfer', label: '名校跳板精英计划', labelEn: 'Elite Transfer Pathway', type: 'custom', componentKey: 'TransferPathwayView' },
        { id: 'one-stop', label: '一站式留学护航', labelEn: 'One-Stop Support', type: 'custom', componentKey: 'OneStopEscortView' },
        { id: 'language', label: 'MUET/IELTS英语提升', labelEn: 'English Mastery', type: 'custom', componentKey: 'LanguageSupportView' },
        { id: 'prep', label: '助学预备计划', labelEn: 'Study Prep Plan', type: 'custom', componentKey: 'ProjectPlanView' }, 
        { id: 'intensive', label: '密集速成班', labelEn: 'Intensive Class', type: 'custom', componentKey: 'IntensiveClassView' },
        { id: 'apply', label: '精英赋能报名', labelEn: 'Apply Now', type: 'custom', componentKey: 'EliteProgramApplicationView' }
     ]
  },

  {
     id: 'campus',
     label: '学生生活',
     labelEn: 'Campus Life',
     type: 'category',
     children: [
        { id: 'international', label: '生活概览', labelEn: 'Life Overview', type: 'custom', componentKey: 'InternationalStudentLifeView' },
        { 
          id: 'life', 
          label: '住宿环境', 
          labelEn: 'Accommodation',
          type: 'custom', 
          componentKey: 'AccommodationView',
          children: [
            { id: 'villa', label: '精英赋能别墅详情', labelEn: 'Elite Villa Details', type: 'custom', componentKey: 'EliteVillaView', isHidden: true }
          ]
        },
        { id: 'services', label: '校园服务', labelEn: 'Campus Services', type: 'custom', componentKey: 'CampusServicesView' },
        { id: 'safety', label: '安全与支持', labelEn: 'Safety & Support', type: 'custom', componentKey: 'SafetySupportView' },
        { id: 'activities', label: '学生活动', labelEn: 'Student Activities', type: 'custom', componentKey: 'StudentActivitiesView' }
     ]
  },

  {
     id: 'news',
     label: '校园与资讯',
     labelEn: 'News & Events',
     type: 'category',
     children: [
        { id: 'news-list', label: '新闻资讯', labelEn: 'Latest News', type: 'custom', componentKey: 'NewsListView' },
        { id: 'alumni', label: '校友风采', labelEn: 'Alumni Stories', type: 'custom', componentKey: 'AlumniStoriesView' }
     ]
  },

  { id: 'contact', label: '联系我们', labelEn: 'Contact Us', type: 'custom', componentKey: 'ContactView' }
];

const WebsiteContent = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const getPathFromLocation = (): string[] => {
    const path = location.pathname.split('/').filter(Boolean);
    if (path.length === 0) return ['home'];
    return path;
  };

  const currentPath = getPathFromLocation();

  useEffect(() => {
    const path = getPathFromLocation();
    
    if (location.pathname === '/') {
      navigate('/home', { replace: true });
      return;
    }

    if (path.length === 1) {
      const topId = path[0];
      let redirect = '';
      if (topId === 'about') redirect = '/about/overview';
      else if (topId === 'academics') redirect = '/academics/overview';
      else if (topId === 'admissions') redirect = '/admissions/overview';
      else if (topId === 'campus') redirect = '/campus/international';
      else if (topId === 'news') redirect = '/news/news-list';
      else if (topId === 'empower') redirect = '/empower/overview';
      
      if (redirect) {
        navigate(redirect, { replace: true });
      }
    }
  }, [location.pathname, navigate]);

  const navigateTo = (path: string[]) => {
    let targetPath = path;
    const topLevelId = path[0];

    if (path.length === 1) {
       if (topLevelId === 'about') targetPath = ['about', 'overview'];
       else if (topLevelId === 'academics') targetPath = ['academics', 'overview'];
       else if (topLevelId === 'admissions') targetPath = ['admissions', 'overview'];
       else if (topLevelId === 'campus') targetPath = ['campus', 'international'];
       else if (topLevelId === 'news') targetPath = ['news', 'news-list'];
       else if (topLevelId === 'empower') targetPath = ['empower', 'overview'];
    }

    navigate('/' + targetPath.join('/'));
    window.scrollTo(0, 0);
  };

  const getCurrentNode = (path: string[], nodes: PageNode[]): PageNode | undefined => {
    if (path.length === 0) return undefined;
    const [head, ...tail] = path;
    const node = nodes.find(n => n.id === head);
    
    if (!node) return undefined;
    
    if (tail.length === 0 || !node.children?.find(c => c.id === tail[0])) {
       return node;
    }
    
    return getCurrentNode(tail, node.children);
  };

  const activeNode = getCurrentNode(currentPath, SITE_STRUCTURE) || SITE_STRUCTURE[0];
  
  let sidebarSiblings: PageNode[] = [];
  let sidebarParent: PageNode | undefined;
  
  if (currentPath.length > 0) {
      const root = SITE_STRUCTURE.find(n => n.id === currentPath[0]);
      if (root) {
          if (currentPath.length >= 2) {
             const l1 = root;
             const l2 = root.children?.find(c => c.id === currentPath[1]);
             
             if (currentPath.length === 2) {
                sidebarParent = l1;
                sidebarSiblings = (l1.children || []).filter(c => !c.isHidden);
             } else if (currentPath.length === 3 && l2) {
                sidebarParent = l2;
                sidebarSiblings = (l2.children || []).filter(c => !c.isHidden);
             }
          }
      }
  }

  const renderView = () => {
    // Handle /program/:id route
    if (currentPath[0] === 'program' && currentPath[1]) {
      const programId = parseInt(currentPath[1]);
      if (!isNaN(programId)) {
        return (
          <ProgramDetailView
            programId={programId}
            onBack={() => { navigate('/academics/faculties'); window.scrollTo(0, 0); }}
          />
        );
      }
    }

    if (activeNode.componentKey === 'HomeView') return <HomeView setView={(id) => {
        if (id === 'accounting-special') navigateTo(['empower', 'degree']);
        else if (id === 'empower-language') navigateTo(['empower', 'language']);
        else if (id === 'empower-transfer') navigateTo(['empower', 'transfer']);
        else if (id === 'empower-onestop') navigateTo(['empower', 'one-stop']);
        else if (id === 'prep') navigateTo(['empower', 'prep']);
        else if (id === 'intensive') navigateTo(['empower', 'intensive']);
        else if (id === 'empower') navigateTo(['empower']);
        
        else if (id.startsWith('news-detail-')) {
           const newsId = id.replace('news-detail-', '');
           navigateTo(['news', 'news-list', newsId]);
        }
        
        else if (id.startsWith('faculty-')) {
           const facultyId = id.replace('faculty-', '');
           navigateTo(['academics', 'faculties', facultyId]);
        }
        
        else if (id === 'pathway-foundation') navigateTo(['academics', 'foundation-hmc']);
        else if (id === 'pathway-degree') navigateTo(['academics', 'faculties']); 
        else if (id === 'pathway-postgrad') navigateTo(['academics', 'postgraduate-elm']);

        else if (id === 'life-accommodation') navigateTo(['campus', 'life']);
        else if (id === 'life-activities') navigateTo(['campus', 'activities']);
        else if (id === 'campus') navigateTo(['campus']);

        else if (id === 'admissions') navigateTo(['admissions']);
        else if (id === 'contact') navigateTo(['contact']);
        else if (id === 'about') navigateTo(['about']);
        else if (id === 'academics') navigateTo(['academics']);
        
        else navigateTo([id]);
    }} />;
    
    if (activeNode.componentKey === 'AccountingView') return <AccountingView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'EliteView') return <EliteView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'ProjectPlanView') return <ProjectPlanView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'FacultiesView') return <FacultiesView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'ContactView') return <ContactView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AccreditationView') return <AccreditationView />;
    if (activeNode.componentKey === 'BusinessFacultyView') return <BusinessFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'CommunicationFacultyView') return <CommunicationFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'BehavioralFacultyView') return <BehavioralFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'ComputingFacultyView') return <ComputingFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'EducationFacultyView') return <EducationFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'HospitalityFacultyView') return <HospitalityFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'CriminologyFacultyView') return <CriminologyFacultyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'ApelQView') return <ApelQView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'ElmGraduateSchoolView') return <ElmGraduateSchoolView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'FoundationHMCView') return <FoundationHMCView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'HowToApplyView') return <HowToApplyView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'FeesScholarshipsView') return <FeesScholarshipsView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'OneStopEscortView') return <OneStopEscortView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'TransferPathwayView') return <TransferPathwayView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'LanguageSupportView') return <LanguageSupportView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AccommodationView') return <AccommodationView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'StudentActivitiesView') return <StudentActivitiesView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'InternationalStudentLifeView') return <InternationalStudentLifeView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AlumniStoriesView') return <AlumniStoriesView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'OverviewView') return <OverviewView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'MissionVisionView') return <MissionVisionView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'LeadershipView') return <LeadershipView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AdmissionRequirementsView') return <AdmissionRequirementsView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'VisaArrivalView') return <VisaArrivalView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AdmissionsFAQView') return <AdmissionsFAQView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'DownloadsView') return <DownloadsView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'LearningSupportResourcesView') return <LearningSupportResourcesView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'SafetySupportView') return <SafetySupportView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'CampusServicesView') return <CampusServicesView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'NewsListView') return <NewsListView onNavigate={navigateTo} currentPath={currentPath} />;
    if (activeNode.componentKey === 'EliteVillaView') return <EliteVillaView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AcademicsOverview') return <AcademicsOverview onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'AdmissionsOverview') return <AdmissionsOverview onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'EliteProgramApplicationView') return <EliteProgramApplicationView />;
    if (activeNode.componentKey === 'LanguageExamsView') return <LanguageExamsView onNavigate={navigateTo} />;
    if (activeNode.componentKey === 'IntensiveClassView') return <IntensiveClassView onNavigate={navigateTo} />;

    return (
      <StandardPageView 
        currentNode={activeNode} 
        parentNode={sidebarParent}
        siblings={sidebarSiblings}
        onNavigate={navigateTo}
        rootPath={currentPath.slice(0, -1).join('/')}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
      <Navbar 
        structure={SITE_STRUCTURE} 
        currentPath={currentPath} 
        onNavigate={navigateTo} 
      />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
};

export default function Website() {
  return (
    <LanguageProvider>
      <HashRouter>
        <WebsiteContent />
      </HashRouter>
    </LanguageProvider>
  );
}
