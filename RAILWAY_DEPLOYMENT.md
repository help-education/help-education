# Railway 部署指南

本文档将指导您如何将 HELP Education CMS 系统部署到 Railway 平台。

## 前置条件

- GitHub 账号（代码已推送到 GitHub）
- Railway 账号（可使用 GitHub 登录）

## 部署步骤

### 第一步：创建 Railway 账号

1. 访问 [Railway](https://railway.app/)
2. 点击 "Login" 或 "Start a New Project"
3. 选择 "Login with GitHub" 使用 GitHub 账号登录

### 第二步：创建新项目

1. 登录后，点击 "New Project"
2. 选择 "Deploy from GitHub repo"
3. 授权 Railway 访问您的 GitHub 仓库
4. 选择 `help-education/help-education-cms` 仓库

### 第三步：添加 MySQL 数据库

1. 在项目页面，点击 "New" -> "Database" -> "Add MySQL"
2. Railway 会自动创建一个 MySQL 数据库实例
3. 数据库创建后，点击数据库服务查看连接信息

### 第四步：配置环境变量

在项目的 "Variables" 标签页中，添加以下环境变量：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `DATABASE_URL` | MySQL 连接字符串（Railway 会自动注入） | `mysql://user:pass@host:port/db` |
| `JWT_SECRET` | JWT 签名密钥（随机字符串） | `your-super-secret-key-here` |
| `NODE_ENV` | 运行环境 | `production` |
| `PORT` | 服务端口（Railway 自动设置） | `3000` |

**注意**：如果您使用 Railway 的 MySQL 数据库，可以使用变量引用：
- 点击 "Add Variable Reference"
- 选择 MySQL 服务的 `DATABASE_URL`

### 第五步：触发部署

1. 配置完成后，Railway 会自动开始部署
2. 您可以在 "Deployments" 标签页查看部署日志
3. 部署成功后，点击 "Settings" -> "Networking" -> "Generate Domain" 获取公开访问地址

### 第六步：初始化数据库

部署成功后，需要运行数据库迁移：

1. 在 Railway 项目中，打开 "Settings" -> "Service"
2. 找到 "Railway Shell" 或使用 Railway CLI
3. 运行命令：`pnpm db:push`

或者，您可以在本地连接到 Railway 数据库运行迁移：
```bash
# 设置 DATABASE_URL 环境变量为 Railway 提供的连接字符串
export DATABASE_URL="mysql://..."
pnpm db:push
```

### 第七步：创建管理员账号

1. 访问您的网站地址：`https://your-app.railway.app/init-admin`
2. 填写管理员用户名和密码
3. 点击 "创建管理员账号"
4. 创建成功后，访问 `/login` 登录 CMS 后台

## 环境变量参考

### 必需变量

```
DATABASE_URL=mysql://user:password@host:port/database
JWT_SECRET=your-random-secret-key-at-least-32-characters
```

### 可选变量

```
NODE_ENV=production
PORT=3000
```

## 常见问题

### Q: 部署失败，提示找不到 pnpm？
A: Railway 使用 Nixpacks 构建，已配置自动安装 pnpm。如果仍有问题，检查 `nixpacks.toml` 文件是否存在。

### Q: 数据库连接失败？
A: 确保 `DATABASE_URL` 格式正确，并且包含 SSL 参数（如果需要）：
```
mysql://user:pass@host:port/db?ssl={"rejectUnauthorized":true}
```

### Q: 如何查看日志？
A: 在 Railway 项目页面，点击服务卡片，然后选择 "Logs" 标签页。

### Q: 如何设置自定义域名？
A: 在 "Settings" -> "Networking" -> "Custom Domain" 中添加您的域名，并按照提示配置 DNS。

## 费用说明

Railway 提供以下免费额度：
- 每月 $5 免费额度
- 500 小时执行时间
- 100 GB 出站流量

对于小型 CMS 系统，免费额度通常足够使用。

## 支持

如有问题，请参考：
- [Railway 文档](https://docs.railway.app/)
- [Railway Discord 社区](https://discord.gg/railway)
