import { eq, desc, and, sql, like } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, news, programs, InsertNews, InsertProgram, News, Program, media, InsertMedia, Media, pageViews, InsertPageView, PageView } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ==================== User Operations ====================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(userId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, userId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ==================== News Operations ====================

export async function createNews(data: InsertNews): Promise<News> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(news).values(data);
  const insertId = result[0].insertId;
  
  const created = await db.select().from(news).where(eq(news.id, insertId)).limit(1);
  return created[0];
}

export async function updateNews(id: number, data: Partial<InsertNews>): Promise<News | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(news).set(data).where(eq(news.id, id));
  
  const updated = await db.select().from(news).where(eq(news.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

export async function deleteNews(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(news).where(eq(news.id, id));
  return result[0].affectedRows > 0;
}

export async function getNewsById(id: number): Promise<News | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(news).where(eq(news.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getAllNews(options?: { 
  publishedOnly?: boolean; 
  category?: string;
  limit?: number;
  offset?: number;
}): Promise<News[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  let query = db.select().from(news);
  
  const conditions = [];
  if (options?.publishedOnly) {
    conditions.push(eq(news.isPublished, true));
  }
  if (options?.category) {
    conditions.push(eq(news.category, options.category as any));
  }
  
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as any;
  }
  
  query = query.orderBy(desc(news.publishDate), desc(news.createdAt)) as any;
  
  if (options?.limit) {
    query = query.limit(options.limit) as any;
  }
  if (options?.offset) {
    query = query.offset(options.offset) as any;
  }
  
  return await query;
}

export async function getNewsCount(publishedOnly?: boolean): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  let query = db.select({ count: sql<number>`count(*)` }).from(news);
  
  if (publishedOnly) {
    query = query.where(eq(news.isPublished, true)) as any;
  }
  
  const result = await query;
  return result[0]?.count ?? 0;
}

// ==================== Program Operations ====================

export async function createProgram(data: InsertProgram): Promise<Program> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(programs).values(data);
  const insertId = result[0].insertId;
  
  const created = await db.select().from(programs).where(eq(programs.id, insertId)).limit(1);
  return created[0];
}

export async function updateProgram(id: number, data: Partial<InsertProgram>): Promise<Program | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(programs).set(data).where(eq(programs.id, id));
  
  const updated = await db.select().from(programs).where(eq(programs.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

export async function deleteProgram(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(programs).where(eq(programs.id, id));
  return result[0].affectedRows > 0;
}

export async function getProgramById(id: number): Promise<Program | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(programs).where(eq(programs.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getAllPrograms(options?: {
  programType?: "undergraduate" | "postgraduate";
  faculty?: string;
  enabledOnly?: boolean;
}): Promise<Program[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  let query = db.select().from(programs);
  
  const conditions = [];
  if (options?.programType) {
    conditions.push(eq(programs.programType, options.programType));
  }
  if (options?.faculty) {
    conditions.push(eq(programs.faculty, options.faculty));
  }
  if (options?.enabledOnly) {
    conditions.push(eq(programs.isEnabled, true));
  }
  
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as any;
  }
  
  query = query.orderBy(programs.sortOrder, programs.faculty, programs.name) as any;
  
  return await query;
}

export async function getProgramsByFaculty(faculty: string, programType?: "undergraduate" | "postgraduate"): Promise<Program[]> {
  return getAllPrograms({ faculty, programType, enabledOnly: false });
}

// ==================== Media Operations ====================

export async function createMedia(data: InsertMedia): Promise<Media> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(media).values(data);
  const insertId = result[0].insertId;
  
  const created = await db.select().from(media).where(eq(media.id, insertId)).limit(1);
  return created[0];
}

export async function updateMedia(id: number, data: Partial<InsertMedia>): Promise<Media | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(media).set(data).where(eq(media.id, id));
  
  const updated = await db.select().from(media).where(eq(media.id, id)).limit(1);
  return updated.length > 0 ? updated[0] : null;
}

export async function deleteMedia(id: number): Promise<boolean> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.delete(media).where(eq(media.id, id));
  return result[0].affectedRows > 0;
}

export async function getMediaById(id: number): Promise<Media | null> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(media).where(eq(media.id, id)).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function getAllMedia(options?: {
  folder?: string;
  mimeType?: string;
  limit?: number;
  offset?: number;
}): Promise<Media[]> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  let query = db.select().from(media);
  
  const conditions = [];
  if (options?.folder) {
    conditions.push(eq(media.folder, options.folder));
  }
  if (options?.mimeType) {
    conditions.push(like(media.mimeType, `${options.mimeType}%`));
  }
  
  if (conditions.length > 0) {
    query = query.where(and(...conditions)) as any;
  }
  
  query = query.orderBy(desc(media.createdAt)) as any;
  
  if (options?.limit) {
    query = query.limit(options.limit) as any;
  }
  if (options?.offset) {
    query = query.offset(options.offset) as any;
  }
  
  return await query;
}

