import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";

// Mock the database module
vi.mock("./db", () => ({
  getAllNews: vi.fn(),
  getNewsById: vi.fn(),
  createNews: vi.fn(),
  updateNews: vi.fn(),
  deleteNews: vi.fn(),
  getNewsCount: vi.fn(),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("news router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("news.list (public)", () => {
    it("returns published news only", async () => {
      const mockNews = [
        { id: 1, title: "Test News", isPublished: true },
        { id: 2, title: "Another News", isPublished: true },
      ];
      vi.mocked(db.getAllNews).mockResolvedValue(mockNews as any);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.list({});

      expect(db.getAllNews).toHaveBeenCalledWith({
        publishedOnly: true,
        category: undefined,
        limit: undefined,
        offset: undefined,
      });
      expect(result).toEqual(mockNews);
    });
  });

  describe("news.get (public)", () => {
    it("returns news by id", async () => {
      const mockNews = { id: 1, title: "Test News", isPublished: true };
      vi.mocked(db.getNewsById).mockResolvedValue(mockNews as any);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.get({ id: 1 });

      expect(db.getNewsById).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockNews);
    });

    it("throws NOT_FOUND when news does not exist", async () => {
      vi.mocked(db.getNewsById).mockResolvedValue(null);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.news.get({ id: 999 })).rejects.toThrow("News not found");
    });
  });

  describe("news.adminList (admin only)", () => {
    it("returns all news including unpublished for admin", async () => {
      const mockNews = [
        { id: 1, title: "Published", isPublished: true },
        { id: 2, title: "Draft", isPublished: false },
      ];
      vi.mocked(db.getAllNews).mockResolvedValue(mockNews as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.adminList({});

      expect(db.getAllNews).toHaveBeenCalledWith({
        publishedOnly: false,
        category: undefined,
        limit: undefined,
        offset: undefined,
      });
      expect(result).toEqual(mockNews);
    });

    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.news.adminList({})).rejects.toThrow();
    });
  });

  describe("news.create (admin only)", () => {
    it("creates news for admin user", async () => {
      const mockCreated = { id: 1, title: "New Article", category: "official" };
      vi.mocked(db.createNews).mockResolvedValue(mockCreated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.create({
        title: "New Article",
        category: "official",
      });

      expect(db.createNews).toHaveBeenCalled();
      expect(result).toEqual(mockCreated);
    });
  });

  describe("news.update (admin only)", () => {
    it("updates news for admin user", async () => {
      const mockUpdated = { id: 1, title: "Updated Title", category: "academic" };
      vi.mocked(db.updateNews).mockResolvedValue(mockUpdated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.update({
        id: 1,
        data: { title: "Updated Title" },
      });

      expect(db.updateNews).toHaveBeenCalledWith(1, { title: "Updated Title", publishDate: undefined });
      expect(result).toEqual(mockUpdated);
    });
  });

  describe("news.delete (admin only)", () => {
    it("deletes news for admin user", async () => {
      vi.mocked(db.deleteNews).mockResolvedValue(true);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.delete({ id: 1 });

      expect(db.deleteNews).toHaveBeenCalledWith(1);
      expect(result).toEqual({ success: true });
    });
  });

  describe("news.togglePublish (admin only)", () => {
    it("toggles publish status", async () => {
      const mockNews = { id: 1, title: "Test", isPublished: false };
      const mockUpdated = { ...mockNews, isPublished: true };
      vi.mocked(db.getNewsById).mockResolvedValue(mockNews as any);
      vi.mocked(db.updateNews).mockResolvedValue(mockUpdated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.togglePublish({ id: 1 });

      expect(db.updateNews).toHaveBeenCalledWith(1, { isPublished: true });
      expect(result?.isPublished).toBe(true);
    });
  });

  describe("news.count (admin only)", () => {
    it("returns news count statistics", async () => {
      vi.mocked(db.getNewsCount).mockImplementation(async (publishedOnly) => {
        return publishedOnly ? 3 : 5;
      });

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.news.count();

      expect(result).toEqual({ total: 5, published: 3, draft: 2 });
    });
  });
});
