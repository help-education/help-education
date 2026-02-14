# HELP Education CMS 项目交接文档

**项目名称**：HELP Education CMS（精英大学内容管理系统）  
**文档版本**：1.0  
**最后更新**：2026年2月2日  
**编制人**：Manus AI

---

## 一、项目概述

HELP Education CMS 是为马来西亚精英大学（HELP University）开发的全栈内容管理系统，用于管理官方网站的新闻资讯、学位课程信息，并提供完整的中英文双语支持。该系统复刻了原 Google AI Studio 生成的网站（https://help-education.com），并在此基础上增加了后台管理功能。

### 1.1 项目特点

本项目采用现代化的全栈技术架构，具有以下核心特性：

**功能特性**：系统支持新闻资讯和学位课程的完整 CRUD（创建、读取、更新、删除）操作，内置富文本编辑器（Quill）用于内容编辑，提供媒体库管理功能用于图片资源的统一管理，支持 SEO 优化（meta 标签、Open Graph），实现页面访问统计和热门内容排行，以及基于用户名密码的管理员认证系统。

**技术特性**：前端采用 React 19 + Vite + Tailwind CSS 4 构建，后端使用 Express 4 + tRPC 11 实现类型安全的 API，数据库采用 MySQL + Drizzle ORM，文件存储使用 AWS S3，并通过 Railway 平台实现自动化部署。

**用户体验**：网站完整复刻原设计的 UI/UX，保持视觉一致性，支持中英文双语切换，响应式设计适配移动端和桌面端，并经过颜色对比度优化以提升可访问性。

### 1.2 项目价值

该系统解决了原网站无法动态更新内容的痛点，使大学工作人员能够独立管理网站内容而无需技术支持。通过 CMS 后台，管理员可以实时发布新闻、更新课程信息、管理媒体资源，并查看访问统计数据，大幅提升了内容运营效率。

---

## 二、部署状态与访问信息

### 2.1 生产环境部署

项目已成功部署到 **Railway** 平台，这是一个现代化的云平台即服务（PaaS）提供商，支持自动化构建、部署和扩展。

