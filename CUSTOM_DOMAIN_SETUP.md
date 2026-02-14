# 自定义域名配置指南

**域名**：help-education.com  
**目标平台**：Railway  
**最后更新**：2026年2月2日

---

## 一、配置步骤概览

将 `help-education.com` 解析到 Railway 部署的项目需要两个步骤：

1. **在 Railway 添加自定义域名**：告诉 Railway 您要使用这个域名
2. **在域名注册商配置 DNS**：将域名指向 Railway 的服务器

整个过程通常需要 5-30 分钟（主要是等待 DNS 传播）。

---

## 二、步骤 1：在 Railway 添加自定义域名

### 2.1 登录 Railway 控制台

1. 访问 https://railway.app
2. 使用 GitHub 账号登录
3. 选择 `help-education-cms` 项目

### 2.2 添加自定义域名

1. 在项目页面，点击 **Web 服务**（help-education-cms）
2. 点击 **Settings** 标签页
3. 向下滚动找到 **Networking** 部分
4. 点击 **Custom Domain** 按钮
5. 在弹出的输入框中输入：`help-education.com`
6. 点击 **Add Domain** 按钮

### 2.3 获取 DNS 配置信息

添加域名后，Railway 会显示需要配置的 DNS 记录信息：

**方式 A：使用 CNAME 记录（推荐用于子域名）**

```
类型: CNAME
名称: www
值: [Railway 提供的 CNAME 目标，类似 xxx.up.railway.app]
TTL: 3600
```

**方式 B：使用 A 记录（推荐用于根域名）**

```
类型: A
名称: @（或留空）
值: [Railway 提供的 IP 地址]
TTL: 3600
```

> **重要提示**：Railway 会显示具体的 CNAME 目标或 IP 地址，请记录下来，稍后需要在域名注册商处配置。

### 2.4 同时配置根域名和 www 子域名（推荐）

为了确保 `help-education.com` 和 `www.help-education.com` 都能访问，建议同时添加两个域名：

1. 重复上述步骤，再次点击 **Custom Domain**
2. 输入：`www.help-education.com`
3. 点击 **Add Domain**

Railway 会为两个域名分别提供 DNS 配置信息。

---

## 三、步骤 2：在域名注册商配置 DNS

### 3.1 确认域名注册商

首先需要确认 `help-education.com` 是在哪个域名注册商注册的。常见的域名注册商包括：

- **GoDaddy**：https://www.godaddy.com
- **Namecheap**：https://www.namecheap.com
- **阿里云（万网）**：https://wanwang.aliyun.com
- **腾讯云 DNSPod**：https://dnspod.cloud.tencent.com
- **Cloudflare**：https://www.cloudflare.com
- **Google Domains**：https://domains.google

### 3.2 登录域名管理后台

1. 访问您的域名注册商网站
2. 登录账号
3. 找到域名管理页面
4. 选择 `help-education.com` 域名
5. 进入 DNS 管理或域名解析设置

### 3.3 配置 DNS 记录

根据 Railway 提供的信息，配置以下 DNS 记录：

#### 方案 A：使用 A 记录（推荐）

**记录 1：根域名**

```
类型: A
名称: @ 或 留空 或 help-education.com
值: [Railway 提供的 IP 地址]
TTL: 3600（或选择自动）
```

**记录 2：www 子域名**

```
类型: CNAME
名称: www
值: [Railway 提供的 CNAME 目标，例如 help-education-cms-production.up.railway.app]
TTL: 3600（或选择自动）
```

#### 方案 B：使用 CNAME Flattening（如果注册商支持）

某些域名注册商（如 Cloudflare）支持根域名使用 CNAME 记录：

**记录 1：根域名**

```
类型: CNAME
名称: @ 或 留空
值: [Railway 提供的 CNAME 目标]
TTL: 自动
```

**记录 2：www 子域名**

```
类型: CNAME
名称: www
值: [Railway 提供的 CNAME 目标]
TTL: 自动
```

### 3.4 删除冲突的 DNS 记录

