import mysql from "mysql2/promise";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

// Undergraduate programs from BusinessFacultyView and other faculties
const undergraduatePrograms = [
  // Business Faculty
  { faculty: "business", name: "商业学士 (会计)", nameEn: "Bachelor of Business (Accounting)", tags: '["ACCA 9门豁免", "CPA认证"]', tagsEn: '["ACCA 9 Papers Exemption", "CPA Accredited"]', sortOrder: 1 },
  { faculty: "business", name: "商业学士 (金融)", nameEn: "Bachelor of Business (Finance)", tags: '["CFA 课程对标", "Bloomberg实训"]', tagsEn: '["CFA Aligned", "Bloomberg Lab"]', sortOrder: 2 },
  { faculty: "business", name: "商业学士 (国际商务)", nameEn: "Bachelor of Business (International Business)", tags: '["跨文化管理", "全球战略"]', tagsEn: '["Cross-Cultural Mgmt", "Global Strategy"]', sortOrder: 3 },
  { faculty: "business", name: "商业学士 (市场营销)", nameEn: "Bachelor of Business (Marketing)", tags: '["数字营销", "品牌管理"]', tagsEn: '["Digital Marketing", "Brand Mgmt"]', sortOrder: 4 },
  { faculty: "business", name: "商业学士 (人力资源)", nameEn: "Bachelor of Business (Human Resource)", tags: '["组织行为", "人才管理"]', tagsEn: '["Org Behavior", "Talent Mgmt"]', sortOrder: 5 },
  { faculty: "business", name: "商业学士 (创业学)", nameEn: "Bachelor of Business (Entrepreneurship)", tags: '["商业计划", "创新孵化"]', tagsEn: '["Business Plan", "Innovation"]', sortOrder: 6 },
  { faculty: "business", name: "商业学士 (商业分析)", nameEn: "Bachelor of Business (Business Analytics)", tags: '["大数据", "决策科学"]', tagsEn: '["Big Data", "Decision Science"]', sortOrder: 7 },
  { faculty: "business", name: "经济学学士", nameEn: "Bachelor of Economics", tags: '["宏观经济", "计量经济学"]', tagsEn: '["Macroeconomics", "Econometrics"]', sortOrder: 8 },
  { faculty: "business", name: "管理学学士 (心理学)", nameEn: "Bachelor of Management (Psychology)", tags: '["跨学科", "组织心理"]', tagsEn: '["Interdisciplinary", "Org Psychology"]', sortOrder: 9 },
  
  // Law Faculty
  { faculty: "law", name: "法学学士", nameEn: "Bachelor of Laws (LLB)", tags: '["英国法律体系", "法律实务"]', tagsEn: '["UK Legal System", "Legal Practice"]', sortOrder: 1 },
  { faculty: "law", name: "法学学士 (荣誉)", nameEn: "Bachelor of Laws (Honours)", tags: '["高级法律研究", "模拟法庭"]', tagsEn: '["Advanced Legal Studies", "Moot Court"]', sortOrder: 2 },
  
  // Psychology Faculty
  { faculty: "psychology", name: "心理学学士", nameEn: "Bachelor of Psychology", tags: '["BPS认证", "临床心理"]', tagsEn: '["BPS Accredited", "Clinical Psychology"]', sortOrder: 1 },
  { faculty: "psychology", name: "心理学学士 (荣誉)", nameEn: "Bachelor of Psychology (Honours)", tags: '["研究方法", "心理咨询"]', tagsEn: '["Research Methods", "Counselling"]', sortOrder: 2 },
  
  // IT Faculty
  { faculty: "it", name: "计算机科学学士", nameEn: "Bachelor of Computer Science", tags: '["软件开发", "人工智能"]', tagsEn: '["Software Development", "AI"]', sortOrder: 1 },
  { faculty: "it", name: "信息技术学士", nameEn: "Bachelor of Information Technology", tags: '["网络安全", "数据库管理"]', tagsEn: '["Cybersecurity", "Database Management"]', sortOrder: 2 },
  { faculty: "it", name: "数据科学学士", nameEn: "Bachelor of Data Science", tags: '["机器学习", "大数据分析"]', tagsEn: '["Machine Learning", "Big Data Analytics"]', sortOrder: 3 },
  
  // Communication Faculty
  { faculty: "communication", name: "传播学学士", nameEn: "Bachelor of Communication", tags: '["媒体研究", "公共关系"]', tagsEn: '["Media Studies", "Public Relations"]', sortOrder: 1 },
  { faculty: "communication", name: "大众传播学士", nameEn: "Bachelor of Mass Communication", tags: '["新闻学", "广播电视"]', tagsEn: '["Journalism", "Broadcasting"]', sortOrder: 2 },
  
  // Hospitality Faculty
  { faculty: "hospitality", name: "酒店管理学士", nameEn: "Bachelor of Hospitality Management", tags: '["酒店运营", "餐饮管理"]', tagsEn: '["Hotel Operations", "F&B Management"]', sortOrder: 1 },
  { faculty: "hospitality", name: "旅游管理学士", nameEn: "Bachelor of Tourism Management", tags: '["旅游规划", "目的地管理"]', tagsEn: '["Tourism Planning", "Destination Management"]', sortOrder: 2 },
];