| 项目 | 信息 |
|------|------|
| **部署平台** | Railway (https://railway.app) |
| **生产环境 URL** | https://help-education-cms-production.up.railway.app |
| **部署方式** | GitHub 自动部署（推送到 main 分支自动触发） |
| **部署状态** | ✅ 已部署并正常运行 |
| **健康检查端点** | https://help-education-cms-production.up.railway.app/api/health |

### 2.2 Manus 开发环境

项目在 Manus 平台上进行开发和测试，该环境提供实时预览和调试功能。

| 项目 | 信息 |
|------|------|
| **开发预览 URL** | https://3000-i70e3z1otcw1xwjm3o7sw-61e53a7b.sg1.manus.computer |
| **备用预览 URL** | https://helpedcms-kcpv6ngt.manus.space |
| **项目 ID** | Kcpv6ngtt8RqFs8sx6xz9A |
| **项目路径** | /home/ubuntu/help-education-cms |

### 2.3 访问账号信息

**管理员账号**（用于登录 CMS 后台）：

- **登录页面**：https://help-education-cms-production.up.railway.app/login
- **用户名**：`helpadmin`
- **密码**：`HelpAdmin2026!`
- **权限**：完整的管理员权限，可管理所有内容

> **安全提示**：建议在交接后立即修改管理员密码。可以通过 CMS 后台或直接在数据库中更新密码（使用 bcrypt 加密）。

---

## 三、代码仓库与版本控制

### 3.1 GitHub 仓库

项目代码托管在 GitHub 上，采用 Git 进行版本控制。

| 项目 | 信息 |
|------|------|
| **仓库地址** | https://github.com/help-education/help-education-cms.git |
| **组织名称** | help-education |
| **仓库名称** | help-education-cms |
| **主分支** | main |
| **最新版本** | e5f1acfc（2026年2月2日） |

### 3.2 访问权限说明

要获取代码仓库的完整访问权限，接收方需要：

1. **GitHub 账号**：确保拥有 GitHub 账号
2. **组织邀请**：由当前仓库管理员邀请加入 `help-education` 组织
3. **权限级别**：建议授予 `Admin` 或 `Maintain` 权限以便完整管理

**权限转移步骤**：

1. 登录 GitHub，访问仓库设置页面
2. 进入 `Settings` → `Collaborators and teams`
3. 点击 `Add people` 或 `Add teams`
4. 输入接收方的 GitHub 用户名或邮箱
5. 选择权限级别（推荐 `Admin`）
6. 发送邀请

### 3.3 代码结构

项目采用 monorepo 结构，主要目录如下：

```
help-education-cms/
├── client/                 # 前端代码
│   ├── src/
│   │   ├── components/     # React 组件
│   │   │   ├── ui/         # shadcn/ui 基础组件
│   │   │   └── website/    # 网站前台组件
│   │   │       └── views/  # 页面视图组件
│   │   ├── pages/          # 页面级组件
│   │   │   └── admin/      # CMS 后台页面
│   │   ├── contexts/       # React Context
│   │   ├── hooks/          # 自定义 Hooks
│   │   ├── lib/            # 工具库
│   │   ├── App.tsx         # 应用主入口
│   │   └── index.css       # 全局样式
│   ├── public/             # 静态资源
│   └── index.html          # HTML 模板
├── server/                 # 后端代码
│   ├── _core/              # 核心框架代码
│   ├── db.ts               # 数据库查询函数
│   ├── routers.ts          # tRPC 路由定义
│   └── *.test.ts           # 单元测试
├── drizzle/                # 数据库相关
│   └── schema.ts           # 数据库表结构定义
├── storage/                # S3 存储配置
├── shared/                 # 前后端共享代码
├── package.json            # 项目依赖配置
├── vite.config.ts          # Vite 构建配置
├── railway.json            # Railway 部署配置
└── RAILWAY_DEPLOYMENT.md   # Railway 部署文档
```

---

## 四、技术架构与依赖

### 4.1 技术栈总览

项目采用现代化的全栈 JavaScript/TypeScript 技术栈，确保类型安全和开发效率。

**前端技术栈**：

- **框架**：React 19 - 最新的 React 版本，提供更好的性能和开发体验
- **构建工具**：Vite - 快速的前端构建工具，支持热模块替换（HMR）
- **样式方案**：Tailwind CSS 4 - 原子化 CSS 框架，支持主题定制
- **UI 组件库**：shadcn/ui + Radix UI - 无样式组件库，提供可访问性支持
- **路由**：wouter - 轻量级路由库（支持 HashRouter）
- **状态管理**：React Query (TanStack Query) - 服务端状态管理
- **表单处理**：React Hook Form + Zod - 类型安全的表单验证
- **富文本编辑器**：Quill (react-quill) - 所见即所得编辑器
- **图标库**：Lucide React - 现代化图标库
- **动画**：Framer Motion - 声明式动画库

**后端技术栈**：

- **运行时**：Node.js 22 - 最新的 LTS 版本
- **框架**：Express 4 - 成熟的 Web 框架
- **API 层**：tRPC 11 - 端到端类型安全的 RPC 框架
- **数据库 ORM**：Drizzle ORM - 类型安全的 SQL ORM
- **认证**：JWT (jose) + bcryptjs - 基于令牌的认证
- **文件存储**：AWS SDK for S3 - 对象存储服务
- **邮件服务**：EmailJS - 前端邮件发送服务

**数据库与存储**：

- **关系型数据库**：MySQL 8.0 - 生产级数据库
- **对象存储**：AWS S3 - 用于存储图片和媒体文件
- **数据库迁移**：Drizzle Kit - 数据库 schema 迁移工具

**开发工具**：

- **包管理器**：pnpm - 快速、节省磁盘空间的包管理器
- **类型检查**：TypeScript 5 - 静态类型检查
- **测试框架**：Vitest - 快速的单元测试框架
- **代码规范**：ESLint + Prettier - 代码质量和格式化工具

### 4.2 核心依赖版本

以下是项目的关键依赖及其版本号，在环境迁移或升级时需要特别注意兼容性：

```json
{
  "react": "^19.0.0",
  "vite": "^6.0.11",
  "tailwindcss": "^4.1.7",
  "express": "^4.21.2",
  "@trpc/server": "^11.6.0",
  "@trpc/client": "^11.6.0",
  "drizzle-orm": "^0.44.5",
  "mysql2": "^3.12.0",
  "@aws-sdk/client-s3": "^3.693.0",
  "bcryptjs": "^3.0.3",
  "jose": "6.1.0",
  "react-quill": "^2.0.0"
}
```

### 4.3 环境要求

**开发环境要求**：

- Node.js >= 22.0.0
- pnpm >= 9.0.0
- MySQL >= 8.0
- Git >= 2.30

**生产环境要求**：

- Node.js 22.x（Railway 自动配置）
- MySQL 8.0（Railway 提供）
- 至少 512MB 内存
- 至少 1GB 磁盘空间

---

## 五、数据库配置与管理

### 5.1 数据库架构

项目使用 MySQL 8.0 作为关系型数据库，通过 Drizzle ORM 进行数据访问。数据库包含以下核心表：

**用户表（users）**：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | INT (主键) | 用户唯一标识 |
| username | VARCHAR(64) | 登录用户名（唯一） |
| password | VARCHAR(255) | bcrypt 加密的密码 |
| openId | VARCHAR(64) | OAuth 开放 ID（可选，向后兼容） |
| name | TEXT | 用户姓名 |
| email | VARCHAR(320) | 电子邮箱 |
| loginMethod | VARCHAR(64) | 登录方式（默认 "password"） |
| role | ENUM('user', 'admin') | 用户角色（默认 "user"） |
| createdAt | TIMESTAMP | 创建时间 |
| updatedAt | TIMESTAMP | 更新时间 |
| lastSignedIn | TIMESTAMP | 最后登录时间 |

**新闻表（news）**：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | INT (主键) | 新闻唯一标识 |
| title | VARCHAR(500) | 中文标题 |
| summary | TEXT | 中文摘要 |
| contentZh | TEXT | 中文正文（HTML） |
| titleEn | VARCHAR(500) | 英文标题 |
| summaryEn | TEXT | 英文摘要 |
| contentEn | TEXT | 英文正文（HTML） |
| category | ENUM | 分类（official/academic/campus/achievement） |
| image | VARCHAR(1000) | 封面图片 URL |
| url | VARCHAR(1000) | 外部链接 |
| isFeatured | BOOLEAN | 是否精选 |
| isPublished | BOOLEAN | 是否发布 |
| publishDate | TIMESTAMP | 发布日期 |
| metaTitle | VARCHAR(200) | SEO 标题（中文） |
| metaTitleEn | VARCHAR(200) | SEO 标题（英文） |
| metaDescription | VARCHAR(500) | SEO 描述（中文） |
| metaDescriptionEn | VARCHAR(500) | SEO 描述（英文） |
| metaKeywords | VARCHAR(500) | SEO 关键词（中文） |
| metaKeywordsEn | VARCHAR(500) | SEO 关键词（英文） |
| createdAt | TIMESTAMP | 创建时间 |
| updatedAt | TIMESTAMP | 更新时间 |
| createdBy | INT | 创建者 ID |

**学位课程表（programs）**：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | INT (主键) | 课程唯一标识 |
| programType | ENUM('undergraduate', 'postgraduate') | 课程类型 |
| faculty | VARCHAR(200) | 所属学院 |
| name | VARCHAR(500) | 中文名称 |
| description | TEXT | 中文描述 |
| nameEn | VARCHAR(500) | 英文名称 |
| descriptionEn | TEXT | 英文描述 |
| tags | TEXT | 中文标签（JSON） |
| tagsEn | TEXT | 英文标签（JSON） |
| contentZh | TEXT | 中文详细内容（HTML） |
| contentEn | TEXT | 英文详细内容（HTML） |
| duration | VARCHAR(100) | 学制（中文） |
| durationEn | VARCHAR(100) | 学制（英文） |
| credits | INT | 学分要求 |
| intakeMonths | VARCHAR(200) | 入学月份 |
| tuitionFee | VARCHAR(200) | 学费（中文） |
| tuitionFeeEn | VARCHAR(200) | 学费（英文） |
| requirements | TEXT | 入学要求（中文） |
| requirementsEn | TEXT | 入学要求（英文） |
| careerProspects | TEXT | 职业前景（中文） |
| careerProspectsEn | TEXT | 职业前景（英文） |
| coverImage | VARCHAR(1000) | 封面图片 URL |
| metaTitle | VARCHAR(200) | SEO 标题（中文） |
| metaTitleEn | VARCHAR(200) | SEO 标题（英文） |
| metaDescription | VARCHAR(500) | SEO 描述（中文） |
| metaDescriptionEn | VARCHAR(500) | SEO 描述（英文） |
| metaKeywords | VARCHAR(500) | SEO 关键词（中文） |
| metaKeywordsEn | VARCHAR(500) | SEO 关键词（英文） |
| isEnabled | BOOLEAN | 是否启用 |
| displayOrder | INT | 显示顺序 |
| createdAt | TIMESTAMP | 创建时间 |
| updatedAt | TIMESTAMP | 更新时间 |
| createdBy | INT | 创建者 ID |

**媒体库表（media）**：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | INT (主键) | 媒体文件唯一标识 |
| filename | VARCHAR(500) | 文件名 |
| url | VARCHAR(1000) | 文件 URL |
| fileKey | VARCHAR(1000) | S3 存储键 |
| mimeType | VARCHAR(100) | MIME 类型 |
| fileSize | INT | 文件大小（字节） |
| folder | VARCHAR(200) | 文件夹分类 |
| altText | VARCHAR(500) | 替代文本 |
| uploadedAt | TIMESTAMP | 上传时间 |
| uploadedBy | INT | 上传者 ID |

**页面浏览统计表（pageViews）**：

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | INT (主键) | 记录唯一标识 |
| entityType | ENUM('news', 'program') | 实体类型 |
| entityId | INT | 实体 ID |
| viewedAt | TIMESTAMP | 浏览时间 |
| ipAddress | VARCHAR(45) | 访客 IP 地址 |
| userAgent | TEXT | 用户代理字符串 |

### 5.2 Railway 数据库连接信息

Railway 自动为项目配置了 MySQL 数据库实例，连接信息通过环境变量注入：

| 环境变量 | 说明 | 示例值 |
|----------|------|--------|
| `DATABASE_URL` | 完整的数据库连接字符串 | `mysql://root:password@containers-us-west-xxx.railway.app:3306/railway` |
| `MYSQLHOST` | 数据库主机地址 | `containers-us-west-xxx.railway.app` |
| `MYSQLPORT` | 数据库端口 | `3306` |
| `MYSQLUSER` | 数据库用户名 | `root` |
| `MYSQLPASSWORD` | 数据库密码 | `[自动生成的密码]` |
| `MYSQLDATABASE` | 数据库名称 | `railway` |

> **重要提示**：这些连接信息可以在 Railway 项目的 "Variables" 标签页中查看。数据库密码是自动生成的，请妥善保管。

### 5.3 数据库访问方式

**通过 Railway 控制台访问**：

1. 登录 Railway 控制台
2. 选择 `help-education-cms` 项目
3. 点击 MySQL 数据库服务
4. 选择 "Data" 标签页
5. 可以直接在浏览器中执行 SQL 查询

**通过本地客户端访问**：

使用任何 MySQL 客户端工具（如 MySQL Workbench、DBeaver、TablePlus）连接：

```
主机: [从 Railway 获取 MYSQLHOST]
端口: 3306
用户名: root
密码: [从 Railway 获取 MYSQLPASSWORD]
数据库: railway
SSL: 启用（推荐）
```

**通过命令行访问**：

```bash
mysql -h [MYSQLHOST] -P 3306 -u root -p railway
# 输入密码后即可连接
```

### 5.4 数据库迁移与备份

**执行数据库迁移**：

项目使用 Drizzle Kit 管理数据库 schema 变更。当修改 `drizzle/schema.ts` 后，执行以下命令：

```bash
# 生成迁移文件并应用到数据库
pnpm db:push
```

Railway 部署时会自动运行数据库迁移，无需手动操作。

**数据库备份**：

Railway 提供自动备份功能，但建议定期手动备份重要数据：

```bash
# 导出整个数据库
mysqldump -h [MYSQLHOST] -P 3306 -u root -p railway > backup_$(date +%Y%m%d).sql

# 仅导出特定表
mysqldump -h [MYSQLHOST] -P 3306 -u root -p railway news programs media > backup_content.sql
```

**恢复数据库**：

```bash
mysql -h [MYSQLHOST] -P 3306 -u root -p railway < backup_20260202.sql
```

---

## 六、Railway 平台配置与管理

### 6.1 Railway 账号信息

Railway 是项目的生产环境托管平台，提供自动化部署、数据库服务和域名管理。

| 项目 | 信息 |
|------|------|
| **平台地址** | https://railway.app |
| **登录方式** | GitHub OAuth（使用 GitHub 账号登录） |
| **项目名称** | help-education-cms |
| **项目 ID** | [需要从 Railway 控制台获取] |
| **区域** | US West（美国西部） |

### 6.2 Railway 项目结构

Railway 项目包含两个服务：

**1. Web 服务（help-education-cms）**：

- **类型**：Node.js 应用
- **构建工具**：Nixpacks（自动检测）
- **启动命令**：`pnpm start`
- **端口**：3000（自动映射）
- **域名**：https://help-education-cms-production.up.railway.app
- **健康检查**：`/api/health`

**2. MySQL 数据库服务**：

- **类型**：MySQL 8.0
- **存储**：持久化存储卷
- **备份**：自动每日备份
- **连接**：通过私有网络连接到 Web 服务

### 6.3 环境变量配置

在 Railway 项目的 "Variables" 标签页中配置了以下环境变量：

**必需变量**：

| 变量名 | 说明 | 配置方式 |
|--------|------|----------|
| `DATABASE_URL` | MySQL 连接字符串 | 自动注入（引用 MySQL 服务） |
| `JWT_SECRET` | JWT 签名密钥 | 手动设置（建议 32+ 字符） |
| `NODE_ENV` | 运行环境 | 设置为 `production` |
| `PORT` | 服务端口 | Railway 自动设置为 `3000` |

**可选变量**（如果使用 Manus 内置服务）：

| 变量名 | 说明 |
|--------|------|
| `BUILT_IN_FORGE_API_KEY` | Manus 内置 API 密钥 |
| `BUILT_IN_FORGE_API_URL` | Manus 内置 API 地址 |
| `VITE_FRONTEND_FORGE_API_KEY` | 前端 API 密钥 |
| `VITE_FRONTEND_FORGE_API_URL` | 前端 API 地址 |

> **注意**：`JWT_SECRET` 是敏感信息，建议使用强随机字符串。可以使用以下命令生成：
> ```bash
> openssl rand -base64 32
> ```

### 6.4 部署流程

Railway 已配置自动部署，流程如下：

1. **代码推送**：开发者将代码推送到 GitHub 的 `main` 分支
2. **触发构建**：Railway 检测到代码变更，自动触发构建
3. **构建镜像**：使用 Nixpacks 构建 Docker 镜像
4. **运行迁移**：启动时自动执行数据库迁移（`pnpm db:push`）
5. **启动服务**：运行 `pnpm start` 启动应用
6. **健康检查**：Railway 检查 `/api/health` 端点确认服务正常
7. **流量切换**：将流量切换到新版本

**手动触发部署**：

1. 登录 Railway 控制台
2. 选择 `help-education-cms` 项目
3. 点击 "Deployments" 标签页
4. 点击 "Deploy" 按钮

### 6.5 监控与日志

**查看应用日志**：

1. 登录 Railway 控制台
2. 选择 Web 服务
3. 点击 "Logs" 标签页
4. 可以实时查看应用输出和错误信息

**查看部署历史**：

1. 点击 "Deployments" 标签页
2. 查看所有历史部署记录
3. 可以回滚到任意历史版本

**监控指标**：

Railway 提供以下监控指标：

- CPU 使用率
- 内存使用量
- 网络流量
- 请求响应时间

### 6.6 域名管理

**当前域名**：

- **Railway 默认域名**：https://help-education-cms-production.up.railway.app
- **自定义域名**：未配置

**配置自定义域名步骤**：

1. 在 Railway 项目中，选择 Web 服务
2. 点击 "Settings" 标签页
3. 找到 "Networking" 部分
4. 点击 "Custom Domain"
5. 输入您的域名（例如：cms.help-education.com）
6. Railway 会提供 DNS 配置信息
7. 在您的域名注册商处添加 CNAME 记录：
   ```
   类型: CNAME
   名称: cms (或您指定的子域名)
   值: [Railway 提供的 CNAME 目标]
   TTL: 3600
   ```
8. 等待 DNS 传播（通常 5-30 分钟）
9. Railway 会自动配置 SSL 证书（Let's Encrypt）

### 6.7 费用与配额

**Railway 定价模式**：

- **免费额度**：每月 $5 免费额度（约 500 小时运行时间）
- **按需付费**：超出免费额度后按实际使用量计费
- **计费项目**：
  - 计算资源（CPU 和内存使用）
  - 数据库存储
  - 出站网络流量

**当前项目预估成本**：

对于中小型 CMS 系统，预计每月费用在 $0-10 之间（大部分时间在免费额度内）。

**查看用量**：

1. 登录 Railway 控制台
2. 点击右上角账号菜单
3. 选择 "Usage"
4. 查看当前计费周期的用量和费用

---

## 七、AWS S3 存储配置

### 7.1 S3 存储说明

项目使用 AWS S3（Simple Storage Service）存储所有媒体文件，包括新闻封面图片、课程图片和媒体库中的图片资源。S3 提供高可用性、高耐久性和低成本的对象存储服务。

### 7.2 S3 配置信息

**存储桶信息**：

| 项目 | 信息 |
|------|------|
| **存储桶名称** | [需要从 Manus 平台获取] |
| **区域** | [需要从 Manus 平台获取] |
| **访问权限** | 公开读取（Public Read） |
| **存储类别** | 标准存储（Standard） |

**访问凭证**：

项目通过环境变量配置 AWS 访问凭证：

| 环境变量 | 说明 |
|----------|------|
| `AWS_ACCESS_KEY_ID` | AWS 访问密钥 ID |
| `AWS_SECRET_ACCESS_KEY` | AWS 访问密钥 |
| `AWS_REGION` | S3 存储桶区域 |
| `AWS_S3_BUCKET` | S3 存储桶名称 |

> **安全提示**：这些凭证具有 S3 完整访问权限，请妥善保管。建议使用 IAM 角色限制权限范围。

### 7.3 文件存储结构

S3 存储桶中的文件按以下结构组织：

```
[bucket-name]/
├── news/                    # 新闻封面图片
│   ├── [news-id]-cover.jpg
│   └── ...
├── programs/                # 课程封面图片
│   ├── [program-id]-cover.jpg
│   └── ...
├── media/                   # 媒体库文件
│   ├── general/             # 通用文件夹
│   ├── news/                # 新闻相关
│   ├── programs/            # 课程相关
│   ├── editor-uploads/      # 编辑器上传
│   └── ...
└── temp/                    # 临时文件
```

### 7.4 文件上传流程

**前端上传流程**：

1. 用户在 CMS 后台选择文件
2. 前端调用 tRPC API：`media.uploadImage`
3. 后端接收文件数据（Base64 或 Buffer）
4. 后端调用 `storagePut()` 上传到 S3
5. S3 返回文件 URL
6. 后端将 URL 和元数据保存到数据库
7. 前端显示上传成功

**代码示例**（server/storage.ts）：

```typescript
import { storagePut } from "./storage";

// 上传文件到 S3
const fileKey = `media/general/${filename}-${randomSuffix()}.png`;
const { url } = await storagePut(
  fileKey,
  fileBuffer,
  "image/png"
);
```

### 7.5 S3 管理工具

**推荐的 S3 管理工具**：

1. **AWS 控制台**：https://console.aws.amazon.com/s3
   - 官方 Web 界面，功能最全面
   - 可以直接浏览、上传、下载、删除文件

2. **AWS CLI**：命令行工具
   ```bash
   # 安装 AWS CLI
   pip install awscli
   
   # 配置凭证
   aws configure
   
   # 列出存储桶中的文件
   aws s3 ls s3://[bucket-name]/media/
   
   # 下载文件
   aws s3 cp s3://[bucket-name]/media/file.jpg ./local-file.jpg
   
   # 上传文件
   aws s3 cp ./local-file.jpg s3://[bucket-name]/media/file.jpg
   ```

3. **第三方工具**：
   - **Cyberduck**：跨平台 GUI 工具（免费）
   - **S3 Browser**：Windows 专用工具（免费）
   - **Transmit**：macOS 专用工具（付费）

### 7.6 S3 费用说明

**AWS S3 定价**（美国东部区域）：

- **存储费用**：$0.023 / GB / 月（标准存储）
- **请求费用**：
  - PUT/POST 请求：$0.005 / 1000 次
  - GET 请求：$0.0004 / 1000 次
- **数据传输费用**：
  - 入站流量：免费
  - 出站流量：前 100GB 免费，之后 $0.09 / GB

**预估成本**：

对于中小型 CMS 系统（假设 10GB 存储，每月 10,000 次请求）：

- 存储费用：10 GB × $0.023 = $0.23
- 请求费用：10,000 × $0.0004 = $0.004
- **总计**：约 $0.23 / 月

---

## 八、权限与账号交接清单

### 8.1 必须交接的账号

以下是项目运营所必需的账号和权限，接收方必须获得完整访问权限：

| 平台/服务 | 账号类型 | 权限级别 | 交接方式 |
|-----------|----------|----------|----------|
| **GitHub** | 组织成员 | Admin | 邀请加入 `help-education` 组织 |
| **Railway** | 项目成员 | Admin | 邀请加入项目（通过邮箱） |
| **AWS S3** | IAM 用户 | S3 完整访问 | 创建新 IAM 用户并分配权限 |
| **CMS 后台** | 管理员账号 | 完整管理权限 | 提供用户名和密码 |

### 8.2 GitHub 权限交接

**步骤 1：邀请新成员**

1. 登录 GitHub，访问 https://github.com/help-education
2. 点击 "People" 标签页
3. 点击 "Invite member" 按钮
4. 输入接收方的 GitHub 用户名或邮箱
5. 选择角色：`Owner` 或 `Admin`
6. 发送邀请

**步骤 2：接收方接受邀请**

1. 接收方检查邮箱，找到 GitHub 邀请邮件
2. 点击邮件中的链接
3. 登录 GitHub 并接受邀请
4. 确认可以访问仓库

**步骤 3：验证权限**

1. 接收方访问 https://github.com/help-education/help-education-cms
2. 确认可以查看代码、提交、推送
3. 确认可以访问 "Settings" 标签页

### 8.3 Railway 权限交接

**步骤 1：邀请新成员**

1. 登录 Railway 控制台
2. 选择 `help-education-cms` 项目
3. 点击 "Settings" 标签页
4. 找到 "Members" 部分
5. 点击 "Invite Member"
6. 输入接收方的邮箱地址
7. 选择角色：`Admin`
8. 发送邀请

**步骤 2：接收方接受邀请**

1. 接收方检查邮箱，找到 Railway 邀请邮件
2. 点击邮件中的链接
3. 如果没有 Railway 账号，使用 GitHub 登录创建账号
4. 接受项目邀请

**步骤 3：验证权限**

1. 接收方登录 Railway 控制台
2. 确认可以看到 `help-education-cms` 项目
3. 确认可以查看环境变量、日志、部署历史
4. 确认可以触发手动部署

### 8.4 AWS S3 权限交接

**方式 1：创建新 IAM 用户（推荐）**

1. 登录 AWS 控制台
2. 访问 IAM 服务：https://console.aws.amazon.com/iam
3. 点击 "Users" → "Add users"
4. 输入用户名（例如：`help-cms-admin`）
5. 选择 "Access key - Programmatic access"
6. 点击 "Next: Permissions"
7. 选择 "Attach existing policies directly"
8. 搜索并勾选 `AmazonS3FullAccess`
9. 点击 "Next" 直到完成
10. **重要**：下载 CSV 文件，其中包含 Access Key ID 和 Secret Access Key
11. 将凭证安全地交给接收方

**方式 2：共享现有凭证（不推荐）**

1. 将现有的 `AWS_ACCESS_KEY_ID` 和 `AWS_SECRET_ACCESS_KEY` 交给接收方
2. 建议交接后立即轮换凭证以提高安全性

**步骤 3：验证权限**

1. 接收方配置 AWS CLI：
   ```bash
   aws configure
   # 输入 Access Key ID
   # 输入 Secret Access Key
   # 输入区域（例如：us-east-1）
   ```

2. 测试访问：
   ```bash
   aws s3 ls s3://[bucket-name]/
   ```

3. 确认可以列出文件

### 8.5 CMS 后台管理员账号

**当前管理员账号**：

- **用户名**：`helpadmin`
- **密码**：`HelpAdmin2026!`
- **登录地址**：https://help-education-cms-production.up.railway.app/login

**建议的交接后操作**：

1. **立即修改密码**：
   - 登录 CMS 后台
   - 如果有用户管理功能，通过界面修改密码
   - 或者直接在数据库中更新：
     ```sql
     -- 生成新密码的 bcrypt hash
     -- 使用在线工具：https://bcrypt-generator.com/
     -- 或使用 Node.js：
     -- const bcrypt = require('bcryptjs');
     -- const hash = bcrypt.hashSync('新密码', 10);
     
     UPDATE users 
     SET password = '[新的bcrypt hash]' 
     WHERE username = 'helpadmin';
     ```

2. **创建新管理员账号**：
   - 访问 `/init-admin` 页面
   - 创建新的管理员账号
   - 使用新账号登录并验证权限

3. **禁用或删除旧账号**（可选）：
   ```sql
   -- 禁用旧账号
   UPDATE users SET role = 'user' WHERE username = 'helpadmin';
   
   -- 或完全删除
   DELETE FROM users WHERE username = 'helpadmin';
   ```

### 8.6 其他可选账号

以下账号不是必需的，但如果使用了相关服务，也需要交接：

| 服务 | 用途 | 交接方式 |
|------|------|----------|
| **EmailJS** | 联系表单邮件发送 | 提供账号密码或 API 密钥 |
| **Google Analytics** | 网站访问统计 | 邀请加入 GA 项目 |
| **域名注册商** | 自定义域名管理 | 提供账号密码或转移域名 |
| **SSL 证书提供商** | HTTPS 证书管理 | Railway 自动管理，无需交接 |

### 8.7 交接验证清单

完成所有账号交接后，接收方应逐一验证以下权限：

- [ ] 可以访问 GitHub 仓库并推送代码
- [ ] 可以访问 Railway 控制台并查看项目
- [ ] 可以查看和修改 Railway 环境变量
- [ ] 可以触发 Railway 手动部署
- [ ] 可以访问 Railway 数据库并执行 SQL
- [ ] 可以访问 AWS S3 存储桶并管理文件
- [ ] 可以登录 CMS 后台并管理内容
- [ ] 可以上传图片到媒体库
- [ ] 可以发布新闻和课程
- [ ] 可以查看访问统计数据

---

## 九、运维与维护指南

### 9.1 日常运维任务

**每日检查**：

1. **服务健康检查**：
   - 访问 https://help-education-cms-production.up.railway.app/api/health
   - 确认返回 `{"status":"ok"}`

2. **查看错误日志**：
   - 登录 Railway 控制台
   - 查看最近的错误日志
   - 关注 5xx 错误和数据库连接失败

**每周检查**：

1. **数据库备份**：
   - 导出数据库备份文件
   - 存储到安全位置（本地或云存储）

2. **存储空间检查**：
   - 查看 S3 存储使用量
   - 清理不再使用的临时文件

3. **性能监控**：
   - 查看 Railway 的 CPU 和内存使用情况
   - 如果持续高负载，考虑优化或升级资源

**每月检查**：

1. **费用审查**：
   - 查看 Railway 和 AWS 的账单
   - 确认费用在预算范围内

2. **安全更新**：
   - 检查依赖包是否有安全漏洞
   - 运行 `pnpm audit` 查看漏洞报告
   - 更新有漏洞的依赖包

3. **内容审核**：
   - 检查是否有过期或需要更新的新闻
   - 确认课程信息是否最新

### 9.2 常见问题处理

**问题 1：网站无法访问**

**症状**：访问网站时出现 502 Bad Gateway 或 503 Service Unavailable

**排查步骤**：

1. 检查 Railway 部署状态：
   - 登录 Railway 控制台
   - 查看最新部署是否成功
   - 查看日志中的错误信息

2. 检查数据库连接：
   - 确认 `DATABASE_URL` 环境变量正确
   - 测试数据库连接：
     ```bash
     mysql -h [MYSQLHOST] -P 3306 -u root -p railway
     ```

3. 检查环境变量：
   - 确认所有必需的环境变量都已设置
   - 特别检查 `JWT_SECRET` 和 `NODE_ENV`

4. 重新部署：
   - 在 Railway 控制台点击 "Redeploy"
   - 等待部署完成

**问题 2：无法登录 CMS 后台**

**症状**：输入正确的用户名和密码后仍然无法登录

**排查步骤**：

1. 检查数据库中的用户记录：
   ```sql
   SELECT id, username, role, loginMethod FROM users WHERE username = 'helpadmin';
   ```

2. 确认密码是否正确：
   - 如果忘记密码，可以重置：
     ```sql
     -- 使用 bcrypt 生成新密码的 hash
     -- 例如密码 "NewPassword123!" 的 hash
     UPDATE users 
     SET password = '$2a$10$...[bcrypt hash]...' 
     WHERE username = 'helpadmin';
     ```

3. 检查 JWT_SECRET：
   - 确认 Railway 环境变量中的 `JWT_SECRET` 已设置
   - 如果最近修改过，可能导致现有 token 失效

4. 清除浏览器缓存和 Cookie：
   - 按 Ctrl+Shift+Delete（Windows）或 Cmd+Shift+Delete（Mac）
   - 清除所有缓存和 Cookie
   - 重新访问登录页面

**问题 3：图片上传失败**

**症状**：在媒体库上传图片时出现错误

**排查步骤**：

1. 检查 S3 凭证：
   - 确认环境变量 `AWS_ACCESS_KEY_ID`、`AWS_SECRET_ACCESS_KEY`、`AWS_S3_BUCKET` 已正确设置
   - 测试 S3 访问：
     ```bash
     aws s3 ls s3://[bucket-name]/
     ```

2. 检查文件大小限制：
   - 默认限制为 5MB
   - 如果需要上传更大的文件，修改 `server/routers.ts` 中的限制

3. 检查文件类型：
   - 确认上传的是支持的图片格式（JPG、PNG、GIF、WebP）
   - 检查 MIME 类型是否正确

4. 查看错误日志：
   - 在 Railway 控制台查看详细的错误信息
   - 关注 S3 相关的错误

**问题 4：数据库连接超时**

**症状**：网站响应缓慢，日志中出现数据库连接超时错误

**排查步骤**：

1. 检查数据库状态：
   - 登录 Railway 控制台
   - 查看 MySQL 服务的 CPU 和内存使用情况

2. 优化数据库查询：
   - 检查慢查询日志
   - 为常用查询添加索引

3. 增加连接池大小：
   - 修改 `server/db.ts` 中的连接池配置：
     ```typescript
     export const db = drizzle(connection, { 
       schema,
       mode: 'default',
       pool: {
         max: 10,  // 增加最大连接数
         min: 2,
         idleTimeoutMillis: 30000
       }
     });
     ```

4. 考虑升级数据库资源：
   - 如果数据量增长，可能需要升级 Railway 的数据库计划

### 9.3 性能优化建议

**前端优化**：

1. **图片优化**：
   - 使用 WebP 格式替代 JPG/PNG
   - 压缩图片大小（推荐工具：TinyPNG、ImageOptim）
   - 使用 CDN 加速图片加载

2. **代码分割**：
   - 项目已使用 Vite 的自动代码分割
   - 可以进一步使用 React.lazy() 懒加载组件

3. **缓存策略**：
   - 配置浏览器缓存头
   - 使用 Service Worker 实现离线缓存

**后端优化**：

1. **数据库索引**：
   - 为常用查询字段添加索引
   - 例如：`news.publishDate`、`programs.faculty`

2. **查询优化**：
   - 避免 N+1 查询问题
   - 使用 Drizzle 的 `with` 语法进行关联查询

3. **API 缓存**：
   - 对不常变化的数据使用缓存
   - 可以使用 Redis 或内存缓存

**数据库优化**：

1. **定期清理**：
   - 清理过期的页面浏览记录
   - 归档旧的新闻数据

2. **数据归档**：
   - 将超过 1 年的新闻移动到归档表
   - 保持主表数据量在合理范围

### 9.4 安全最佳实践

**密码管理**：

1. **强密码策略**：
   - 管理员密码至少 12 位
   - 包含大小写字母、数字和特殊字符
   - 定期更换密码（建议每 3-6 个月）

2. **密钥轮换**：
   - 定期轮换 JWT_SECRET
   - 轮换 AWS 访问密钥
   - 轮换数据库密码

**访问控制**：

1. **最小权限原则**：
   - 只授予必要的权限
   - 定期审查用户权限

2. **IP 白名单**（可选）：
   - 如果只需要特定 IP 访问 CMS 后台，可以配置 IP 白名单
   - 在 Railway 或使用反向代理实现

**数据保护**：

1. **定期备份**：
   - 每日自动备份数据库
   - 每周手动备份并下载到本地

2. **加密传输**：
   - 确保所有连接使用 HTTPS
   - 数据库连接启用 SSL

3. **敏感数据处理**：
   - 不要在日志中记录敏感信息
   - 用户密码使用 bcrypt 加密存储

### 9.5 监控与告警

**推荐的监控工具**：

1. **Railway 内置监控**：
   - 查看 CPU、内存、网络使用情况
   - 设置资源使用告警

2. **Uptime 监控**：
   - 使用 UptimeRobot 或 Pingdom 监控网站可用性
   - 配置告警通知（邮件、短信、Slack）

3. **错误追踪**：
   - 集成 Sentry 进行错误追踪
   - 实时接收错误通知

**告警配置示例**（UptimeRobot）：

1. 注册 UptimeRobot 账号
2. 添加新监控：
   - 类型：HTTP(s)
   - URL：https://help-education-cms-production.up.railway.app/api/health
   - 监控间隔：5 分钟
3. 配置告警联系人：
   - 邮箱、短信或 Slack
4. 当网站不可用时自动发送告警

### 9.6 升级与更新

**依赖包更新**：

1. **检查可更新的包**：
   ```bash
   pnpm outdated
   ```

2. **更新所有依赖到最新版本**：
   ```bash
   pnpm update --latest
   ```

3. **测试更新后的代码**：
   ```bash
   pnpm test
   pnpm dev  # 本地测试
   ```

4. **提交并部署**：
   ```bash
   git add package.json pnpm-lock.yaml
   git commit -m "chore: update dependencies"
   git push origin main
   ```

**框架升级**：

当 React、Vite、tRPC 等主要框架发布新版本时：

1. **查看升级指南**：
   - 访问官方文档查看 Breaking Changes
   - 了解新特性和迁移步骤

2. **在本地分支测试**：
   ```bash
   git checkout -b upgrade-react-20
   pnpm add react@20 react-dom@20
   pnpm dev
   pnpm test
   ```

3. **逐步升级**：
   - 不要一次升级所有依赖
   - 先升级主要框架，测试通过后再升级其他包

4. **回滚计划**：
   - 升级前创建 Railway checkpoint
   - 如果出现问题，可以快速回滚

---

## 十、开发指南

### 10.1 本地开发环境搭建

**前置要求**：

- Node.js >= 22.0.0
- pnpm >= 9.0.0
- MySQL >= 8.0
- Git >= 2.30

**步骤 1：克隆代码**

```bash
git clone https://github.com/help-education/help-education-cms.git
cd help-education-cms
```

**步骤 2：安装依赖**

```bash
pnpm install
```

**步骤 3：配置环境变量**

创建 `.env` 文件（不要提交到 Git）：

```bash
# 数据库连接
DATABASE_URL=mysql://root:password@localhost:3306/help_cms

# JWT 密钥（生成随机字符串）
JWT_SECRET=your-super-secret-key-at-least-32-characters

# AWS S3 配置
AWS_ACCESS_KEY_ID=your-access-key-id
AWS_SECRET_ACCESS_KEY=your-secret-access-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name

# 运行环境
NODE_ENV=development
```

**步骤 4：初始化数据库**

```bash
# 创建数据库
mysql -u root -p -e "CREATE DATABASE help_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 运行数据库迁移
pnpm db:push
```

**步骤 5：启动开发服务器**

```bash
pnpm dev
```

访问 http://localhost:3000 查看网站。

**步骤 6：创建管理员账号**

访问 http://localhost:3000/init-admin 创建第一个管理员账号。

### 10.2 开发工作流

**功能开发流程**：

1. **创建功能分支**：
   ```bash
   git checkout -b feature/add-video-support
   ```

2. **编写代码**：
   - 前端代码：`client/src/`
   - 后端代码：`server/`
   - 数据库 schema：`drizzle/schema.ts`

3. **运行测试**：
   ```bash
   pnpm test
   ```

4. **本地测试**：
   ```bash
   pnpm dev
   # 在浏览器中测试新功能
   ```

5. **提交代码**：
   ```bash
   git add .
   git commit -m "feat: add video upload support"
   git push origin feature/add-video-support
   ```

6. **创建 Pull Request**：
   - 在 GitHub 上创建 PR
   - 等待代码审查
   - 合并到 main 分支

7. **自动部署**：
   - 合并后 Railway 自动部署到生产环境

**代码规范**：

- 使用 TypeScript 编写所有代码
- 遵循 ESLint 规则（运行 `pnpm lint` 检查）
- 使用 Prettier 格式化代码（运行 `pnpm format`）
- 为新功能编写单元测试
- 提交信息遵循 Conventional Commits 规范

### 10.3 数据库 Schema 修改

**修改流程**：

1. **编辑 schema 文件**：
   ```typescript
   // drizzle/schema.ts
   export const videos = mysqlTable("videos", {
     id: int("id").autoincrement().primaryKey(),
     title: varchar("title", { length: 500 }).notNull(),
     url: varchar("url", { length: 1000 }).notNull(),
     createdAt: timestamp("createdAt").defaultNow().notNull(),
   });
   ```

2. **生成并应用迁移**：
   ```bash
   pnpm db:push
   ```

3. **更新 TypeScript 类型**：
   ```typescript
   export type Video = typeof videos.$inferSelect;
   export type InsertVideo = typeof videos.$inferInsert;
   ```

4. **添加数据库查询函数**：
   ```typescript
   // server/db.ts
   export async function getVideos() {
     return await db.select().from(videos);
   }
   ```

5. **创建 tRPC 路由**：
   ```typescript
   // server/routers.ts
   videos: {
     list: publicProcedure.query(async () => {
       return await getVideos();
     }),
   }
   ```

6. **前端调用**：
   ```typescript
   // client/src/pages/Videos.tsx
   const { data: videos } = trpc.videos.list.useQuery();
   ```

### 10.4 添加新页面

**步骤 1：创建页面组件**

```typescript
// client/src/pages/Videos.tsx
import { trpc } from '@/lib/trpc';

export default function Videos() {
  const { data: videos, isLoading } = trpc.videos.list.useQuery();
  
  if (isLoading) return <div>Loading...</div>;
  
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-bold mb-8">Videos</h1>
      <div className="grid grid-cols-3 gap-6">
        {videos?.map(video => (
          <div key={video.id} className="border rounded-lg p-4">
            <h2 className="text-xl font-bold">{video.title}</h2>
            <video src={video.url} controls className="w-full mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}
```

**步骤 2：添加路由**

```typescript
// client/src/App.tsx
import Videos from './pages/Videos';

function Router() {
  return (
    <Switch>
      {/* 其他路由 */}
      <Route path="/videos">
        <Videos />
      </Route>
    </Switch>
  );
}
```

**步骤 3：添加导航链接**

```typescript
// client/src/components/Navbar.tsx
<Link href="/videos">Videos</Link>
```

### 10.5 测试指南

**运行测试**：

```bash
# 运行所有测试
pnpm test

# 运行特定测试文件
pnpm test server/auth.test.ts

# 监听模式（自动重新运行）
pnpm test --watch

# 查看测试覆盖率
pnpm test --coverage
```

**编写测试示例**：

```typescript
// server/videos.test.ts
import { describe, it, expect } from 'vitest';
import { getVideos } from './db';

describe('Videos API', () => {
  it('should return all videos', async () => {
    const videos = await getVideos();
    expect(videos).toBeInstanceOf(Array);
  });
  
  it('should create a new video', async () => {
    const video = await createVideo({
      title: 'Test Video',
      url: 'https://example.com/video.mp4'
    });
    expect(video.id).toBeDefined();
    expect(video.title).toBe('Test Video');
  });
});
```

### 10.6 调试技巧

**前端调试**：

1. **使用 React DevTools**：
   - 安装 Chrome 扩展：React Developer Tools
   - 查看组件树和 props/state

2. **使用浏览器开发者工具**：
   - 按 F12 打开开发者工具
   - 在 Console 中查看日志
   - 在 Network 中查看 API 请求

3. **添加调试日志**：
   ```typescript
   console.log('Debug:', { videos, isLoading });
   ```

**后端调试**：

1. **查看服务器日志**：
   - 开发环境：终端中的输出
   - 生产环境：Railway 控制台的 Logs

2. **使用 console.log**：
   ```typescript
   console.log('[Videos API] Fetching videos...');
   const videos = await getVideos();
   console.log('[Videos API] Found', videos.length, 'videos');
   ```

3. **使用 VS Code 调试器**：
   - 在代码中设置断点
   - 按 F5 启动调试
   - 逐步执行代码

**数据库调试**：

1. **查看 SQL 查询**：
   ```typescript
   // 在 server/db.ts 中启用日志
   export const db = drizzle(connection, { 
     schema,
     logger: true  // 打印所有 SQL 查询
   });
   ```

2. **直接执行 SQL**：
   ```bash
   mysql -h localhost -u root -p help_cms
   SELECT * FROM videos;
   ```

---

## 十一、项目文档与资源

### 11.1 项目文档

项目包含以下文档，位于代码仓库根目录：

| 文档名称 | 说明 |
|----------|------|
| `RAILWAY_DEPLOYMENT.md` | Railway 部署详细指南 |
| `PROJECT_HANDOVER.md` | 本交接文档 |
| `todo.md` | 项目任务清单和开发进度 |
| `package.json` | 项目依赖和脚本配置 |

### 11.2 技术文档链接

**核心技术文档**：

- **React 19**：https://react.dev/
- **Vite**：https://vite.dev/
- **Tailwind CSS 4**：https://tailwindcss.com/
- **tRPC 11**：https://trpc.io/
- **Drizzle ORM**：https://orm.drizzle.team/
- **shadcn/ui**：https://ui.shadcn.com/

**部署平台文档**：

- **Railway**：https://docs.railway.app/
- **AWS S3**：https://docs.aws.amazon.com/s3/

**开发工具文档**：

- **pnpm**：https://pnpm.io/
- **Vitest**：https://vitest.dev/
- **TypeScript**：https://www.typescriptlang.org/

### 11.3 学习资源

**推荐教程**：

1. **React 官方教程**：https://react.dev/learn
2. **tRPC 快速入门**：https://trpc.io/docs/quickstart
3. **Drizzle ORM 指南**：https://orm.drizzle.team/docs/overview
4. **Tailwind CSS 教程**：https://tailwindcss.com/docs

**视频教程**：

1. **React 19 新特性**：搜索 YouTube "React 19 Tutorial"
2. **tRPC 完整教程**：https://www.youtube.com/watch?v=UfUbBWIFdJs
3. **Drizzle ORM 入门**：https://www.youtube.com/watch?v=qCLV0Iaq9zU

### 11.4 社区支持

**官方社区**：

- **React Discord**：https://discord.gg/react
- **tRPC Discord**：https://trpc.io/discord
- **Railway Discord**：https://discord.gg/railway

**问题反馈**：

- **GitHub Issues**：https://github.com/help-education/help-education-cms/issues
- **Stack Overflow**：使用标签 `react`, `trpc`, `drizzle-orm`

---

## 十二、联系方式与支持

### 12.1 技术支持

如果在使用或维护项目过程中遇到问题，可以通过以下方式获取帮助：

**项目相关问题**：

- **GitHub Issues**：https://github.com/help-education/help-education-cms/issues
- **邮件支持**：[需要填写技术支持邮箱]

**平台相关问题**：

- **Railway 支持**：https://help.railway.app/
- **AWS 支持**：https://aws.amazon.com/support/

### 12.2 紧急联系方式

**紧急情况处理**（网站宕机、数据丢失等）：

1. **立即检查**：
   - Railway 控制台查看服务状态
   - 查看错误日志定位问题

2. **快速恢复**：
   - 回滚到上一个稳定版本
   - 从备份恢复数据库

3. **联系支持**：
   - Railway 紧急支持：https://railway.app/help
   - AWS 紧急支持：https://aws.amazon.com/support/

### 12.3 项目维护者

**当前维护者**：

- **开发者**：Manus AI
- **项目负责人**：[需要填写]
- **技术联系人**：[需要填写]

**交接后维护者**：

- **新负责人**：[待填写]
- **技术联系人**：[待填写]
- **紧急联系方式**：[待填写]

---

## 十三、附录

### 13.1 环境变量完整列表

| 变量名 | 类型 | 必需 | 说明 | 示例值 |
|--------|------|------|------|--------|
| `DATABASE_URL` | String | ✅ | MySQL 连接字符串 | `mysql://user:pass@host:3306/db` |
| `JWT_SECRET` | String | ✅ | JWT 签名密钥 | `your-random-secret-key-32-chars` |
| `NODE_ENV` | String | ✅ | 运行环境 | `production` 或 `development` |
| `PORT` | Number | ❌ | 服务端口 | `3000` |
| `AWS_ACCESS_KEY_ID` | String | ✅ | AWS 访问密钥 ID | `AKIAIOSFODNN7EXAMPLE` |
| `AWS_SECRET_ACCESS_KEY` | String | ✅ | AWS 访问密钥 | `wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY` |
| `AWS_REGION` | String | ✅ | S3 存储桶区域 | `us-east-1` |
| `AWS_S3_BUCKET` | String | ✅ | S3 存储桶名称 | `help-cms-media` |
| `BUILT_IN_FORGE_API_KEY` | String | ❌ | Manus 内置 API 密钥 | `[Manus 平台提供]` |
| `BUILT_IN_FORGE_API_URL` | String | ❌ | Manus 内置 API 地址 | `https://api.manus.im` |
| `VITE_FRONTEND_FORGE_API_KEY` | String | ❌ | 前端 API 密钥 | `[Manus 平台提供]` |
| `VITE_FRONTEND_FORGE_API_URL` | String | ❌ | 前端 API 地址 | `https://api.manus.im` |

### 13.2 常用命令速查表

**开发命令**：

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 运行测试
pnpm test

# 代码检查
pnpm lint

# 代码格式化
pnpm format

# 数据库迁移
pnpm db:push

# 生成数据库迁移文件
pnpm db:generate

# 查看数据库 Studio
pnpm db:studio
```

**Git 命令**：

```bash
# 克隆仓库
git clone https://github.com/help-education/help-education-cms.git

# 创建新分支
git checkout -b feature/new-feature

# 提交代码
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature

# 拉取最新代码
git pull origin main

# 查看状态
git status

# 查看提交历史
git log --oneline
```

**数据库命令**：

```bash
# 连接数据库
mysql -h [host] -P 3306 -u root -p railway

# 导出数据库
mysqldump -h [host] -P 3306 -u root -p railway > backup.sql

# 导入数据库
mysql -h [host] -P 3306 -u root -p railway < backup.sql

# 查看所有表
SHOW TABLES;

# 查看表结构
DESCRIBE users;

# 查询数据
SELECT * FROM news LIMIT 10;
```

**AWS CLI 命令**：

```bash
# 配置 AWS CLI
aws configure

# 列出 S3 存储桶
aws s3 ls

# 列出存储桶中的文件
aws s3 ls s3://[bucket-name]/media/

# 上传文件
aws s3 cp ./local-file.jpg s3://[bucket-name]/media/file.jpg

# 下载文件
aws s3 cp s3://[bucket-name]/media/file.jpg ./local-file.jpg

# 删除文件
aws s3 rm s3://[bucket-name]/media/file.jpg

# 同步文件夹
aws s3 sync ./local-folder s3://[bucket-name]/media/
```

### 13.3 故障排查检查清单

**网站无法访问**：

- [ ] Railway 服务是否正常运行？
- [ ] 最新部署是否成功？
- [ ] 数据库连接是否正常？
- [ ] 环境变量是否正确配置？
- [ ] 域名 DNS 是否正确解析？

**登录失败**：

- [ ] 用户名和密码是否正确？
- [ ] 数据库中是否存在该用户？
- [ ] JWT_SECRET 是否正确配置？
- [ ] 浏览器 Cookie 是否被禁用？
- [ ] 是否清除了浏览器缓存？

**图片上传失败**：

- [ ] AWS S3 凭证是否正确？
- [ ] S3 存储桶是否存在？
- [ ] 文件大小是否超过限制？
- [ ] 文件类型是否支持？
- [ ] 网络连接是否正常？

**数据库错误**：

- [ ] DATABASE_URL 是否正确？
- [ ] 数据库服务是否运行？
- [ ] 数据库迁移是否完成？
- [ ] 数据库连接数是否达到上限？
- [ ] 是否有慢查询导致超时？

### 13.4 术语表

| 术语 | 英文 | 说明 |
|------|------|------|
| CMS | Content Management System | 内容管理系统 |
| tRPC | TypeScript Remote Procedure Call | 类型安全的 RPC 框架 |
| ORM | Object-Relational Mapping | 对象关系映射 |
| JWT | JSON Web Token | 基于 JSON 的令牌认证 |
| S3 | Simple Storage Service | AWS 对象存储服务 |
| PaaS | Platform as a Service | 平台即服务 |
| CRUD | Create, Read, Update, Delete | 增删改查操作 |
| SEO | Search Engine Optimization | 搜索引擎优化 |
| SSL | Secure Sockets Layer | 安全套接字层 |
| CDN | Content Delivery Network | 内容分发网络 |
| API | Application Programming Interface | 应用程序接口 |
| UI | User Interface | 用户界面 |
| UX | User Experience | 用户体验 |
| HMR | Hot Module Replacement | 热模块替换 |
| IAM | Identity and Access Management | 身份和访问管理 |

---

## 十四、交接确认

### 14.1 交接清单

请接收方逐项确认以下内容已完成交接：

**代码与文档**：

- [ ] 已获得 GitHub 仓库访问权限
- [ ] 已克隆代码到本地
- [ ] 已阅读本交接文档
- [ ] 已阅读 RAILWAY_DEPLOYMENT.md
- [ ] 已了解项目技术架构

**平台与账号**：

- [ ] 已获得 Railway 项目访问权限
- [ ] 已获得 AWS S3 访问凭证
- [ ] 已获得 CMS 后台管理员账号
- [ ] 已修改默认管理员密码
- [ ] 已配置本地开发环境

**数据与备份**：

- [ ] 已了解数据库结构
- [ ] 已获得数据库连接信息
- [ ] 已完成数据库备份
- [ ] 已了解 S3 存储结构
- [ ] 已测试数据库和 S3 访问

**运维与监控**：

- [ ] 已了解日常运维任务
- [ ] 已配置监控告警
- [ ] 已测试部署流程
- [ ] 已了解故障排查方法
- [ ] 已获得紧急联系方式

### 14.2 交接签署

**交出方确认**：

- 姓名：_____________________
- 日期：_____________________
- 签名：_____________________

**接收方确认**：

- 姓名：_____________________
- 日期：_____________________
- 签名：_____________________

---

## 结语

本文档详细记录了 HELP Education CMS 项目的所有关键信息，包括技术架构、部署配置、账号权限、运维指南等。接收方在完成交接后，应能够独立管理和维护该项目。

如果在使用过程中遇到任何问题，请参考本文档的相关章节，或通过联系方式获取技术支持。建议定期更新本文档，记录新的变更和最佳实践，以便未来的交接和维护工作。

祝项目运营顺利！

---

**文档版本历史**：

| 版本 | 日期 | 修改内容 | 修改人 |
|------|------|----------|--------|
| 1.0 | 2026-02-02 | 初始版本 | Manus AI |

---

**附件清单**：

1. Railway 部署文档（RAILWAY_DEPLOYMENT.md）
2. 项目任务清单（todo.md）
3. 数据库备份文件（需要手动导出）
4. 环境变量配置模板（需要手动创建）

---

*本文档由 Manus AI 自动生成，最后更新时间：2026年2月2日*
