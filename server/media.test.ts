import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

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
      clearCookie: () => {},
    } as TrpcContext["res"],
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
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("media API", () => {
  describe("media.list", () => {
    it("should allow public access to media list", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.media.list({});
      expect(Array.isArray(result)).toBe(true);
    });

    it("should return media list with optional folder filter", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.media.list({ folder: "news" });
      expect(Array.isArray(result)).toBe(true);
    });

    it("should support pagination with limit and offset", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.media.list({ limit: 10, offset: 0 });
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeLessThanOrEqual(10);
    });
  });

  describe("media.get", () => {
    it("should throw NOT_FOUND for non-existent media", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.media.get({ id: 99999 })).rejects.toThrow("Media not found");
    });
  });

  describe("media.upload", () => {
    it("should require admin authentication", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.media.upload({
          filename: "test.jpg",
          contentType: "image/jpeg",
          base64Data: "dGVzdA==",
        })
      ).rejects.toThrow();
    });
  });

  describe("media.update", () => {
    it("should require admin authentication", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.media.update({
          id: 1,
          data: { alt: "test alt" },
        })
      ).rejects.toThrow();
    });

    it("should throw NOT_FOUND for non-existent media when admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.media.update({
          id: 99999,
          data: { alt: "test alt" },
        })
      ).rejects.toThrow("Media not found");
    });
  });

  describe("media.delete", () => {
    it("should require admin authentication", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.media.delete({ id: 1 })).rejects.toThrow();
    });

    it("should throw NOT_FOUND for non-existent media when admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.media.delete({ id: 99999 })).rejects.toThrow("Media not found");
    });
  });

  describe("media.count", () => {
    it("should require admin authentication", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.media.count({})).rejects.toThrow();
    });

    it("should return count for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.media.count({});
      expect(typeof result).toBe("number");
      expect(result).toBeGreaterThanOrEqual(0);
    });
  });
});
