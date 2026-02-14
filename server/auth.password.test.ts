import { describe, it, expect, beforeAll } from 'vitest';
import { appRouter } from './routers';
import * as db from './db';

describe('Username/Password Authentication', () => {
  let caller: ReturnType<typeof appRouter.createCaller>;
  const testUsername = `testadmin_${Date.now()}`;
  const testPassword = 'test123456';
  let createdUserId: number;

  beforeAll(async () => {
    // Create a caller without authentication
    caller = appRouter.createCaller({
      user: null,
      req: {} as any,
      res: {} as any,
    });
  });

  describe('createAdmin', () => {
    it('should create first admin without authentication', async () => {
      const result = await caller.auth.createAdmin({
        username: testUsername,
        password: testPassword,
        name: 'Test Admin',
        email: 'test@example.com',
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user.username).toBe(testUsername);
      expect(result.user.role).toBe('admin');
      createdUserId = result.user.id;
    });

    it('should not allow creating admin with existing username', async () => {
      await expect(
        caller.auth.createAdmin({
          username: testUsername,
          password: testPassword,
          name: 'Another Admin',
        })
      ).rejects.toThrow('Username already exists');
    });

    it('should require admin auth when admins already exist', async () => {
      const nonAdminCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: {} as any,
      });

      await expect(
        nonAdminCaller.auth.createAdmin({
          username: `another_${Date.now()}`,
          password: 'password123',
          name: 'Another Admin',
        })
      ).rejects.toThrow();
    });
  });

  describe('login', () => {
    it('should login with correct credentials', async () => {
      const mockRes = {
        cookie: () => {},
      };

      const loginCaller = appRouter.createCaller({
        user: null,
        req: {} as any,
        res: mockRes as any,
      });

      const result = await loginCaller.auth.login({
        username: testUsername,
        password: testPassword,
      });

      expect(result.success).toBe(true);
      expect(result.user).toBeDefined();
      expect(result.user.username).toBe(testUsername);
      expect(result.user.role).toBe('admin');
    });

    it('should reject login with wrong password', async () => {
      await expect(
        caller.auth.login({
          username: testUsername,
          password: 'wrongpassword',
        })
      ).rejects.toThrow('Invalid username or password');
    });

    it('should reject login with non-existent username', async () => {
      await expect(
        caller.auth.login({
          username: 'nonexistent',
          password: 'password123',
        })
      ).rejects.toThrow('Invalid username or password');
    });

    it('should reject login with short username', async () => {
      await expect(
        caller.auth.login({
          username: 'ab',
          password: 'password123',
        })
      ).rejects.toThrow();
    });

    it('should reject login with short password', async () => {
      await expect(
        caller.auth.login({
          username: testUsername,
          password: '12345',
        })
      ).rejects.toThrow();
    });
  });

  describe('database functions', () => {
    it('should get admin count', async () => {
      const count = await db.getAdminCount();
      expect(count).toBeGreaterThan(0);
    });
  });
});