// Postgraduate programs from ElmGraduateSchoolView
const postgraduatePrograms = [
  // Coursework Masters
  { faculty: "elm", name: "工商管理硕士", nameEn: "Master of Business Administration (MBA)", tags: '["综合管理", "热门课程"]', tagsEn: '["General Management", "Popular"]', sortOrder: 1 },
  { faculty: "elm", name: "项目管理硕士", nameEn: "Master of Project Management", tags: '["项目规划", "执行交付"]', tagsEn: '["Project Planning", "Execution"]', sortOrder: 2 },
  { faculty: "elm", name: "人力资源开发硕士", nameEn: "Master of Human Resource Development", tags: '["人才战略", "组织发展"]', tagsEn: '["Talent Strategy", "Org Development"]', sortOrder: 3 },
  { faculty: "elm", name: "会计与金融硕士", nameEn: "Master of Accounting & Finance", tags: '["财务管理", "投资分析"]', tagsEn: '["Financial Management", "Investment Analysis"]', sortOrder: 4 },
  { faculty: "elm", name: "公司治理硕士", nameEn: "Master of Corporate Governance", tags: '["合规管理", "企业伦理"]', tagsEn: '["Compliance", "Corporate Ethics"]', sortOrder: 5 },
  { faculty: "elm", name: "管理心理学硕士", nameEn: "Master of Managerial Psychology", tags: '["组织行为", "员工激励"]', tagsEn: '["Org Behavior", "Employee Motivation"]', sortOrder: 6 },
  { faculty: "elm", name: "数据科学硕士", nameEn: "Master of Data Science", tags: '["大数据", "商业智能"]', tagsEn: '["Big Data", "Business Intelligence"]', sortOrder: 7 },
  { faculty: "elm", name: "创业学硕士", nameEn: "Master of Entrepreneurship", tags: '["创业指导", "融资路演"]', tagsEn: '["Startup Guidance", "Funding Roadshow"]', sortOrder: 8 },
  
  // Research Masters
  { faculty: "elm", name: "哲学硕士 (MPhil)", nameEn: "Master of Philosophy (MPhil)", tags: '["纯研究型", "学术探索"]', tagsEn: '["Pure Research", "Academic Exploration"]', sortOrder: 9 },
  { faculty: "elm", name: "理学硕士 (研究型)", nameEn: "Master of Science (Research)", tags: '["专业研究", "利基领域"]', tagsEn: '["Specialized Research", "Niche Areas"]', sortOrder: 10 },
  
  // Doctorate
  { faculty: "elm", name: "工商管理博士 (DBA)", nameEn: "Doctor of Business Administration (DBA)", tags: '["应用研究", "高管课程"]', tagsEn: '["Applied Research", "Executive Program"]', sortOrder: 11 },
  { faculty: "elm", name: "哲学博士 (PhD)", nameEn: "Doctor of Philosophy (PhD)", tags: '["原创研究", "学术最高荣誉"]', tagsEn: '["Original Research", "Highest Academic Honor"]', sortOrder: 12 },
];

async function seedPrograms() {
  console.log("Connecting to database...");
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log("Inserting undergraduate programs...");
  
  for (const item of undergraduatePrograms) {
    await connection.execute(
      `INSERT INTO programs (programType, faculty, name, nameEn, tags, tagsEn, isEnabled, hasContent, sortOrder)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "undergraduate",
        item.faculty,
        item.name,
        item.nameEn,
        item.tags,
        item.tagsEn,
        0, // isEnabled = false by default (no content yet)
        0, // hasContent = false
        item.sortOrder,
      ]
    );
    console.log(`Inserted undergraduate: ${item.name}`);
  }

  console.log("Inserting postgraduate programs...");
  
  for (const item of postgraduatePrograms) {
    await connection.execute(
      `INSERT INTO programs (programType, faculty, name, nameEn, tags, tagsEn, isEnabled, hasContent, sortOrder)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        "postgraduate",
        item.faculty,
        item.name,
        item.nameEn,
        item.tags,
        item.tagsEn,
        0, // isEnabled = false by default (no content yet)
        0, // hasContent = false
        item.sortOrder,
      ]
    );
    console.log(`Inserted postgraduate: ${item.name}`);
  }

  console.log("Programs data seeded successfully!");
  await connection.end();
}

seedPrograms().catch(console.error);
