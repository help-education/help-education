import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import * as db from "./db";
import { storagePut } from "./storage";
import { nanoid } from "nanoid";
import bcrypt from "bcryptjs";

// Admin-only procedure middleware
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

// News input schemas
const newsInputSchema = z.object({
  title: z.string().min(1),
  titleEn: z.string().optional(),
  summary: z.string().optional(),
  summaryEn: z.string().optional(),
  contentZh: z.string().optional(),
  contentEn: z.string().optional(),
  category: z.enum(["official", "academic", "campus", "achievement"]),
  image: z.string().optional(),
  url: z.string().optional(),
  isFeatured: z.boolean().optional(),
  isPublished: z.boolean().optional(),
  publishDate: z.string().optional(), // ISO date string
});

// Program input schemas
const programInputSchema = z.object({
  programType: z.enum(["undergraduate", "postgraduate"]),
  subType: z.string().optional(), // "degree", "diploma", "master", "phd", "research"
  faculty: z.string().min(1),
  name: z.string().min(1),
  nameEn: z.string().optional(),
  description: z.string().optional(),
  descriptionEn: z.string().optional(),
  tags: z.string().optional(), // JSON string
  tagsEn: z.string().optional(), // JSON string
  // Detailed content
  contentZh: z.string().optional(),
  contentEn: z.string().optional(),
  // Program details
  duration: z.string().optional(),
  durationEn: z.string().optional(),
  credits: z.number().optional(),
  intakeMonths: z.string().optional(),
  tuitionFee: z.string().optional(),
  tuitionFeeEn: z.string().optional(),
  requirements: z.string().optional(),
  requirementsEn: z.string().optional(),
  careerProspects: z.string().optional(),
  careerProspectsEn: z.string().optional(),
  coverImage: z.string().optional(),
  // Control
  isEnabled: z.boolean().optional(),
  hasContent: z.boolean().optional(),
  contentUrl: z.string().optional(),
  sortOrder: z.number().optional(),
});

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    
    // Login with username/password
    login: publicProcedure
      .input(z.object({
        username: z.string().min(3),
        password: z.string().min(6),
      }))
      .mutation(async ({ ctx, input }) => {
        const user = await db.getUserByUsername(input.username);
        
        if (!user || !user.password) {
          throw new TRPCError({ 
            code: 'UNAUTHORIZED', 
            message: 'Invalid username or password' 
          });
        }
        
        const isValidPassword = await bcrypt.compare(input.password, user.password);
        
        if (!isValidPassword) {
          throw new TRPCError({ 
            code: 'UNAUTHORIZED', 
            message: 'Invalid username or password' 
          });
        }
        
        // Update last signed in
        await db.updateUserLastSignIn(user.id);
        
        // Set session cookie
        const cookieOptions = getSessionCookieOptions(ctx.req);
        const sessionData = JSON.stringify({ userId: user.id });
        ctx.res.cookie(COOKIE_NAME, sessionData, cookieOptions);
        
        return { 
          success: true, 
          user: {
            id: user.id,
            username: user.username,
            name: user.name,
            email: user.email,
            role: user.role,
          }
        };
      }),
    
    // Create admin user (only accessible by existing admin or when no admin exists)
    createAdmin: publicProcedure
      .input(z.object({
        username: z.string().min(3),
        password: z.string().min(6),
        name: z.string().min(1),
        email: z.string().email().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        // Check if any admin exists
        const adminCount = await db.getAdminCount();
        
        // If admins exist, require admin auth
        if (adminCount > 0) {
          if (!ctx.user || ctx.user.role !== 'admin') {
            throw new TRPCError({ 
              code: 'FORBIDDEN', 
              message: 'Admin access required' 
            });
          }
        }
        
        // Check if username already exists
        const existingUser = await db.getUserByUsername(input.username);
        if (existingUser) {
          throw new TRPCError({ 
            code: 'CONFLICT', 
            message: 'Username already exists' 
          });
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(input.password, 10);
        
        // Create admin user
        const user = await db.createUser({
          username: input.username,
          password: hashedPassword,
          name: input.name,
          email: input.email,
          role: 'admin',
          loginMethod: 'password',
        });
        
        return { 
          success: true, 
          user: {
            id: user.id,
            username: user.username,
            name: user.name,
            role: user.role,
          }
        };
      }),
    
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ==================== News Management (Admin) ====================
  news: router({
    // Public: Get all published news
    list: publicProcedure
      .input(z.object({
        category: z.string().optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllNews({
          publishedOnly: true,
          category: input?.category,
          limit: input?.limit,
          offset: input?.offset,
        });
      }),

    // Public: Get single news by ID
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const item = await db.getNewsById(input.id);
        if (!item) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'News not found' });
        }
        return item;
      }),

    // Admin: Get all news (including unpublished)
    adminList: adminProcedure
      .input(z.object({
        category: z.string().optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllNews({
          publishedOnly: false,
          category: input?.category,
          limit: input?.limit,
          offset: input?.offset,
        });
      }),

    // Admin: Create news
    create: adminProcedure
      .input(newsInputSchema)
      .mutation(async ({ input, ctx }) => {
        return db.createNews({
          ...input,
          publishDate: input.publishDate ? new Date(input.publishDate) : new Date(),
          createdBy: ctx.user.id,
        });
      }),

    // Admin: Update news
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: newsInputSchema.partial(),
      }))
      .mutation(async ({ input }) => {
        const updateData = {
          ...input.data,
          publishDate: input.data.publishDate ? new Date(input.data.publishDate) : undefined,
        };
        const updated = await db.updateNews(input.id, updateData);
        if (!updated) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'News not found' });
        }
        return updated;
      }),

    // Admin: Delete news
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const deleted = await db.deleteNews(input.id);
        if (!deleted) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'News not found' });
        }
        return { success: true };
      }),

    // Admin: Toggle publish status
    togglePublish: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const item = await db.getNewsById(input.id);
        if (!item) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'News not found' });
        }
        return db.updateNews(input.id, { isPublished: !item.isPublished });
      }),

    // Admin: Get news count
    count: adminProcedure.query(async () => {
      const total = await db.getNewsCount(false);
      const published = await db.getNewsCount(true);
      return { total, published, draft: total - published };
    }),
  }),

  // ==================== Program Management (Admin) ====================
  programs: router({
    // Public: Get all enabled programs
    list: publicProcedure
      .input(z.object({
        programType: z.enum(["undergraduate", "postgraduate"]).optional(),
        faculty: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllPrograms({
          programType: input?.programType,
          faculty: input?.faculty,
          enabledOnly: true,
        });
      }),

    // Public: Get all programs for matching (frontend)
    listAll: publicProcedure
      .query(async () => {
        return db.getAllPrograms({ enabledOnly: false });
      }),

    // Public: Get single program by ID
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const item = await db.getProgramById(input.id);
        if (!item) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Program not found' });
        }
        return item;
      }),

    // Admin: Get all programs (including disabled)
    adminList: adminProcedure
      .input(z.object({
        programType: z.enum(["undergraduate", "postgraduate"]).optional(),
        faculty: z.string().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllPrograms({
          programType: input?.programType,
          faculty: input?.faculty,
          enabledOnly: false,
        });
      }),

    // Admin: Create program
    create: adminProcedure
      .input(programInputSchema)
      .mutation(async ({ input }) => {
        return db.createProgram(input);
      }),

    // Admin: Update program
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: programInputSchema.partial(),
      }))
      .mutation(async ({ input }) => {
        const updated = await db.updateProgram(input.id, input.data);
        if (!updated) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Program not found' });
        }
        return updated;
      }),

    // Admin: Delete program
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const deleted = await db.deleteProgram(input.id);
        if (!deleted) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Program not found' });
        }
        return { success: true };
      }),

    // Admin: Toggle enabled status
    toggleEnabled: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const item = await db.getProgramById(input.id);
        if (!item) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Program not found' });
        }
        return db.updateProgram(input.id, { isEnabled: !item.isEnabled });
      }),

    // Admin: Batch create programs (for initial data import)
    batchCreate: adminProcedure
      .input(z.array(programInputSchema))
      .mutation(async ({ input }) => {
        const results = [];
        for (const program of input) {
          const created = await db.createProgram(program);
          results.push(created);
        }
        return results;
      }),
  }),

  // ==================== File Upload ====================
  upload: router({
    // Admin: Upload image
    image: adminProcedure
      .input(z.object({
        filename: z.string(),
        contentType: z.string(),
        base64Data: z.string(),
      }))
      .mutation(async ({ input }) => {
        const buffer = Buffer.from(input.base64Data, 'base64');
        const ext = input.filename.split('.').pop() || 'jpg';
        const key = `news-images/${nanoid()}.${ext}`;
        
        const { url } = await storagePut(key, buffer, input.contentType);
        return { url, key };
      }),
  }),

  // ==================== Media Library ====================
  media: router({
    // Public: Get all media (for image picker)
    list: publicProcedure
      .input(z.object({
        folder: z.string().optional(),
        mimeType: z.string().optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }).optional())
      .query(async ({ input }) => {
        return db.getAllMedia({
          folder: input?.folder,
          mimeType: input?.mimeType,
          limit: input?.limit || 50,
          offset: input?.offset || 0,
        });
      }),

    // Public: Get single media by ID
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const item = await db.getMediaById(input.id);
        if (!item) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Media not found' });
        }
        return item;
      }),

    // Admin: Upload and create media
    upload: adminProcedure
      .input(z.object({
        filename: z.string(),
        contentType: z.string(),
        base64Data: z.string(),
        folder: z.string().optional(),
        alt: z.string().optional(),
        description: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const buffer = Buffer.from(input.base64Data, 'base64');
        const ext = input.filename.split('.').pop() || 'jpg';
        const folder = input.folder || 'general';
        const key = `media/${folder}/${nanoid()}.${ext}`;
        
        const { url } = await storagePut(key, buffer, input.contentType);
        
        // Create media record in database
        const media = await db.createMedia({
          filename: `${nanoid()}.${ext}`,
          originalName: input.filename,
          mimeType: input.contentType,
          size: buffer.length,
          url,
          fileKey: key,
          folder,
          alt: input.alt,
          description: input.description,
          uploadedBy: ctx.user.id,
        });
        
        return media;
      }),

    // Admin: Update media metadata
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          alt: z.string().optional(),
          description: z.string().optional(),
          folder: z.string().optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        const updated = await db.updateMedia(input.id, input.data);
        if (!updated) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Media not found' });
        }
        return updated;
      }),

    // Admin: Delete media
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        const deleted = await db.deleteMedia(input.id);
        if (!deleted) {
          throw new TRPCError({ code: 'NOT_FOUND', message: 'Media not found' });
        }
        return { success: true };
      }),

    // Admin: Get media count
    count: adminProcedure
      .input(z.object({ folder: z.string().optional() }).optional())
      .query(async ({ input }) => {
        return db.getMediaCount(input?.folder);
      }),
  }),

  // Analytics routes
  analytics: router({
    // Record a page view (public)
    recordView: publicProcedure
      .input(z.object({
        contentType: z.enum(["news", "program"]),
        contentId: z.number(),
        userAgent: z.string().optional(),
        referrer: z.string().optional(),
      }))
      .mutation(async ({ input, ctx }) => {
        await db.recordPageView({
          contentType: input.contentType,
          contentId: input.contentId,
          userAgent: input.userAgent,
          referrer: input.referrer,
          ipAddress: undefined, // Could be extracted from ctx.req if needed
        });
        return { success: true };
      }),

    // Get view count for specific content (public)
    getViewCount: publicProcedure
      .input(z.object({
        contentType: z.enum(["news", "program"]),
        contentId: z.number(),
      }))
      .query(async ({ input }) => {
        const count = await db.getViewCount(input.contentType, input.contentId);
        return { count };
      }),

    // Get view counts for multiple items (public)
    getViewCounts: publicProcedure
      .input(z.object({
        contentType: z.enum(["news", "program"]),
        contentIds: z.array(z.number()),
      }))
      .query(async ({ input }) => {
        const counts = await db.getViewCounts(input.contentType, input.contentIds);
        return counts;
      }),

    // Get top viewed content (admin)
    getTopViewed: adminProcedure
      .input(z.object({
        contentType: z.enum(["news", "program"]),
        limit: z.number().optional(),
      }))
      .query(async ({ input }) => {
        return db.getTopViewedContent(input.contentType, input.limit);
      }),

    // Get analytics summary (admin)
    getSummary: adminProcedure
      .query(async () => {
        return db.getAnalyticsSummary();
      }),
  }),
});

export type AppRouter = typeof appRouter;
