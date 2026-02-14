import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import * as db from "./db";

// Mock the database module
vi.mock("./db", () => ({
  getAllPrograms: vi.fn(),
  getProgramById: vi.fn(),
  createProgram: vi.fn(),
  updateProgram: vi.fn(),
  deleteProgram: vi.fn(),
  // Include other db functions that might be called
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

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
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

describe("programs router", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("programs.list (public)", () => {
    it("returns enabled programs only", async () => {
      const mockPrograms = [
        { id: 1, name: "商业学士 (会计)", isEnabled: true },
        { id: 2, name: "商业学士 (金融)", isEnabled: true },
      ];
      vi.mocked(db.getAllPrograms).mockResolvedValue(mockPrograms as any);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.list({});

      expect(db.getAllPrograms).toHaveBeenCalledWith({
        programType: undefined,
        faculty: undefined,
        enabledOnly: true,
      });
      expect(result).toEqual(mockPrograms);
    });

    it("filters by program type", async () => {
      const mockPrograms = [{ id: 1, name: "工商管理硕士", programType: "postgraduate" }];
      vi.mocked(db.getAllPrograms).mockResolvedValue(mockPrograms as any);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      await caller.programs.list({ programType: "postgraduate" });

      expect(db.getAllPrograms).toHaveBeenCalledWith({
        programType: "postgraduate",
        faculty: undefined,
        enabledOnly: true,
      });
    });
  });

  describe("programs.get (public)", () => {
    it("returns program by id", async () => {
      const mockProgram = { id: 1, name: "商业学士 (会计)", isEnabled: true };
      vi.mocked(db.getProgramById).mockResolvedValue(mockProgram as any);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.get({ id: 1 });

      expect(db.getProgramById).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockProgram);
    });

    it("throws NOT_FOUND when program does not exist", async () => {
      vi.mocked(db.getProgramById).mockResolvedValue(null);

      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.programs.get({ id: 999 })).rejects.toThrow("Program not found");
    });
  });

  describe("programs.adminList (admin only)", () => {
    it("returns all programs including disabled for admin", async () => {
      const mockPrograms = [
        { id: 1, name: "Enabled Program", isEnabled: true },
        { id: 2, name: "Disabled Program", isEnabled: false },
      ];
      vi.mocked(db.getAllPrograms).mockResolvedValue(mockPrograms as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.adminList({});

      expect(db.getAllPrograms).toHaveBeenCalledWith({
        programType: undefined,
        faculty: undefined,
        enabledOnly: false,
      });
      expect(result).toEqual(mockPrograms);
    });

    it("throws FORBIDDEN for non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.programs.adminList({})).rejects.toThrow();
    });
  });

  describe("programs.create (admin only)", () => {
    it("creates program for admin user", async () => {
      const mockCreated = { 
        id: 1, 
        name: "新课程", 
        programType: "undergraduate",
        faculty: "business"
      };
      vi.mocked(db.createProgram).mockResolvedValue(mockCreated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.create({
        name: "新课程",
        programType: "undergraduate",
        faculty: "business",
      });

      expect(db.createProgram).toHaveBeenCalled();
      expect(result).toEqual(mockCreated);
    });

    it("throws FORBIDDEN for regular users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.programs.create({
          name: "新课程",
          programType: "undergraduate",
          faculty: "business",
        })
      ).rejects.toThrow();
    });
  });

  describe("programs.update (admin only)", () => {
    it("updates program for admin user", async () => {
      const mockUpdated = { id: 1, name: "更新后的课程名称" };
      vi.mocked(db.updateProgram).mockResolvedValue(mockUpdated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.update({
        id: 1,
        data: { name: "更新后的课程名称" },
      });

      expect(db.updateProgram).toHaveBeenCalledWith(1, { name: "更新后的课程名称" });
      expect(result).toEqual(mockUpdated);
    });
  });

  describe("programs.delete (admin only)", () => {
    it("deletes program for admin user", async () => {
      vi.mocked(db.deleteProgram).mockResolvedValue(true);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.delete({ id: 1 });

      expect(db.deleteProgram).toHaveBeenCalledWith(1);
      expect(result).toEqual({ success: true });
    });

    it("throws NOT_FOUND when program does not exist", async () => {
      vi.mocked(db.deleteProgram).mockResolvedValue(false);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.programs.delete({ id: 999 })).rejects.toThrow("Program not found");
    });
  });

  describe("programs.toggleEnabled (admin only)", () => {
    it("toggles enabled status from false to true", async () => {
      const mockProgram = { id: 1, name: "Test", isEnabled: false };
      const mockUpdated = { ...mockProgram, isEnabled: true };
      vi.mocked(db.getProgramById).mockResolvedValue(mockProgram as any);
      vi.mocked(db.updateProgram).mockResolvedValue(mockUpdated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.toggleEnabled({ id: 1 });

      expect(db.updateProgram).toHaveBeenCalledWith(1, { isEnabled: true });
      expect(result?.isEnabled).toBe(true);
    });

    it("toggles enabled status from true to false", async () => {
      const mockProgram = { id: 1, name: "Test", isEnabled: true };
      const mockUpdated = { ...mockProgram, isEnabled: false };
      vi.mocked(db.getProgramById).mockResolvedValue(mockProgram as any);
      vi.mocked(db.updateProgram).mockResolvedValue(mockUpdated as any);

      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.programs.toggleEnabled({ id: 1 });

      expect(db.updateProgram).toHaveBeenCalledWith(1, { isEnabled: false });
      expect(result?.isEnabled).toBe(false);
    });
  });
});
