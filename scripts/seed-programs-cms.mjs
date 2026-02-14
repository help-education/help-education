/**
 * Seed script: Insert all hardcoded programs from faculty views into the CMS database.
 * Run on ECS server: node scripts/seed-programs-cms.mjs
 */
import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL || 'mysql://root:HelpEdu2026!@localhost:3306/help_education_cms';

const programs = [
  // ==================== Business Faculty (business) ====================
  // Undergraduate - Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (会计)', nameEn: 'Bachelor of Business (Accounting)', tags: '["ACCA 9门豁免","CPA认证"]', tagsEn: '["ACCA 9 Papers Exemption","CPA Accredited"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (金融)', nameEn: 'Bachelor of Business (Finance)', tags: '["CFA 课程对标","Bloomberg实训"]', tagsEn: '["CFA Aligned","Bloomberg Lab"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (国际商务)', nameEn: 'Bachelor of Business (International Business)', tags: '["跨文化管理","全球战略"]', tagsEn: '["Cross-Cultural Mgmt","Global Strategy"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (市场营销)', nameEn: 'Bachelor of Business (Marketing)', tags: '["数字营销","品牌管理"]', tagsEn: '["Digital Marketing","Brand Mgmt"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (人力资源)', nameEn: 'Bachelor of Business (Human Resource)', tags: '["组织行为","人才管理"]', tagsEn: '["Org Behavior","Talent Mgmt"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (创业学)', nameEn: 'Bachelor of Business (Entrepreneurship)', tags: '["商业计划","创新孵化"]', tagsEn: '["Business Plan","Innovation"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '商业学士 (商业分析)', nameEn: 'Bachelor of Business (Business Analytics)', tags: '["大数据","决策科学"]', tagsEn: '["Big Data","Decision Science"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '经济学学士', nameEn: 'Bachelor of Economics', tags: '["宏观经济","计量经济学"]', tagsEn: '["Macroeconomics","Econometrics"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'business', name: '管理学学士 (心理学)', nameEn: 'Bachelor of Management (Psychology)', tags: '["跨学科","组织心理"]', tagsEn: '["Interdisciplinary","Org Psychology"]' },
  // Undergraduate - Diploma
  { programType: 'undergraduate', subType: 'diploma', faculty: 'business', name: '商业文凭', nameEn: 'Diploma in Business', tags: '["通用基础"]', tagsEn: '["General Foundation"]' },
  { programType: 'undergraduate', subType: 'diploma', faculty: 'business', name: '会计文凭', nameEn: 'Diploma in Accounting', tags: '["会计衔接"]', tagsEn: '["Accounting Pathway"]' },

  // ==================== Computing Faculty (computing) ====================
  // Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: 'IT 学士 (数据分析)', nameEn: 'Bachelor of IT (Data Analytics)', tags: '["SAS Certificate","Big Data"]', tagsEn: '["SAS Certificate","Big Data"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: '计算机科学 (人工智能)', nameEn: 'Computer Science (Artificial Intelligence)', tags: '["Machine Learning","Python"]', tagsEn: '["Machine Learning","Python"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: 'IT 学士 (网络安全)', nameEn: 'Bachelor of IT (Cybersecurity)', tags: '["Ethical Hacking","Security+"]', tagsEn: '["Ethical Hacking","Security+"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: 'IT 学士 (软件工程)', nameEn: 'Bachelor of IT (Software Engineering)', tags: '["全栈开发","敏捷开发"]', tagsEn: '["Full-Stack","Agile"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: 'IT 学士 (移动计算)', nameEn: 'Bachelor of IT (Mobile Computing)', tags: '["iOS/Android","IoT"]', tagsEn: '["iOS/Android","IoT"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'computing', name: '信息技术学士 (荣誉)', nameEn: 'Bachelor of IT (Hons)', tags: '["通识IT"]', tagsEn: '["General IT"]' },
  // Diploma
  { programType: 'undergraduate', subType: 'diploma', faculty: 'computing', name: '信息技术文凭', nameEn: 'Diploma in IT', tags: '["编程基础","网络技术"]', tagsEn: '["Programming","Networking"]' },

  // ==================== Behavioral/Psychology Faculty (psychology) ====================
  // Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'psychology', name: '心理学学士 (荣誉)', nameEn: 'Bachelor of Psychology (Hons)', tags: '["3年制","含实习","BPS 认证路径"]', tagsEn: '["3 Years","Internship","BPS Pathway"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'psychology', name: '商业心理学学士 (荣誉)', nameEn: 'Bachelor of Business Psychology (Hons)', tags: '["3年制","跨学科应用","高就业率"]', tagsEn: '["3 Years","Interdisciplinary","High Employability"]' },
  // Master
  { programType: 'postgraduate', subType: 'master', faculty: 'psychology', name: '临床心理学硕士', nameEn: 'Master of Clinical Psychology', tags: '["专业资格"]', tagsEn: '["Professional"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'psychology', name: '心理辅导硕士', nameEn: 'Master of Counseling', tags: '["注册辅导员"]', tagsEn: '["Registered"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'psychology', name: '管理心理学硕士', nameEn: 'Master of Managerial Psychology', tags: '["职场应用"]', tagsEn: '["Corporate"]' },
  // Research
  { programType: 'postgraduate', subType: 'research', faculty: 'psychology', name: '心理学哲学硕士', nameEn: 'Master of Philosophy (Psychology)', tags: '["研究型"]', tagsEn: '["Research"]' },
  // PhD
  { programType: 'postgraduate', subType: 'phd', faculty: 'psychology', name: '心理学博士 (PhD)', nameEn: 'Doctor of Philosophy (Psychology)', tags: '["最高学位"]', tagsEn: '["Doctorate"]' },

  // ==================== Communication Faculty (communication) ====================
  // Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'communication', name: '传播学学士 (媒体研究)', nameEn: 'Bachelor of Communication (Media Studies)', tags: '["新闻写作","视频制作"]', tagsEn: '["News Writing","Video Production"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'communication', name: '传播学学士 (公共关系)', nameEn: 'Bachelor of Communication (Public Relations)', tags: '["危机管理","活动策划"]', tagsEn: '["Crisis Management","Event Planning"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'communication', name: '传播学学士 (营销传播)', nameEn: 'Bachelor of Communication (Marketing Comm)', tags: '["整合营销","数字广告"]', tagsEn: '["IMC","Digital Advertising"]' },
  // Diploma
  { programType: 'undergraduate', subType: 'diploma', faculty: 'communication', name: '传播学文凭', nameEn: 'Diploma in Communication', tags: '["大众传播基础"]', tagsEn: '["Mass Comm Foundation"]' },

  // ==================== Education Faculty (education) ====================
  // Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'education', name: '幼儿教育学士 (荣誉)', nameEn: 'Bachelor of Early Childhood Education (Hons)', tags: '["3年制","含幼儿园实习","高需求专业"]', tagsEn: '["3 Years","Kindergarten Internship","High Demand"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'education', name: '教育学学士 (TESL) (荣誉)', nameEn: 'Bachelor of Education (TESL) (Hons)', tags: '["3年制","含教学实习","广阔就业前景"]', tagsEn: '["3 Years","Teaching Practicum","Global Prospects"]' },
  // Diploma
  { programType: 'undergraduate', subType: 'diploma', faculty: 'education', name: '幼儿教育文凭', nameEn: 'Diploma in Early Childhood Education', tags: '["2年制"]', tagsEn: '["2 Years"]' },
  // Master
  { programType: 'postgraduate', subType: 'master', faculty: 'education', name: '教育学硕士', nameEn: 'Master of Education (MEd)', tags: '["多方向可选"]', tagsEn: '["Specializations"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'education', name: '心理辅导硕士 (教育)', nameEn: 'Master of Counseling', tags: '["注册辅导员资格"]', tagsEn: '["Registered"]' },
  // PhD
  { programType: 'postgraduate', subType: 'phd', faculty: 'education', name: '教育学博士', nameEn: 'PhD in Education', tags: '["最高学位"]', tagsEn: '["Doctorate"]' },

  // ==================== Hospitality Faculty (hospitality) ====================
  // Degree
  { programType: 'undergraduate', subType: 'degree', faculty: 'hospitality', name: '国际酒店管理学士 (荣誉)', nameEn: 'Bachelor of Hospitality Management (Hons)', tags: '["3年制","含行业实习","高薪就业"]', tagsEn: '["3 Years","Internship","High Salary"]' },
  { programType: 'undergraduate', subType: 'degree', faculty: 'hospitality', name: '旅游管理学士 (荣誉)', nameEn: 'Bachelor of Tourism Management (Hons)', tags: '["3年制","全球视野","活动策划模块"]', tagsEn: '["3 Years","Global Vision","Events Module"]' },
  // Diploma
  { programType: 'undergraduate', subType: 'diploma', faculty: 'hospitality', name: '酒店管理文凭', nameEn: 'Diploma in Hotel Management', tags: '["2年制","实操课程"]', tagsEn: '["2 Years","Practical"]' },
  { programType: 'undergraduate', subType: 'diploma', faculty: 'hospitality', name: '旅游管理文凭', nameEn: 'Diploma in Tourism Management', tags: '["票务系统","导游实务"]', tagsEn: '["Ticketing","Tour Guiding"]' },

  // ==================== Criminology (criminology) ====================
  // Master
  { programType: 'postgraduate', subType: 'master', faculty: 'criminology', name: '经济犯罪管理理学硕士', nameEn: 'Master of Science in Economic Crime Management', tags: '["欺诈调查","反洗钱"]', tagsEn: '["Fraud Investigation","AML"]' },
  // PhD
  { programType: 'postgraduate', subType: 'phd', faculty: 'criminology', name: '犯罪学博士', nameEn: 'PhD in Criminology', tags: '["研究型","最高学位"]', tagsEn: '["Research","Doctorate"]' },

  // ==================== APEL.Q Programs (apelq) ====================
  { programType: 'postgraduate', subType: 'phd', faculty: 'apelq', name: '工商管理博士 (APEL.Q)', nameEn: 'Doctor of Business Administration (DBA) - APEL.Q', description: '专为资深企业高管与行业领袖设计。', descriptionEn: 'Designed for senior executives and industry leaders.', tags: '["APEL.Q","MQA认证","最高学位"]', tagsEn: '["APEL.Q","MQA Approved","Highest Degree"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'apelq', name: '工商管理硕士 (APEL.Q)', nameEn: 'Master of Business Administration (MBA) - APEL.Q', description: '适合中层管理者跃升。', descriptionEn: 'Ideal for mid-level managers.', tags: '["APEL.Q","MQA认证","热门"]', tagsEn: '["APEL.Q","MQA Approved","Popular"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'apelq', name: '创业学硕士 (APEL.Q)', nameEn: 'Master of Entrepreneurship - APEL.Q', description: '认可您的创业历程与商业实战成果。', descriptionEn: 'Recognize your entrepreneurial journey.', tags: '["APEL.Q","MQA认证","创业"]', tagsEn: '["APEL.Q","MQA Approved","Entrepreneurship"]' },
  { programType: 'postgraduate', subType: 'master', faculty: 'apelq', name: '经济犯罪管理理学硕士 (APEL.Q)', nameEn: 'MSc in Economic Crime Management - APEL.Q', description: '专注于反洗钱、反欺诈与合规领域。', descriptionEn: 'Focuses on AML, fraud, and compliance.', tags: '["APEL.Q","MQA认证","特色专业"]', tagsEn: '["APEL.Q","MQA Approved","Specialized"]' },
];

async function seed() {
  const url = new URL(DATABASE_URL.replace('mysql://', 'http://'));
  const connection = await mysql.createConnection({
    host: url.hostname,
    port: parseInt(url.port) || 3306,
    user: url.username,
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
  });

  console.log('Connected to database');

  // Check existing programs
  const [existing] = await connection.execute('SELECT nameEn FROM programs');
  const existingNames = new Set(existing.map(r => r.nameEn?.toLowerCase()));
  console.log(`Found ${existingNames.size} existing programs`);

  let inserted = 0;
  let skipped = 0;

  for (const prog of programs) {
    if (existingNames.has(prog.nameEn?.toLowerCase())) {
      console.log(`  SKIP (exists): ${prog.nameEn}`);
      skipped++;
      continue;
    }

    await connection.execute(
      `INSERT INTO programs (programType, subType, faculty, name, nameEn, tags, tagsEn, isEnabled, hasContent, sortOrder)
       VALUES (?, ?, ?, ?, ?, ?, ?, false, false, 0)`,
      [prog.programType, prog.subType || 'degree', prog.faculty, prog.name, prog.nameEn, prog.tags, prog.tagsEn]
    );
    console.log(`  INSERT: ${prog.nameEn}`);
    inserted++;
  }

  console.log(`\nDone! Inserted: ${inserted}, Skipped: ${skipped}`);
  await connection.end();
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
