# HELP Education CMS - 项目交接文档

**项目名称**：HELP Education CMS  
**交接日期**：2026年2月2日  
**文档版本**：1.0

---

## 一、项目访问信息

### 1.1 生产环境

| 项目 | 信息 |
|------|------|
| **主域名** | https://help-education.com |
| **备用域名** | https://www.help-education.com |
| **Railway 域名** | https://help-education-cms-production.up.railway.app |
| **CMS 后台** | https://help-education.com/login |
| **管理员账号** | `helpadmin` |
| **管理员密码** | `HelpAdmin2026!` |

> ⚠️ **安全提示**：交接完成后请立即修改管理员密码

### 1.2 开发环境

| 项目 | 信息 |
|------|------|
| **Manus 预览** | https://helpedcms-kcpv6ngt.manus.space |
| **项目路径** | /home/ubuntu/help-education-cms |
| **最新版本** | e5f1acfc |

---

## 二、代码仓库

### 2.1 GitHub 仓库

| 项目 | 信息 |
|------|------|
| **仓库地址** | https://github.com/help-education/help-education-cms |
| **组织名称** | help-education |
| **默认分支** | main |
| **部署方式** | 推送到 main 分支自动部署到 Railway |

### 2.2 权限交接步骤

1. 登录 GitHub 账号
2. 进入仓库 Settings → Collaborators
3. 点击 "Add people" 邀请接收方
4. 授予 "Admin" 权限
5. 接收方接受邀请并确认访问权限

---

## 三、部署平台

### 3.1 Railway 项目