export async function getMediaCount(folder?: string): Promise<number> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  let query = db.select({ count: sql<number>`count(*)` }).from(media);
  
  if (folder) {
    query = query.where(eq(media.folder, folder)) as any;
  }
  
  const result = await query;
  return result[0]?.count ?? 0;
}


// ==================== Page Views Operations ====================

/**
 * Record a page view
 */
export async function recordPageView(data: InsertPageView): Promise<void> {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(pageViews).values(data);
}

/**
 * Get view count for specific content
 */
export async function getViewCount(contentType: "news" | "program", contentId: number): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  
  const result = await db
    .select({ count: sql<number>`count(*)` })
    .from(pageViews)
    .where(and(
      eq(pageViews.contentType, contentType),
      eq(pageViews.contentId, contentId)
    ));
  
  return result[0]?.count || 0;
}

/**
 * Get view counts for multiple items
 */
export async function getViewCounts(contentType: "news" | "program", contentIds: number[]): Promise<Record<number, number>> {
  const db = await getDb();
  if (!db || contentIds.length === 0) return {};
  
  const result = await db
    .select({
      contentId: pageViews.contentId,
      count: sql<number>`count(*)`,
    })
    .from(pageViews)
    .where(and(
      eq(pageViews.contentType, contentType),
      sql`${pageViews.contentId} IN (${sql.join(contentIds.map(id => sql`${id}`), sql`, `)})`
    ))
    .groupBy(pageViews.contentId);
  
  const counts: Record<number, number> = {};
  result.forEach(row => {
    counts[row.contentId] = row.count;
  });
  
  return counts;
}

/**
 * Get top viewed content
 */
export async function getTopViewedContent(contentType: "news" | "program", limit: number = 10): Promise<Array<{ contentId: number; viewCount: number }>> {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select({
      contentId: pageViews.contentId,
      viewCount: sql<number>`count(*)`,
    })
    .from(pageViews)
    .where(eq(pageViews.contentType, contentType))
    .groupBy(pageViews.contentId)
    .orderBy(desc(sql`count(*)`))
    .limit(limit);
  
  return result.map(row => ({
    contentId: row.contentId,
    viewCount: row.viewCount,
  }));
}

/**
 * Get analytics summary
 */
export async function getAnalyticsSummary(): Promise<{
  totalNewsViews: number;
  totalProgramViews: number;
  topNews: Array<{ contentId: number; viewCount: number }>;
  topPrograms: Array<{ contentId: number; viewCount: number }>;
}> {
  const db = await getDb();
  if (!db) {
    return {
      totalNewsViews: 0,
      totalProgramViews: 0,
      topNews: [],
      topPrograms: [],
    };
  }
  
  // Get total views by content type
  const totals = await db
    .select({
      contentType: pageViews.contentType,
      count: sql<number>`count(*)`,
    })
    .from(pageViews)
    .groupBy(pageViews.contentType);
  
  const totalNewsViews = totals.find(t => t.contentType === "news")?.count || 0;
  const totalProgramViews = totals.find(t => t.contentType === "program")?.count || 0;
  
  // Get top content
  const topNews = await getTopViewedContent("news", 5);
  const topPrograms = await getTopViewedContent("program", 5);
  
  return {
    totalNewsViews,
    totalProgramViews,
    topNews,
    topPrograms,
  };
}

// ==================== Username/Password Auth Operations ====================

export async function getUserByUsername(username: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
  return result[0] || null;
}

export async function createUser(userData: {
  username: string;
  password: string;
  name: string;
  email?: string;
  role: 'user' | 'admin';
  loginMethod: string;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }
  
  const result = await db.insert(users).values({
    username: userData.username,
    password: userData.password,
    name: userData.name,
    email: userData.email,
    role: userData.role,
    loginMethod: userData.loginMethod,
  });
  
  const insertedId = Number(result[0].insertId);
  const user = await db.select().from(users).where(eq(users.id, insertedId)).limit(1);
  return user[0];
}

export async function updateUserLastSignIn(userId: number) {
  const db = await getDb();
  if (!db) return;
  
  await db.update(users).set({ lastSignedIn: new Date() }).where(eq(users.id, userId));
}

export async function getAdminCount() {
  const db = await getDb();
  if (!db) return 0;
  
  const result = await db.select({ count: sql<number>`count(*)` }).from(users).where(eq(users.role, 'admin'));
  return Number(result[0]?.count || 0);
}
