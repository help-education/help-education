import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  // Username/password auth fields
  username: varchar("username", { length: 64 }).unique(),
  password: varchar("password", { length: 255 }), // bcrypt hash
  // OAuth fields (optional, for backward compatibility)
  openId: varchar("openId", { length: 64 }).unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }).default("password"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * News articles table - supports bilingual content (Chinese/English)
 */
export const news = mysqlTable("news", {
  id: int("id").autoincrement().primaryKey(),
  // Chinese content
  title: varchar("title", { length: 500 }).notNull(),
  summary: text("summary"),
  contentZh: text("contentZh"), // Chinese content (HTML/Markdown)
  // English content
  titleEn: varchar("titleEn", { length: 500 }),
  summaryEn: text("summaryEn"),
  contentEn: text("contentEn"), // English content (HTML/Markdown)
  // Metadata
  category: mysqlEnum("category", ["official", "academic", "campus", "achievement"]).default("official").notNull(),
  image: varchar("image", { length: 1000 }), // Cover image URL
  url: varchar("url", { length: 1000 }), // External link (e.g., WeChat article)
  isFeatured: boolean("isFeatured").default(false),
  isPublished: boolean("isPublished").default(false),
  publishDate: timestamp("publishDate"),
  // SEO fields
  metaTitle: varchar("metaTitle", { length: 200 }), // SEO title (defaults to title if empty)
  metaTitleEn: varchar("metaTitleEn", { length: 200 }), // SEO title in English
  metaDescription: varchar("metaDescription", { length: 500 }), // SEO description (defaults to summary if empty)
  metaDescriptionEn: varchar("metaDescriptionEn", { length: 500 }), // SEO description in English
  metaKeywords: varchar("metaKeywords", { length: 500 }), // SEO keywords (comma-separated)
  metaKeywordsEn: varchar("metaKeywordsEn", { length: 500 }), // SEO keywords in English
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  createdBy: int("createdBy"),
});

export type News = typeof news.$inferSelect;
export type InsertNews = typeof news.$inferInsert;

/**
 * Academic programs table - for undergraduate and postgraduate degrees
 */
export const programs = mysqlTable("programs", {
  id: int("id").autoincrement().primaryKey(),
  // Program identification
  programType: mysqlEnum("programType", ["undergraduate", "postgraduate"]).notNull(),
  subType: varchar("subType", { length: 50 }).default("degree"), // e.g., "degree", "diploma", "master", "phd", "research"
  faculty: varchar("faculty", { length: 200 }).notNull(), // e.g., "business", "law", "psychology"
  // Chinese content
  name: varchar("name", { length: 500 }).notNull(),
  description: text("description"),
  // English content
  nameEn: varchar("nameEn", { length: 500 }),
  descriptionEn: text("descriptionEn"),
  // Tags (stored as JSON string)
  tags: text("tags"), // JSON array of tags in Chinese
  tagsEn: text("tagsEn"), // JSON array of tags in English
  // Detailed content (HTML/Markdown)
  contentZh: text("contentZh"), // Chinese detailed content
  contentEn: text("contentEn"), // English detailed content
  // Program details
  duration: varchar("duration", { length: 100 }), // e.g., "3 years", "4 semesters"
  durationEn: varchar("durationEn", { length: 100 }),
  credits: int("credits"), // Total credits required
  intakeMonths: varchar("intakeMonths", { length: 200 }), // e.g., "January, May, September"
  tuitionFee: varchar("tuitionFee", { length: 200 }), // Tuition fee info
  tuitionFeeEn: varchar("tuitionFeeEn", { length: 200 }),
  requirements: text("requirements"), // Entry requirements in Chinese
  requirementsEn: text("requirementsEn"), // Entry requirements in English
  careerProspects: text("careerProspects"), // Career prospects in Chinese
  careerProspectsEn: text("careerProspectsEn"), // Career prospects in English
  coverImage: varchar("coverImage", { length: 1000 }), // Cover image URL
  // SEO fields
  metaTitle: varchar("metaTitle", { length: 200 }), // SEO title (defaults to name if empty)
  metaTitleEn: varchar("metaTitleEn", { length: 200 }), // SEO title in English
  metaDescription: varchar("metaDescription", { length: 500 }), // SEO description (defaults to description if empty)
  metaDescriptionEn: varchar("metaDescriptionEn", { length: 500 }), // SEO description in English
  metaKeywords: varchar("metaKeywords", { length: 500 }), // SEO keywords (comma-separated)
  metaKeywordsEn: varchar("metaKeywordsEn", { length: 500 }), // SEO keywords in English
  // Control
  isEnabled: boolean("isEnabled").default(true), // Controls if link is clickable
  hasContent: boolean("hasContent").default(false), // Indicates if content page exists
  contentUrl: varchar("contentUrl", { length: 500 }), // Custom content URL if any
  // Display order
  sortOrder: int("sortOrder").default(0),
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Program = typeof programs.$inferSelect;
export type InsertProgram = typeof programs.$inferInsert;


/**
 * Media library table - for managing uploaded images and files
 */
export const media = mysqlTable("media", {
  id: int("id").autoincrement().primaryKey(),
  // File information
  filename: varchar("filename", { length: 500 }).notNull(),
  originalName: varchar("originalName", { length: 500 }),
  mimeType: varchar("mimeType", { length: 100 }),
  size: int("size"), // File size in bytes
  // Storage
  url: varchar("url", { length: 1000 }).notNull(),
  fileKey: varchar("fileKey", { length: 500 }).notNull(),
  // Organization
  folder: varchar("folder", { length: 200 }).default("general"), // e.g., "news", "programs", "general"
  alt: varchar("alt", { length: 500 }), // Alt text for images
  description: text("description"),
  // Metadata
  width: int("width"),
  height: int("height"),
  // Timestamps
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  uploadedBy: int("uploadedBy"),
});

export type Media = typeof media.$inferSelect;
export type InsertMedia = typeof media.$inferInsert;

/**
 * Page views analytics table - tracks views for news and programs
 */
export const pageViews = mysqlTable("pageViews", {
  id: int("id").autoincrement().primaryKey(),
  // Content identification
  contentType: mysqlEnum("contentType", ["news", "program"]).notNull(),
  contentId: int("contentId").notNull(), // ID of news or program
  // View metadata
  viewedAt: timestamp("viewedAt").defaultNow().notNull(),
  // Optional tracking data
  userAgent: varchar("userAgent", { length: 500 }),
  ipAddress: varchar("ipAddress", { length: 45 }), // IPv6 max length
  referrer: varchar("referrer", { length: 1000 }),
});

export type PageView = typeof pageViews.$inferSelect;
export type InsertPageView = typeof pageViews.$inferInsert;
