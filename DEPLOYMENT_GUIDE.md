# HELP Education CMS - Vercel 部署指南

## 📋 部署前准备

### 1. GitHub 仓库
✅ 已完成 - 代码已推送到：https://github.com/help-education/help-education-cms

### 2. 数据库准备
您需要一个MySQL/TiDB数据库用于生产环境。推荐使用：
- **TiDB Cloud** (推荐) - 免费套餐支持5GB存储
- **PlanetScale** - 免费套餐支持5GB存储
- **Railway** - 提供MySQL数据库服务

## 🚀 Vercel 部署步骤

### 步骤 1：导入 GitHub 项目

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "Add New..." → "Project"
3. 选择 "Import Git Repository"
4. 找到并选择 `help-education/help-education-cms` 仓库
5. 点击 "Import"

### 步骤 2：配置项目设置

在项目配置页面，设置以下选项：

**Framework Preset:** Other (保持默认)

**Build & Development Settings:**
- Build Command: `pnpm install && pnpm build`
- Output Directory: `client/dist`
- Install Command: `pnpm install`

**Root Directory:** `.` (保持默认)

### 步骤 3：配置环境变量

在 "Environment Variables" 部分，添加以下环境变量：

#### 必需的环境变量：

```bash
# 数据库连接
DATABASE_URL=mysql://username:password@host:port/database?ssl={"rejectUnauthorized":true}

# JWT密钥（用于session加密，请生成一个随机字符串）
JWT_SECRET=your-random-secret-key-here-min-32-chars

# Manus OAuth配置（如果需要保留OAuth功能）
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://portal.manus.im
VITE_APP_ID=your-app-id

# 网站配置
VITE_APP_TITLE=HELP Education CMS
VITE_APP_LOGO=/logo.png

# 所有者信息（可选）
OWNER_NAME=Admin
OWNER_OPEN_ID=admin

# Manus内置服务（如果使用）
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your-api-key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your-frontend-api-key

# 分析服务（可选）
VITE_ANALYTICS_ENDPOINT=https://analytics.example.com
VITE_ANALYTICS_WEBSITE_ID=your-website-id
```

#### 生成JWT_SECRET的方法：

在终端运行以下命令生成随机密钥：
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 步骤 4：部署

1. 确认所有配置正确
2. 点击 "Deploy" 按钮
3. 等待部署完成（通常需要2-5分钟）

### 步骤 5：首次使用 - 创建管理员账号

部署成功后：

1. 访问您的Vercel部署URL（例如：https://help-education-cms.vercel.app）
2. 访问 `/init-admin` 路径创建第一个管理员账号
   - 用户名：至少3个字符
   - 密码：至少6个字符
   - 姓名：管理员姓名
   - 邮箱：可选
3. 创建成功后，使用用户名和密码在 `/login` 登录
4. 登录后访问 `/admin` 进入CMS管理后台

## 🔧 数据库配置详细说明

### TiDB Cloud 配置示例

1. 注册 [TiDB Cloud](https://tidbcloud.com/)
2. 创建免费的 Serverless Tier 集群
3. 获取连接字符串，格式如下：
```
mysql://username.root:password@gateway01.region.prod.aws.tidbcloud.com:4000/database?ssl={"rejectUnauthorized":true}
```

### PlanetScale 配置示例

1. 注册 [PlanetScale](https://planetscale.com/)
2. 创建新数据库
3. 获取连接字符串，格式如下：
```
mysql://username:password@region.connect.psdb.cloud/database?ssl={"rejectUnauthorized":true}
```

## 📝 部署后检查清单

- [ ] 网站首页可以正常访问
- [ ] 可以访问 `/init-admin` 创建管理员账号
- [ ] 可以使用用户名密码登录 `/login`
- [ ] 登录后可以访问 `/admin` 管理后台
- [ ] 可以创建、编辑、发布新闻
- [ ] 可以创建、编辑、发布课程
- [ ] 可以上传图片到媒体库
- [ ] 网站前端可以正常显示新闻和课程

## 🔐 安全建议

1. **立即创建管理员账号**：部署后第一时间访问 `/init-admin` 创建管理员账号
2. **使用强密码**：管理员密码应包含大小写字母、数字和特殊字符
3. **妥善保管凭据**：将管理员用户名和密码记录在安全的地方
4. **定期备份数据库**：设置数据库自动备份计划
5. **监控部署日志**：定期检查Vercel部署日志，确保没有错误

## 🆘 常见问题

### Q: 部署失败，显示数据库连接错误
A: 检查 `DATABASE_URL` 环境变量是否正确，确保数据库服务正常运行

### Q: 创建管理员账号时提示"Admin access required"
A: 这表示已经有管理员账号存在。如果忘记密码，需要直接在数据库中修改

### Q: 登录后显示"权限不足"
A: 检查数据库中用户的 `role` 字段是否为 `admin`

### Q: 图片上传失败
A: 检查S3相关的环境变量是否配置正确

## 📞 技术支持

如有问题，请查看：
- Vercel部署日志：在Vercel Dashboard中查看
- 数据库连接状态：在数据库服务商控制台查看
- 应用日志：在Vercel的Function Logs中查看

---

**部署完成后，请妥善保管本文档和管理员凭据！**
