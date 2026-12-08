import { beforeAll, expect, test } from "vitest";

// With no DATABASE_URL in env, importing must not throw and auth is "not configured".
beforeAll(() => {
  delete process.env.DATABASE_URL;
});

test("auth module imports without env and reports unconfigured", async () => {
  const mod = await import("@/lib/auth/auth");
  expect(mod.authConfigured()).toBe(false);
  expect(mod.auth).toBeDefined();
});

test("unconfigured auth.api.getSession resolves null", async () => {
  const mod = await import("@/lib/auth/auth");
  await expect(mod.auth.api.getSession({ headers: new Headers() })).resolves.toBeNull();
});
