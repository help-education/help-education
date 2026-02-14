/**
 * Seed script: Insert APEL.Q programs into the CMS database.
 * Run on ECS server: node scripts/seed-apelq-programs.mjs
 */
import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL || 'mysql://root:HelpEdu2026!@localhost:3306/help_education_cms';

const programs = [
  // ==================== APEL.Q Programs (apelq) ====================
  {
    programType: 'postgraduate',
    subType: 'phd',
    faculty: 'apelq',
    name: '工商管理博士 (APEL.Q)',
    nameEn: 'Doctor of Business Administration (DBA) - APEL.Q',
    description: '专为资深企业高管与行业领袖设计。将您多年的战略管理经验转化为博士学位，提升行业权威性。',
    descriptionEn: 'Designed for senior executives and industry leaders. Convert your years of strategic management experience into a doctoral degree.',
    tags: '["APEL.Q","MQA认证","最高学位"]',
    tagsEn: '["APEL.Q","MQA Approved","Highest Degree"]',
  },
  {
    programType: 'postgraduate',
    subType: 'master',
    faculty: 'apelq',
    name: '工商管理硕士 (APEL.Q)',
    nameEn: 'Master of Business Administration (MBA) - APEL.Q',
    description: '适合中层管理者跃升。验证您的综合管理能力，为晋升企业高层铺平道路。',
    descriptionEn: 'Ideal for mid-level managers. Validate your comprehensive management skills to pave the way for C-suite roles.',
    tags: '["APEL.Q","MQA认证","热门"]',
    tagsEn: '["APEL.Q","MQA Approved","Popular"]',
  },
  {
    programType: 'postgraduate',
    subType: 'master',
    faculty: 'apelq',
    name: '创业学硕士 (APEL.Q)',
    nameEn: 'Master of Entrepreneurship - APEL.Q',
    description: '认可您的创业历程与商业实战成果。适合企业创始人、家族企业接班人及连续创业者。',
    descriptionEn: 'Recognize your entrepreneurial journey and business success. Suitable for founders, family business successors, and serial entrepreneurs.',
    tags: '["APEL.Q","MQA认证","创业"]',
    tagsEn: '["APEL.Q","MQA Approved","Entrepreneurship"]',
  },
  {
    programType: 'postgraduate',
    subType: 'master',
    faculty: 'apelq',
    name: '经济犯罪管理理学硕士 (APEL.Q)',
    nameEn: 'MSc in Economic Crime Management - APEL.Q',
    description: '专注于反洗钱、反欺诈与合规领域。适合银行、执法机构及企业风控部门的资深专业人士。',
    descriptionEn: 'Focuses on AML, fraud, and compliance. For senior professionals in banking, law enforcement, and corporate risk.',
    tags: '["APEL.Q","MQA认证","特色专业"]',
    tagsEn: '["APEL.Q","MQA Approved","Specialized"]',
  },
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

  const [existing] = await connection.execute('SELECT nameEn FROM programs WHERE faculty = ?', ['apelq']);
  const existingNames = new Set(existing.map(r => r.nameEn?.toLowerCase()));
  console.log(`Found ${existingNames.size} existing APEL.Q programs`);

  let inserted = 0;
  let skipped = 0;

  for (const prog of programs) {
    if (existingNames.has(prog.nameEn?.toLowerCase())) {
      console.log(`  SKIP (exists): ${prog.nameEn}`);
      skipped++;
      continue;
    }

    await connection.execute(
      `INSERT INTO programs (programType, subType, faculty, name, nameEn, description, descriptionEn, tags, tagsEn, isEnabled, hasContent, sortOrder)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, true, false, 0)`,
      [prog.programType, prog.subType, prog.faculty, prog.name, prog.nameEn, prog.description, prog.descriptionEn, prog.tags, prog.tagsEn]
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
