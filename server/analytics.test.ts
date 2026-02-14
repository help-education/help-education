import { describe, it, expect, beforeAll } from 'vitest';
import { appRouter } from './routers';
import * as db from './db';

describe('Analytics API', () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  let testNewsId: number;
  let testProgramId: number;

  beforeAll(async () => {
    // Create a test caller with mock context
    caller = appRouter.createCaller({
      user: { id: 1, openId: 'test-admin', name: 'Test Admin', role: 'admin' },
      req: {} as any,
      res: {} as any,
    });

    // Get existing news and program IDs for testing
    const newsList = await caller.news.list({});
    const programsList = await caller.programs.adminList({});
    
    testNewsId = newsList[0]?.id || 1;
    testProgramId = programsList[0]?.id || 1;
  });

  describe('recordView', () => {
    it('should record a news page view', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await publicCaller.analytics.recordView({
        contentType: 'news',
        contentId: testNewsId,
        userAgent: 'test-agent',
        referrer: 'https://test.com',
      });

      expect(result.success).toBe(true);
    });

    it('should record a program page view', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const result = await publicCaller.analytics.recordView({
        contentType: 'program',
        contentId: testProgramId,
        userAgent: 'test-agent',
        referrer: 'https://test.com',
      });

      expect(result.success).toBe(true);
    });
  });

  describe('getViewCount', () => {
    it('should get view count for news', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      // Record a view first
      await publicCaller.analytics.recordView({
        contentType: 'news',
        contentId: testNewsId,
      });

      const result = await publicCaller.analytics.getViewCount({
        contentType: 'news',
        contentId: testNewsId,
      });

      expect(result.count).toBeGreaterThanOrEqual(1);
    });

    it('should get view count for program', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      // Record a view first
      await publicCaller.analytics.recordView({
        contentType: 'program',
        contentId: testProgramId,
      });

      const result = await publicCaller.analytics.getViewCount({
        contentType: 'program',
        contentId: testProgramId,
      });

      expect(result.count).toBeGreaterThanOrEqual(1);
    });
  });

  describe('getViewCounts', () => {
    it('should get view counts for multiple news items', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const newsList = await caller.news.list({});
      const newsIds = newsList.slice(0, 3).map(n => n.id);

      const result = await publicCaller.analytics.getViewCounts({
        contentType: 'news',
        contentIds: newsIds,
      });

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
    });

    it('should get view counts for multiple programs', async () => {
      const publicCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      const programsList = await caller.programs.adminList({});
      const programIds = programsList.slice(0, 3).map(p => p.id);

      const result = await publicCaller.analytics.getViewCounts({
        contentType: 'program',
        contentIds: programIds,
      });

      expect(result).toBeDefined();
      expect(typeof result).toBe('object');
    });
  });

  describe('getTopViewed (admin only)', () => {
    it('should get top viewed news', async () => {
      const result = await caller.analytics.getTopViewed({
        contentType: 'news',
        limit: 5,
      });

      expect(Array.isArray(result)).toBe(true);
      result.forEach(item => {
        expect(item).toHaveProperty('contentId');
        expect(item).toHaveProperty('viewCount');
        expect(typeof item.contentId).toBe('number');
        expect(typeof item.viewCount).toBe('number');
      });
    });

    it('should get top viewed programs', async () => {
      const result = await caller.analytics.getTopViewed({
        contentType: 'program',
        limit: 5,
      });

      expect(Array.isArray(result)).toBe(true);
      result.forEach(item => {
        expect(item).toHaveProperty('contentId');
        expect(item).toHaveProperty('viewCount');
      });
    });

    it('should reject non-admin users', async () => {
      const userCaller = appRouter.createCaller({
        user: { id: 2, openId: 'test-user', name: 'Test User', role: 'user' },
        req: {} as any,
        res: {} as any,
      });

      await expect(
        userCaller.analytics.getTopViewed({
          contentType: 'news',
          limit: 5,
        })
      ).rejects.toThrow();
    });
  });

  describe('getSummary (admin only)', () => {
    it('should get analytics summary', async () => {
      const result = await caller.analytics.getSummary();

      expect(result).toBeDefined();
      expect(result).toHaveProperty('totalNewsViews');
      expect(result).toHaveProperty('totalProgramViews');
      expect(result).toHaveProperty('topNews');
      expect(result).toHaveProperty('topPrograms');
      expect(typeof result.totalNewsViews).toBe('number');
      expect(typeof result.totalProgramViews).toBe('number');
      expect(Array.isArray(result.topNews)).toBe(true);
      expect(Array.isArray(result.topPrograms)).toBe(true);
    });

    it('should reject non-admin users', async () => {
      const userCaller = appRouter.createCaller({
        user: { id: 2, openId: 'test-user', name: 'Test User', role: 'user' },
        req: {} as any,
        res: {} as any,
      });

      await expect(userCaller.analytics.getSummary()).rejects.toThrow();
    });
  });
});