在添加新记录之前，需要删除可能冲突的旧记录：

- 删除指向旧服务器的 A 记录
- 删除指向其他服务的 CNAME 记录
- 保留 MX 记录（邮件服务）
- 保留 TXT 记录（域名验证）

### 3.5 保存配置

1. 确认所有 DNS 记录配置正确
2. 点击 **保存** 或 **提交** 按钮
3. 等待 DNS 传播（通常 5-30 分钟，最长可能需要 48 小时）

---

## 四、不同域名注册商的具体操作

### 4.1 GoDaddy

1. 登录 GoDaddy 账号
2. 进入 **My Products** → **Domains**
3. 点击 `help-education.com` 旁边的 **DNS** 按钮
4. 在 DNS 管理页面，点击 **Add** 按钮
5. 选择记录类型（A 或 CNAME）
6. 填写名称和值
7. 点击 **Save** 按钮

### 4.2 Namecheap

1. 登录 Namecheap 账号
2. 进入 **Domain List**
3. 点击 `help-education.com` 旁边的 **Manage** 按钮
4. 选择 **Advanced DNS** 标签页
5. 点击 **Add New Record** 按钮
6. 选择记录类型并填写信息
7. 点击 **Save All Changes** 按钮

### 4.3 阿里云（万网）

1. 登录阿里云控制台
2. 进入 **域名** → **域名列表**
3. 点击 `help-education.com` 后面的 **解析** 按钮
4. 点击 **添加记录** 按钮
5. 填写记录类型、主机记录、记录值
   - 根域名：主机记录填 `@`
   - www 子域名：主机记录填 `www`
6. 点击 **确定** 按钮

### 4.4 腾讯云 DNSPod

1. 登录腾讯云控制台
2. 进入 **DNSPod** → **我的域名**
3. 点击 `help-education.com` 进入解析设置
4. 点击 **添加记录** 按钮
5. 填写记录类型、主机记录、记录值
   - 根域名：主机记录填 `@`
   - www 子域名：主机记录填 `www`
6. 点击 **保存** 按钮

### 4.5 Cloudflare

1. 登录 Cloudflare 账号
2. 选择 `help-education.com` 域名
3. 进入 **DNS** 标签页
4. 点击 **Add record** 按钮
5. 选择记录类型并填写信息
   - 根域名：Name 填 `@` 或 `help-education.com`
   - www 子域名：Name 填 `www`
6. **重要**：确保 Proxy status 设置为 **DNS only**（灰色云朵图标）
7. 点击 **Save** 按钮

> **Cloudflare 特别提示**：如果启用了 Proxy（橙色云朵），需要在 SSL/TLS 设置中将加密模式设置为 **Full** 或 **Full (strict)**。

---

## 五、验证域名配置

### 5.1 检查 DNS 传播状态

使用在线工具检查 DNS 记录是否已生效：

1. **DNS Checker**：https://dnschecker.org
   - 输入 `help-education.com`
   - 选择记录类型（A 或 CNAME）
   - 查看全球不同地区的解析结果

2. **What's My DNS**：https://www.whatsmydns.net
   - 输入域名和记录类型
   - 查看传播进度

3. **命令行工具**：
   ```bash
   # 查询 A 记录
   dig help-education.com
   
   # 查询 CNAME 记录
   dig www.help-education.com
   
   # 或使用 nslookup
   nslookup help-education.com
   nslookup www.help-education.com
   ```

### 5.2 检查 Railway 域名状态

1. 返回 Railway 控制台
2. 在 **Settings** → **Networking** 中查看自定义域名状态
3. 状态应该显示为 **Active**（绿色）
4. 如果显示 **Pending**（黄色），表示 DNS 还未生效，继续等待

### 5.3 测试网站访问

1. 在浏览器中访问 `https://help-education.com`
2. 确认网站正常加载
3. 检查浏览器地址栏是否显示 🔒 锁图标（表示 HTTPS 已启用）
4. 测试 `https://www.help-education.com` 是否也能访问

