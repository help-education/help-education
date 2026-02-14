# HELP Education CMS - Project Handover

**Project**: HELP Education CMS  
**Date**: February 2, 2026  
**Version**: 1.0

---

## 1. Access Information

### Production Environment

| Item | Details |
|------|---------|
| **Primary Domain** | https://help-education.com |
| **WWW Domain** | https://www.help-education.com |
| **Railway Domain** | https://help-education-cms-production.up.railway.app |
| **CMS Admin** | https://help-education.com/login |
| **Admin Username** | `helpadmin` |
| **Admin Password** | `HelpAdmin2026!` |

> ⚠️ **Change admin password immediately after handover**

---

## 2. Code Repository

| Item | Details |
|------|---------|
| **Repository** | https://github.com/help-education/help-education-cms |
| **Organization** | help-education |
| **Branch** | main |
| **Auto Deploy** | Push to main → Auto deploy to Railway |

### Transfer Access
1. Go to repository Settings → Collaborators
2. Click "Add people" and invite recipient
3. Grant "Admin" permission
4. Recipient accepts invitation

---

## 3. Deployment Platform

| Item | Details |
|------|---------|
| **Platform** | Railway (https://railway.app) |
| **Project** | help-education-cms |
| **Service** | help-education-cms (Web) |
| **Region** | US West |

### Transfer Access
1. Login to Railway console
2. Go to project Settings → Members
3. Click "Invite Member" with recipient's email
4. Grant "Admin" role
5. Recipient accepts email invitation

---

## 4. Database

| Item | Details |
|------|---------|
| **Type** | MySQL 8.0 |
| **Host** | Railway |
| **Connection** | Via `DATABASE_URL` environment variable |

### Database Tables

| Table | Description |
|-------|-------------|
| **users** | User accounts (id, openId, name, email, role) |
| **news** | News articles (id, title, content, category, status) |
| **programs** | Academic programs (id, title, description, type, level) |
| **media** | Media files (id, url, fileKey, type) |
| **pageViews** | Analytics (id, path, timestamp) |

### Access Database
1. Railway console → mysql service → Variables tab
2. Copy connection details: `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`
3. Use MySQL client (MySQL Workbench, TablePlus, DBeaver)
4. **Must enable SSL connection**

---

## 5. File Storage

| Item | Details |
|------|---------|
| **Service** | AWS S3 |
| **Access** | Via environment variables in Railway |
| **Functions** | `storagePut()` and `storageGet()` in `server/storage.ts` |

### Transfer Access
**Option 1: Create new IAM user (Recommended)**
1. AWS Console → IAM → Users → Add users
2. Grant S3 access permissions
3. Generate Access Key ID and Secret Access Key
4. Update Railway environment variables

**Option 2: Share existing credentials**
1. Provide current AWS access keys to recipient
2. Rotate keys after handover

---

## 6. Environment Variables

Key environment variables configured in Railway:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Database connection string |
| `JWT_SECRET` | JWT signing secret |
| `VITE_APP_ID` | Manus OAuth app ID |
| `OAUTH_SERVER_URL` | OAuth server URL |
| `AWS_ACCESS_KEY_ID` | AWS access key ID |
| `AWS_SECRET_ACCESS_KEY` | AWS secret access key |
| `AWS_REGION` | AWS region |
| `AWS_S3_BUCKET` | S3 bucket name |

### View/Edit Variables
1. Railway console → help-education-cms project
2. Click Web service → Variables tab
3. View, add, or modify variables
4. Service auto-restarts after changes

---

## 7. Domain Configuration

| Domain | Status | Configuration |
|--------|--------|---------------|
| **help-education.com** | ✅ Active | A record → Railway IP |
| **www.help-education.com** | ✅ Active | CNAME → Railway domain |

### DNS Records

**Root domain (help-education.com)**
```
Type: A
Name: @ or blank
Value: [Railway IP address]
TTL: 3600
```

**WWW subdomain (www.help-education.com)**
```
Type: CNAME
Name: www
Value: help-education-cms-production.up.railway.app
TTL: 3600
```

### SSL Certificate
- **Provider**: Let's Encrypt
- **Auto-renewal**: ✅ Enabled (every 90 days)
- **HTTPS**: ✅ Enabled

### Transfer Domain Access
1. Identify domain registrar (GoDaddy, Namecheap, Alibaba Cloud, etc.)
2. Login to registrar account
3. Invite recipient or transfer domain ownership
4. Recipient confirms DNS management access

---

## 8. Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| **Frontend** | React | 19.x |
| **UI Framework** | Tailwind CSS | 4.x |
| **Backend** | Express | 4.x |
| **API Layer** | tRPC | 11.x |
| **Database** | MySQL | 8.0 |
| **ORM** | Drizzle ORM | Latest |
| **Runtime** | Node.js | 22.13.0 |
| **Package Manager** | pnpm | Latest |

---

## 9. Local Development Setup

### Prerequisites
- Node.js 22.13.0+
- pnpm
- Git

### Setup Steps

```bash
# 1. Clone repository
git clone https://github.com/help-education/help-education-cms.git
cd help-education-cms

# 2. Install dependencies
pnpm install

# 3. Configure environment variables
# Copy environment variables from Railway console to local .env file

# 4. Push database schema
pnpm db:push

# 5. Start development server
pnpm dev

# 6. Access local site
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
```

### Common Commands

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm test         # Run tests
pnpm db:push      # Push schema changes
pnpm db:studio    # Open database UI
```

---

## 10. Operations Guide

### Daily Tasks
- Check website availability: https://help-education.com
- Review error logs: Railway console → Deployments → Logs

### Weekly Tasks
- Check database backups: Railway console → mysql → Backups

### Monthly Tasks
- Review access statistics: CMS admin panel
- Check SSL certificate: Railway console → Settings → Networking

### Common Issues

**Issue 1: Website down**
1. Check Railway service status (Deployments)
2. Review service logs
3. Verify DNS resolution
4. Confirm SSL certificate valid

**Issue 2: CMS login fails**
1. Verify username and password
2. Check database connection
3. Review error logs
4. Confirm OAuth service running

**Issue 3: Image upload fails**
1. Check S3 credentials valid
2. Verify S3 bucket permissions
3. Review error logs
4. Check file size limit (10MB default)

---

## 11. Security Checklist

### Immediate Actions
- [ ] Change CMS admin password
- [ ] Rotate `JWT_SECRET` environment variable
- [ ] Rotate AWS access keys
- [ ] Review Railway project members
- [ ] Review GitHub repository collaborators

### Ongoing Practices
- Regularly update dependencies (`pnpm update`)
- Regular database backups
- Enable Railway auto-backup
- Monitor unusual login attempts
- Review access logs regularly

---

## 12. Handover Checklist

### Access & Permissions
- [ ] GitHub repository Admin access granted
- [ ] Railway project Admin access granted
- [ ] AWS S3 credentials provided or new IAM user created
- [ ] Domain registrar access granted
- [ ] CMS admin password known

### Environment Verification
- [ ] Can access https://help-education.com
- [ ] Can access https://www.help-education.com
- [ ] Can login to CMS admin panel
- [ ] Can login to Railway console
- [ ] Can login to GitHub repository
- [ ] Can connect to database

### Technical Understanding
- [ ] Understand technology stack
- [ ] Understand code repository structure
- [ ] Understand database schema
- [ ] Understand deployment workflow
- [ ] Understand environment variables
- [ ] Understand daily operations

---

## 13. Support Resources

| Platform | Support |
|----------|---------|
| **Railway** | https://help.railway.app/ or Discord |
| **GitHub** | https://support.github.com/ |
| **AWS** | AWS Support Center |

### Important Links

| Resource | URL |
|----------|-----|
| **Production Site** | https://help-education.com |
| **CMS Admin** | https://help-education.com/login |
| **GitHub Repo** | https://github.com/help-education/help-education-cms |
| **Railway Console** | https://railway.app |
| **Railway Docs** | https://docs.railway.app |
| **tRPC Docs** | https://trpc.io/docs |
| **Drizzle ORM Docs** | https://orm.drizzle.team/docs |

---

## 14. Handover Signature

### Transferor

| Item | Details |
|------|---------|
| **Name** | _________________ |
| **Title** | _________________ |
| **Date** | _________________ |
| **Signature** | _________________ |

### Recipient

| Item | Details |
|------|---------|
| **Name** | _________________ |
| **Title** | _________________ |
| **Date** | _________________ |
| **Signature** | _________________ |

### Confirmation

Recipient confirms:
- Received all accounts and access permissions
- Verified all systems are accessible
- Understood technical architecture and operations
- Aware of support channels

---

## Next Steps After Handover

1. ✅ Confirm all access permissions transferred correctly
2. ✅ Change all sensitive passwords and keys
3. ✅ Set up local development environment
4. ✅ Login to CMS admin and test features
5. ✅ Configure monitoring and alerting tools
6. ✅ Establish regular backup schedule

---

*Document generated by Manus AI | Last updated: February 2, 2026*
