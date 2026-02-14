import mysql from "mysql2/promise";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const newsData = [
  {
    title: "精英大学荣获QS 5星评级：定义世界级教育标准",
    titleEn: "HELP University Achieves QS 5-Star Rating: Defining World-Class Excellence",
    summary: "精英大学（HELP University）在最新的QS星级评定体系中荣获总评五星，并在教学、就业率等8个维度均获5星。",
    summaryEn: "HELP University is the first in SE Asia to achieve 5 stars in 8 categories of the QS Star Rating System.",
    contentZh: '<div class="space-y-6"><p>精英大学（HELP University）近期再次向全球展示了其卓越的教学品质。在享誉国际的QS星级评定体系（QS Stars Rating）中，精英大学不仅荣获了总评<strong>"五星级大学"</strong>的殊荣，更在八个关键类别中均斩获了满分五星的评级。</p><p>这八个关键类别涵盖了大学运营的核心：<strong>教学质量、毕业生就业率、国际化程度、学术发展、在线学习、包容性、社会责任感</strong>以及<strong>专业项目（商业与管理）</strong>。这意味着精英大学在每一个细分领域都达到了世界一流的水平。</p><img src="https://images.help-education.com/helppage/internal/visa_banner.jpeg" class="rounded-2xl shadow-lg w-full h-64 object-cover" alt="QS Awards" /><h3 class="text-xl font-bold text-slate-900">什么是QS五星评级？</h3><p>不同于单纯的排名，QS星级评定通过极其详细的指标对大学进行全方位的"体检"。获得五星评级意味着该大学在国际上拥有极高的声誉，其设施与教学方法处于领先地位，且其学位证书受到全球雇主的高度认可。</p><p>这一荣誉不仅是对我们过去三十余年教育实践的认可，更是对每一位"精英人"（Achiever）未来成功的背书。</p></div>',
    contentEn: '<div class="space-y-6"><p>HELP University has once again demonstrated its academic prowess on the global stage. In the latest QS Star Rating System, HELP achieved the maximum <strong>5-Star overall rating</strong>.</p><p>Furthermore, the university secured 5-star scores in 8 core categories: <strong>Teaching, Employability, Internationalization, Academic Development, Online Learning, Inclusiveness, Social Responsibility,</strong> and <strong>Program Strength (Business & Management)</strong>.</p><h3 class="text-xl font-bold text-slate-900">Global Recognition</h3><p>Achieving a 5-star rating confirms that HELP University is of world-class standing, offering top-tier facilities and highly employable graduates recognized by multinational organizations globally.</p></div>',
    category: "official",
    image: "https://images.help-education.com/helppage/home/Subang_Campus.webp",
    url: "https://mp.weixin.qq.com/s/6f6jT905afTpppw0_qcNsw",
    isFeatured: true,
    isPublished: true,
    publishDate: new Date("2025-12-20"),
  },
  {
    title: "会计专升本硕贯通项目：打造国际化财会精英的黄金通道",
    titleEn: "Accounting Diploma-to-Master Pathway: Your Path to Global Finance",
    summary: '针对中国大专学生，精英大学推出"2+1"会计专升本硕项目，涵盖ACCA豁免与高薪就业推荐。',
    summaryEn: "An efficient 2+1 pathway for diploma holders to earn a Bachelor's and Master's in Accounting with ACCA exemptions.",
    contentZh: '<div class="space-y-6"><p>面对日益严峻的就业环境，学历跃升与专业技能的结合成为了成功的关键。精英大学"精英赋能中心"特别推出了<strong>会计专升本硕贯通项目</strong>，旨在为有志于在财会领域大展宏图的学生提供最快捷的成长路径。</p><h3 class="text-xl font-bold text-slate-900">核心优势</h3><ul class="list-disc pl-5 space-y-2"><li><strong>高效学制：</strong>2年本科 + 1年硕士，比常规路径节省大量时间。</li><li><strong>顶级认证：</strong>最高可豁免 ACCA 9门科目考试，极大降低拿证难度。</li><li><strong>中留服认证：</strong>毕业所得本科学位及硕士学位均可获得中国教育部留学服务中心认证，考公考编无障碍。</li><li><strong>就业保障：</strong>项目组提供新加坡及东盟地区名企实习与就业推荐。</li></ul><p>该项目目前已开启 2026 届招生，特别提供"线上先修+线下衔接"的助学计划，确保每一位学生都能平稳过渡到全英学术环境。</p></div>',
    contentEn: '<div class="space-y-6"><p>The Accounting Diploma-to-Master Pathway is designed for students seeking to accelerate their careers in international finance. With HELP University\'s strong links to professional bodies, this program offers a unique blend of academic rigour and professional certification.</p><h3 class="text-xl font-bold text-slate-900">Why Choose This Project?</h3><ul class="list-disc pl-5 space-y-2"><li>Fast-track 2+1 progression.</li><li>Maximum exemptions for ACCA professional exams.</li><li>Comprehensive job placement support in Singapore and ASEAN markets.</li></ul></div>',
    category: "academic",
    image: "https://images.help-education.com/helppage/home/funeng_reception.jpg",
    url: "https://mp.weixin.qq.com/s/GvSChDn5s6s-chi2cab83g",
    isFeatured: false,
    isPublished: true,
    publishDate: new Date("2025-12-19"),
  },
  {
    title: "低密度精英别墅住宿：给留学生一个星级的家",
    titleEn: "Premium Villa Residence: A Five-Star Home for Achievers",
    summary: "位于 Subang Bestari 的 Elite Villa 现已开放申请，提供24小时安保与双导师管家服务。",
    summaryEn: 'Discover the Elite Villa Residence at Subang Bestari, featuring 24/7 security and a "Double Mentor" system.',
    contentZh: '<div class="space-y-6"><p>留学海外，一个安全、舒适且充满支持的学习环境至关重要。精英大学为参与"精英赋能计划"的学生特别定制了<strong>Elite Villa 精英别墅宿舍</strong>。</p><p>这些别墅坐落于 Subang Bestari 校区周边的低密度高档社区，环境清幽，步行或乘坐校车仅需数分钟即可抵达课堂。这里不仅仅是宿舍，更是一个共同进步的精英社群。</p><h3 class="text-xl font-bold text-slate-900">独特配套</h3><ul class="list-disc pl-5 space-y-2"><li><strong>双导师负责制：</strong>生活导师同住，负责日常起居照料；学术导师定期回访，跟进学业进度。</li><li><strong>全屋配置：</strong>高速WiFi、全室冷气、洗衣机、冰箱一应俱全，真正实现拎包入住。</li><li><strong>社区安全：</strong>24小时围栏安保与定期巡逻，确保学生居住无忧。</li></ul><p>在这里，同学们可以一起在开放式厨房烹饪，在宽敞的客厅交流学术，在私家花园散步，体验最具品质的大马留学生活。</p></div>',
    contentEn: '<div class="space-y-6"><p>The Elite Villa Residence provides a sanctuary for international students. Located in the heart of Subang Bestari, it offers more than just a place to sleep.</p><p>With live-in mentors, regular housekeeping, and a 24-hour security team, students can focus entirely on their studies in a peaceful, upscale environment.</p></div>',
    category: "campus",
    image: "https://images.help-education.com/helppage/life/villa_cover.jpg",
    url: "https://mp.weixin.qq.com/s/mj1zGdZ5cgqP77TvJYzTYw",
    isFeatured: false,
    isPublished: true,
    publishDate: new Date("2025-12-18"),
  },
  {
    title: "亚洲心理学的摇篮：走进全马顶尖的行为科学学院",
    titleEn: "The Cradle of Psychology in Asia: A Look into HELP's Elite Faculty",
    summary: "精英大学心理学系拥有全马规模最大的师资团队与 BPS认证，是众多心理学学子的梦想殿堂。",
    summaryEn: "Explore the Faculty of Behavioral Sciences, Malaysia's leading psychology department with BPS (UK) accreditation.",
    contentZh: '<div class="space-y-6"><p>在精英大学，心理学不仅仅是一门专业，它是一项引以为傲的传统。我们的行为科学学院被誉为<strong>"亚洲心理学的摇篮"</strong>，不仅因为我们拥有全马规模最大的教学团队，更因为我们的学术严谨性得到了国际认可。</p><h3 class="text-xl font-bold text-slate-900">学术深度与实践广度</h3><p>我们的心理学本科课程获得了<strong>英国心理学会 (BPS)</strong> 的认证。学生在校期间即可接触到先进的脑电图 (EEG) 实验室，并有机会在校内的心理咨询中心 (CPCS) 进行实习观察。</p><p>精英大学的心理学毕业生广泛受聘于全球知名咨询机构、跨国人力资源部门及教育机构。其严密的科研逻辑与深刻的人性洞察，使他们在职场竞争中占据绝对优势。</p></div>',
    contentEn: '<div class="space-y-6"><p>HELP University is home to Malaysia\'s longest-established and most successful psychology program. Recognized across the region, our faculty blends cutting-edge research with practical clinical applications.</p><p>With BPS accreditation and a dedicated clinical centre (CPCS), our students are prepared for global careers in psychology, HR, and beyond.</p></div>',
    category: "achievement",
    image: "https://images.help-education.com/helppage/academy/Fac_behavior.webp",
    url: "https://mp.weixin.qq.com/s/tQ_QEkb2RigLEVF7i7X6ag",
    isFeatured: false,
    isPublished: true,
    publishDate: new Date("2025-12-17"),
  },
  {
    title: "名校跳板计划：以马来西亚为起点，直通世界百强名校",
    titleEn: "Global Transfer Pathway: From HELP to Top 100 Universities Worldwide",
    summary: "通过 1+2 或 2+1 模式，学生可将学分无缝转移至英国、澳洲等国的顶尖合作院校。",
    summaryEn: "Save costs while earning a world-class degree through HELP's flexible 1+2 and 2+1 credit transfer models.",
    contentZh: '<div class="space-y-6"><p>想要获得世界顶尖名校的学位，但又担心高昂的留学费用或竞争过于激烈？精英大学的<strong>名校跳板精英计划</strong>是您的理想解决方案。</p><p>我们与英国利兹大学、澳洲昆士兰大学、莫纳什大学等全球百强名校建立了深厚的学分转移合作。通过 <strong>1+2 或 2+1 模式</strong>，学生先在马来西亚夯实学术基础，再前往海外名校完成最后一至两年的课程。</p><h3 class="text-xl font-bold text-slate-900">为什么要选择这一路径？</h3><ul class="list-disc pl-5 space-y-2"><li><strong>大幅节省开支：</strong>前两年的学费及生活费仅为欧美国家的 1/3。</li><li><strong>相同学位证书：</strong>毕业证由海外合作院校颁发，与全程在当地就读的学生无异。</li><li><strong>更稳健的过渡：</strong>在大马适应全英环境，避免直接前往西方国家产生的文化冲击与学术跟不上。</li></ul></div>',
    contentEn: '<div class="space-y-6"><p>The Global University Transfer Pathway allows you to graduate from some of the world\'s most prestigious universities at a fraction of the cost.</p><p>HELP partners with top institutions in the UK, Australia, and Canada, ensuring your credits are seamlessly accepted, paving your way to a global future.</p></div>',
    category: "academic",
    image: "https://images.help-education.com/helppage/internal/students.jpeg",
    url: "https://mp.weixin.qq.com/s/QvqIntU5cjEzPlXJKlAAow",
    isFeatured: false,
    isPublished: true,
    publishDate: new Date("2025-12-16"),
  },
];

async function seedNews() {
  console.log("Connecting to database...");
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log("Inserting news data...");
  
  for (const item of newsData) {
    await connection.execute(
      `INSERT INTO news (title, titleEn, summary, summaryEn, contentZh, contentEn, category, image, url, isFeatured, isPublished, publishDate)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        item.title,
        item.titleEn,
        item.summary,
        item.summaryEn,
        item.contentZh,
        item.contentEn,
        item.category,
        item.image,
        item.url,
        item.isFeatured ? 1 : 0,
        item.isPublished ? 1 : 0,
        item.publishDate,
      ]
    );
    console.log(`Inserted: ${item.title}`);
  }

  console.log("News data seeded successfully!");
  await connection.end();
}

seedNews().catch(console.error);