### 5.4 清除浏览器缓存

如果域名已生效但浏览器仍显示旧内容：

1. 按 **Ctrl+Shift+Delete**（Windows）或 **Cmd+Shift+Delete**（Mac）
2. 选择清除缓存和 Cookie
3. 或使用无痕模式（Ctrl+Shift+N 或 Cmd+Shift+N）访问

---

## 六、SSL 证书配置

### 6.1 自动 SSL 证书

Railway 会自动为您的自定义域名配置 SSL 证书（Let's Encrypt）：

1. 当 DNS 记录生效后，Railway 自动开始申请证书
2. 证书申请通常需要 1-5 分钟
3. 申请成功后，网站自动启用 HTTPS
4. 证书每 90 天自动续期，无需手动操作

### 6.2 检查 SSL 状态

1. 在 Railway 控制台的 **Networking** 部分
2. 查看域名旁边的 SSL 状态
3. 应该显示 **Active** 和证书到期时间

### 6.3 强制 HTTPS（可选）

如果希望自动将 HTTP 请求重定向到 HTTPS，可以在代码中添加中间件：

```typescript
// server/_core/index.ts
app.use((req, res, next) => {
  if (req.headers['x-forwarded-proto'] !== 'https' && process.env.NODE_ENV === 'production') {
    return res.redirect(301, `https://${req.headers.host}${req.url}`);
  }
  next();
});
```

---

## 七、常见问题与解决方案

### 问题 1：DNS 记录已配置但域名仍无法访问

**可能原因**：

1. DNS 还未完全传播（需要等待）
2. 配置了错误的记录值
3. 存在冲突的旧记录

**解决方案**：

1. 使用 `dig` 或 `nslookup` 检查 DNS 解析结果
2. 确认记录值与 Railway 提供的完全一致
3. 删除所有指向旧服务器的 A 记录和 CNAME 记录
4. 等待 30 分钟后再次测试

### 问题 2：网站显示 SSL 证书错误

**可能原因**：

1. SSL 证书还在申请中
2. DNS 记录配置错误
3. 使用了 Cloudflare Proxy 但 SSL 模式不正确

**解决方案**：

1. 在 Railway 控制台检查 SSL 状态
2. 确认 DNS 记录已正确指向 Railway
3. 如果使用 Cloudflare，将 SSL/TLS 模式设置为 **Full** 或 **Full (strict)**
4. 等待 5-10 分钟让 Railway 完成证书申请

### 问题 3：根域名可以访问，但 www 子域名无法访问

**可能原因**：

1. 未配置 www 的 CNAME 记录
2. www 记录配置错误

**解决方案**：

1. 在域名注册商添加 www 的 CNAME 记录
2. 确认记录值指向 Railway 提供的 CNAME 目标
3. 在 Railway 也要添加 `www.help-education.com` 作为自定义域名

### 问题 4：域名访问正常但显示旧网站内容

**可能原因**：

1. 浏览器缓存
2. DNS 缓存
3. CDN 缓存（如果使用了 Cloudflare）

**解决方案**：

1. 清除浏览器缓存和 Cookie
2. 刷新 DNS 缓存：
   ```bash
   # Windows
   ipconfig /flushdns
   
   # macOS
   sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder
   
   # Linux
   sudo systemd-resolve --flush-caches
   ```
3. 如果使用 Cloudflare，在控制台清除缓存

### 问题 5：Railway 显示域名状态为 "Pending"

**可能原因**：

1. DNS 记录还未生效
2. DNS 记录配置错误

**解决方案**：

1. 使用 DNS 检查工具确认记录已生效
2. 确认记录类型和值完全正确
3. 等待 DNS 传播完成（最长 48 小时）
4. 如果超过 48 小时仍未生效，检查是否有配置错误

---

## 八、域名重定向配置（可选）

### 8.1 将 www 重定向到根域名

如果希望访问 `www.help-education.com` 时自动跳转到 `help-education.com`：

**方式 1：在代码中配置重定向**

```typescript
// server/_core/index.ts
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (host.startsWith('www.')) {
    const newHost = host.replace('www.', '');
    return res.redirect(301, `${req.protocol}://${newHost}${req.url}`);
  }
  next();
});
```

**方式 2：在 Cloudflare 配置页面规则**

1. 登录 Cloudflare
2. 进入 **Rules** → **Page Rules**
3. 创建新规则：
   - URL：`www.help-education.com/*`
   - 设置：Forwarding URL (301 - Permanent Redirect)
   - 目标：`https://help-education.com/$1`

### 8.2 将根域名重定向到 www

如果希望访问 `help-education.com` 时自动跳转到 `www.help-education.com`：

```typescript
// server/_core/index.ts
app.use((req, res, next) => {
  const host = req.headers.host || '';
  if (!host.startsWith('www.') && host === 'help-education.com') {
    return res.redirect(301, `${req.protocol}://www.${host}${req.url}`);
  }
  next();
});
```

---

## 九、性能优化建议

### 9.1 使用 CDN 加速

**推荐使用 Cloudflare**：

1. 将域名 DNS 托管到 Cloudflare
2. 启用 Proxy（橙色云朵）
3. 配置缓存规则
4. 启用 Brotli 压缩
5. 启用 HTTP/3

**好处**：

- 全球 CDN 加速
- 自动 DDoS 防护
- 免费 SSL 证书
- 网站分析统计

### 9.2 配置缓存策略

在 Railway 或 Cloudflare 配置缓存头：

```typescript
// server/_core/index.ts
app.use(express.static('dist/client', {
  maxAge: '1y',  // 静态资源缓存 1 年
  immutable: true
}));
```

### 9.3 启用 Gzip/Brotli 压缩

```typescript
// server/_core/index.ts
import compression from 'compression';

app.use(compression());
```

---

## 十、检查清单

完成域名配置后，请逐项检查：

- [ ] 在 Railway 添加了 `help-education.com` 自定义域名
- [ ] 在 Railway 添加了 `www.help-education.com` 自定义域名
- [ ] 在域名注册商配置了根域名的 A 记录或 CNAME 记录
- [ ] 在域名注册商配置了 www 子域名的 CNAME 记录
- [ ] 删除了冲突的旧 DNS 记录
- [ ] 使用 DNS 检查工具确认记录已生效
- [ ] Railway 域名状态显示为 "Active"
- [ ] 可以通过 `https://help-education.com` 访问网站
- [ ] 可以通过 `https://www.help-education.com` 访问网站
- [ ] 浏览器显示 🔒 锁图标（HTTPS 已启用）
- [ ] SSL 证书有效且自动续期
- [ ] 配置了域名重定向（如果需要）
- [ ] 测试了移动端和桌面端访问

---

## 十一、后续维护

### 11.1 监控域名和 SSL 状态

1. 定期检查 Railway 控制台的域名状态
2. 确认 SSL 证书自动续期成功
3. 使用监控工具（如 UptimeRobot）监控网站可用性

### 11.2 域名续费

1. 在域名到期前 30 天收到续费提醒
2. 及时续费避免域名过期
3. 建议启用自动续费功能

### 11.3 DNS 记录备份

1. 定期导出 DNS 记录配置
2. 保存到安全位置
3. 方便未来迁移或恢复

---

## 十二、联系支持

如果在配置过程中遇到问题：

**Railway 支持**：
- 文档：https://docs.railway.app/guides/public-networking#custom-domains
- 帮助中心：https://help.railway.app/
- Discord 社区：https://discord.gg/railway

**域名注册商支持**：
- 联系您的域名注册商客服
- 提供域名和配置问题的详细描述

---

**配置完成后，您的网站将通过以下 URL 访问**：

- ✅ https://help-education.com（主域名）
- ✅ https://www.help-education.com（www 子域名）
- ✅ https://help-education-cms-production.up.railway.app（Railway 默认域名，仍可访问）

祝配置顺利！🎉

---

*本文档由 Manus AI 生成，最后更新时间：2026年2月2日*