| 项目 | 信息 |
|------|------|
| **平台** | Railway (https://railway.app) |
| **项目名称** | help-education-cms |
| **服务名称** | help-education-cms (Web 服务) |
| **部署区域** | US West |
| **自动部署** | ✅ 已启用（GitHub main 分支） |

### 3.2 权限交接步骤

1. 登录 Railway 控制台
2. 进入项目 Settings → Members
3. 点击 "Invite Member" 邀请接收方邮箱
4. 授予 "Admin" 角色
5. 接收方通过邮件接受邀请

### 3.3 Railway 服务配置

| 配置项 | 值 |
|--------|-----|
| **启动命令** | `pnpm start` |
| **构建命令** | `pnpm install && pnpm build` |
| **端口** | 3000（自动检测） |
| **健康检查** | / |

---

## 四、数据库

### 4.1 数据库信息

| 项目 | 信息 |
|------|------|
| **数据库类型** | MySQL 8.0 |
| **托管平台** | Railway |
| **服务名称** | mysql |
| **连接方式** | 通过环境变量 `DATABASE_URL` |

### 4.2 获取数据库连接信息

1. 登录 Railway 控制台
2. 选择 `help-education-cms` 项目
3. 点击 `mysql` 服务
4. 进入 **Variables** 标签页
5. 查看以下变量：
   - `MYSQL_HOST`
   - `MYSQL_PORT`
   - `MYSQL_USER`
   - `MYSQL_PASSWORD`
   - `MYSQL_DATABASE`
   - `DATABASE_URL`（完整连接字符串）

### 4.3 数据库表结构

| 表名 | 说明 | 主要字段 |
|------|------|----------|
| **users** | 用户表 | id, openId, name, email, role, createdAt |
| **news** | 新闻表 | id, title, content, category, status, publishedAt |
| **programs** | 课程表 | id, title, description, type, level, duration |
| **media** | 媒体表 | id, url, fileKey, type, uploadedBy, createdAt |
| **pageViews** | 访问统计 | id, path, timestamp, userAgent |

### 4.4 数据库管理

**方式 1：通过 Railway 控制台**
- 进入 `mysql` 服务 → Data 标签页
- 可直接执行 SQL 查询

**方式 2：使用数据库客户端**
- 推荐工具：MySQL Workbench、TablePlus、DBeaver
- 使用上述连接信息连接数据库
- ⚠️ **必须启用 SSL 连接**

**方式 3：通过项目管理界面**
- 访问 Manus 管理界面的 Database 面板
- 提供可视化 CRUD 操作

---

## 五、文件存储

### 5.1 AWS S3 配置

| 项目 | 信息 |
|------|------|
| **存储服务** | AWS S3 |
| **Bucket 名称** | 通过 Railway 环境变量配置 |
| **访问方式** | 通过 `server/storage.ts` 中的 `storagePut` 和 `storageGet` 函数 |
| **权限** | 公开读取，服务端写入 |

### 5.2 环境变量

S3 相关的访问凭证已配置在 Railway 环境变量中：
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `AWS_S3_BUCKET`

### 5.3 权限交接步骤

**方式 1：创建新的 IAM 用户（推荐）**
1. 登录 AWS 控制台
2. 进入 IAM → Users → Add users
3. 创建新用户并授予 S3 访问权限
4. 生成访问密钥（Access Key ID 和 Secret Access Key）
5. 在 Railway 更新环境变量

**方式 2：共享现有凭证**
1. 将当前的 AWS 访问密钥提供给接收方
2. 建议交接后立即轮换密钥

---

## 六、环境变量

### 6.1 关键环境变量列表

以下环境变量已在 Railway 配置，接收方需要确认：

| 变量名 | 说明 | 来源 |
|--------|------|------|
| `DATABASE_URL` | 数据库连接字符串 | Railway 自动注入 |
| `JWT_SECRET` | JWT 签名密钥 | 系统生成 |
| `VITE_APP_ID` | Manus OAuth 应用 ID | Manus 平台 |
| `OAUTH_SERVER_URL` | OAuth 服务器地址 | Manus 平台 |
| `VITE_OAUTH_PORTAL_URL` | OAuth 登录页面地址 | Manus 平台 |
| `OWNER_OPEN_ID` | 项目所有者 OpenID | Manus 平台 |
| `OWNER_NAME` | 项目所有者姓名 | Manus 平台 |
| `AWS_ACCESS_KEY_ID` | AWS 访问密钥 ID | AWS IAM |
| `AWS_SECRET_ACCESS_KEY` | AWS 访问密钥 | AWS IAM |
| `AWS_REGION` | AWS 区域 | AWS 配置 |
| `AWS_S3_BUCKET` | S3 存储桶名称 | AWS 配置 |
| `BUILT_IN_FORGE_API_URL` | Manus 内置 API 地址 | Manus 平台 |
| `BUILT_IN_FORGE_API_KEY` | Manus API 密钥（服务端） | Manus 平台 |
| `VITE_FRONTEND_FORGE_API_KEY` | Manus API 密钥（前端） | Manus 平台 |
| `VITE_APP_TITLE` | 网站标题 | 自定义配置 |
| `VITE_APP_LOGO` | 网站 Logo URL | 自定义配置 |

### 6.2 查看和修改环境变量

1. 登录 Railway 控制台
2. 选择 `help-education-cms` 项目
3. 点击 Web 服务
4. 进入 **Variables** 标签页
5. 可查看、添加、修改环境变量
6. 修改后服务会自动重启

---

## 七、域名配置

### 7.1 自定义域名

| 域名 | 状态 | 配置 |
|------|------|------|
| **help-education.com** | ✅ 已配置 | A 记录指向 Railway |
| **www.help-education.com** | ✅ 已配置 | CNAME 记录指向 Railway |

### 7.2 DNS 记录

**根域名（help-education.com）**
```
类型: A
名称: @ 或 留空
值: [Railway 提供的 IP 地址]
TTL: 3600
```

**www 子域名（www.help-education.com）**
```
类型: CNAME
名称: www
值: help-education-cms-production.up.railway.app
TTL: 3600
```

### 7.3 SSL 证书

| 项目 | 信息 |
|------|------|
| **证书提供商** | Let's Encrypt |
| **自动续期** | ✅ 已启用（每 90 天） |
| **HTTPS** | ✅ 已启用 |
| **证书状态** | 在 Railway 控制台 → Settings → Networking 查看 |

### 7.4 域名管理权限

接收方需要获得域名注册商的访问权限以管理 DNS 记录：
1. 确认域名注册商（GoDaddy、Namecheap、阿里云等）
2. 登录域名注册商账号
3. 邀请接收方或转移域名所有权
4. 接收方确认可以访问 DNS 管理界面

---

## 八、技术架构

### 8.1 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| **前端框架** | React | 19.x |
| **UI 框架** | Tailwind CSS | 4.x |
| **后端框架** | Express | 4.x |
| **API 层** | tRPC | 11.x |
| **数据库** | MySQL | 8.0 |
| **ORM** | Drizzle ORM | 最新 |
| **运行时** | Node.js | 22.13.0 |
| **包管理器** | pnpm | 最新 |
| **构建工具** | Vite | 最新 |

### 8.2 项目结构

```
help-education-cms/
├── client/                 # 前端代码
│   ├── src/
│   │   ├── pages/         # 页面组件
│   │   ├── components/    # UI 组件
│   │   ├── lib/           # tRPC 客户端
│   │   └── App.tsx        # 路由配置
│   └── public/            # 静态资源
├── server/                # 后端代码
│   ├── routers.ts         # tRPC 路由
│   ├── db.ts              # 数据库查询
│   └── _core/             # 核心功能（不要修改）
├── drizzle/               # 数据库 Schema
│   └── schema.ts          # 表结构定义
├── shared/                # 共享类型和常量
└── package.json           # 依赖配置
```

---

## 九、核心功能

### 9.1 CMS 后台功能

| 功能模块 | 说明 |
|----------|------|
| **用户管理** | 管理员和普通用户，基于角色的权限控制 |
| **新闻管理** | 创建、编辑、发布、删除新闻文章，支持富文本编辑 |
| **课程管理** | 管理学位课程和预科课程信息 |
| **媒体库** | 上传和管理图片、文档等媒体文件（存储在 S3） |
| **访问统计** | 记录页面访问量（UV/PV） |

### 9.2 前台网站功能

| 功能模块 | 说明 |
|----------|------|
| **首页** | 学校介绍、特色展示、新闻动态 |
| **学术** | 学术概览、学院列表、课程详情 |
| **招生** | 申请流程、申请要求、在线咨询 |
| **精英赋能** | 精英学位课程、预科课程介绍 |
| **联系我们** | 联系表单、地图位置 |

---

## 十、运维指南

### 10.1 日常运维任务

| 频率 | 任务 | 操作 |
|------|------|------|
| **每日** | 检查网站可用性 | 访问 https://help-education.com 确认正常 |
| **每日** | 查看错误日志 | Railway 控制台 → Deployments → Logs |
| **每周** | 检查数据库备份 | Railway 控制台 → mysql → Backups |
| **每月** | 审查访问统计 | CMS 后台 → 统计面板 |
| **每月** | 检查 SSL 证书 | Railway 控制台 → Settings → Networking |

### 10.2 常见问题排查

**问题 1：网站无法访问**
1. 检查 Railway 服务状态（控制台 → Deployments）
2. 查看服务日志（Logs 标签页）
3. 检查域名 DNS 解析是否正常
4. 确认 SSL 证书有效

**问题 2：CMS 后台登录失败**
1. 确认用户名和密码正确
2. 检查数据库连接是否正常
3. 查看服务日志中的错误信息
4. 确认 OAuth 服务正常运行

**问题 3：图片上传失败**
1. 检查 S3 访问凭证是否有效
2. 确认 S3 存储桶权限配置正确
3. 查看服务日志中的错误信息
4. 检查文件大小是否超过限制（默认 10MB）

**问题 4：部署失败**
1. 查看 Railway 构建日志
2. 检查 package.json 依赖是否正确
3. 确认环境变量配置完整
4. 尝试回滚到上一个成功的部署

### 10.3 紧急联系方式

| 平台 | 支持渠道 |
|------|----------|
| **Railway** | https://help.railway.app/ 或 Discord 社区 |
| **GitHub** | https://support.github.com/ |
| **AWS** | AWS Support Center（需要支持计划） |

---

## 十一、开发指南

### 11.1 本地开发环境搭建

**前置要求**：
- Node.js 22.13.0 或更高版本
- pnpm 包管理器
- Git

**步骤**：

```bash
# 1. 克隆仓库
git clone https://github.com/help-education/help-education-cms.git
cd help-education-cms

# 2. 安装依赖
pnpm install

# 3. 配置环境变量
# 从 Railway 控制台复制环境变量到本地 .env 文件

# 4. 推送数据库 Schema
pnpm db:push

# 5. 启动开发服务器
pnpm dev

# 6. 访问本地网站
# 前端: http://localhost:5173
# 后端: http://localhost:3000
```

### 11.2 开发工作流

**添加新功能**：
1. 在 `drizzle/schema.ts` 定义数据库表
2. 运行 `pnpm db:push` 推送 Schema
3. 在 `server/db.ts` 添加数据库查询函数
4. 在 `server/routers.ts` 添加 tRPC 路由
5. 在 `client/src/pages/` 创建页面组件
6. 在 `client/src/App.tsx` 注册路由
7. 编写测试（`server/*.test.ts`）
8. 运行 `pnpm test` 验证
9. 提交代码并推送到 GitHub

**修改数据库 Schema**：
```bash
# 1. 编辑 drizzle/schema.ts
# 2. 推送变更
pnpm db:push
# 3. 验证变更
pnpm db:studio  # 打开可视化数据库管理界面
```

### 11.3 测试

```bash
# 运行所有测试
pnpm test

# 运行特定测试文件
pnpm test server/auth.logout.test.ts

# 查看测试覆盖率
pnpm test --coverage
```

---

## 十二、安全建议

### 12.1 立即执行的安全措施

- [ ] 修改 CMS 后台管理员密码（`helpadmin` / `HelpAdmin2026!`）
- [ ] 轮换 `JWT_SECRET` 环境变量
- [ ] 轮换 AWS 访问密钥
- [ ] 审查 Railway 项目成员列表，移除不需要的访问权限
- [ ] 审查 GitHub 仓库协作者列表，移除不需要的访问权限

### 12.2 持续安全实践

- 定期更新依赖包（`pnpm update`）
- 定期备份数据库
- 启用 Railway 的自动备份功能
- 监控异常登录和 API 调用
- 定期审查访问日志
- 使用强密码和双因素认证

---

## 十三、监控与告警

### 13.1 推荐的监控工具

| 工具 | 用途 | 价格 |
|------|------|------|
| **UptimeRobot** | 网站可用性监控 | 免费 |
| **Railway Metrics** | 服务性能监控 | Railway 内置 |
| **Google Analytics** | 用户行为分析 | 免费 |
| **Sentry** | 错误追踪 | 免费额度 |

### 13.2 配置建议

1. **UptimeRobot**：
   - 监控 `https://help-education.com`
   - 检查间隔：5 分钟
   - 告警方式：邮件 + SMS

2. **Railway Metrics**：
   - 在 Railway 控制台查看 CPU、内存、网络使用情况
   - 设置资源使用告警阈值

3. **Google Analytics**：
   - 在 `client/index.html` 添加 GA 跟踪代码
   - 监控访问量、用户行为、转化率

---

## 十四、交接确认清单

### 14.1 账号与权限

- [ ] GitHub 仓库访问权限已转移
- [ ] Railway 项目管理权限已转移
- [ ] AWS S3 访问凭证已提供或创建新 IAM 用户
- [ ] 域名注册商访问权限已转移
- [ ] CMS 后台管理员密码已知晓

### 14.2 环境验证

- [ ] 可以访问 https://help-education.com
- [ ] 可以访问 https://www.help-education.com
- [ ] 可以登录 CMS 后台
- [ ] 可以登录 Railway 控制台并查看项目
- [ ] 可以登录 GitHub 并访问仓库
- [ ] 可以访问数据库（通过 Railway 或数据库客户端）

### 14.3 技术理解

- [ ] 了解项目技术栈和架构
- [ ] 了解代码仓库结构
- [ ] 了解数据库表结构
- [ ] 了解部署流程（GitHub → Railway）
- [ ] 了解环境变量配置
- [ ] 了解日常运维任务

### 14.4 文档与资源

- [ ] 已阅读本交接文档
- [ ] 已阅读项目 README.md
- [ ] 已阅读自定义域名配置指南（CUSTOM_DOMAIN_SETUP.md）
- [ ] 已阅读详细交接文档（PROJECT_HANDOVER.md，可选）
- [ ] 知道如何查找 Railway、GitHub、AWS 的官方文档

---

## 十五、交接签署

### 15.1 交接方信息

| 项目 | 信息 |
|------|------|
| **交接方姓名** | _________________ |
| **交接方职位** | _________________ |
| **交接日期** | _________________ |
| **签名** | _________________ |

### 15.2 接收方信息

| 项目 | 信息 |
|------|------|
| **接收方姓名** | _________________ |
| **接收方职位** | _________________ |
| **接收日期** | _________________ |
| **签名** | _________________ |

### 15.3 确认声明

接收方确认：
- 已收到所有账号和访问权限
- 已验证所有系统可正常访问
- 已理解项目技术架构和运维要求
- 已知晓紧急联系方式和支持渠道

---

## 十六、附录

### 16.1 快速命令参考

```bash
# 本地开发
pnpm dev                    # 启动开发服务器
pnpm build                  # 构建生产版本
pnpm start                  # 启动生产服务器
pnpm test                   # 运行测试

# 数据库
pnpm db:push                # 推送 Schema 变更
pnpm db:studio              # 打开数据库管理界面

# 代码质量
pnpm lint                   # 代码检查
pnpm format                 # 代码格式化

# Git 操作
git pull origin main        # 拉取最新代码
git add .                   # 暂存所有变更
git commit -m "message"     # 提交变更
git push origin main        # 推送到 GitHub（触发自动部署）
```

### 16.2 重要链接

| 资源 | 链接 |
|------|------|
| **生产网站** | https://help-education.com |
| **CMS 后台** | https://help-education.com/login |
| **GitHub 仓库** | https://github.com/help-education/help-education-cms |
| **Railway 控制台** | https://railway.app |
| **Railway 文档** | https://docs.railway.app |
| **tRPC 文档** | https://trpc.io/docs |
| **Drizzle ORM 文档** | https://orm.drizzle.team/docs |
| **React 文档** | https://react.dev |
| **Tailwind CSS 文档** | https://tailwindcss.com/docs |

---

**交接完成后的下一步**：

1. ✅ 确认所有访问权限已正确转移
2. ✅ 修改所有敏感密码和密钥
3. ✅ 在本地搭建开发环境并运行项目
4. ✅ 登录 CMS 后台熟悉功能
5. ✅ 配置监控和告警工具
6. ✅ 建立定期备份计划

如有任何问题，请参考详细交接文档（PROJECT_HANDOVER.md）或联系相关平台的技术支持。

---

*本文档由 Manus AI 生成，最后更新时间：2026年2月2日*
