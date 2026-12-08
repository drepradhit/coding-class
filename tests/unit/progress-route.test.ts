import { beforeEach, expect, test, vi } from "vitest";
import { emptyProgress } from "@/lib/progress/store";

// Mocks the session + pool the route uses, so we can exercise its logic in isolation.
let session: { user: { id: string } } | null = null;
let pool: { query: ReturnType<typeof vi.fn> } | null = null;

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/auth/auth", () => ({ auth: { api: { getSession: async () => session } } }));
vi.mock("@/lib/auth/db", () => ({ getPool: () => pool }));

beforeEach(() => {
  session = null;
  pool = { query: vi.fn().mockResolvedValue({ rows: [] }) };
});

test("GET without a session returns 403", async () => {
  const { GET } = await import("@/app/api/progress/route");
  const res = await GET();
  expect(res.status).toBe(403);
});

test("PUT without a session returns 403 and writes nothing", async () => {
  const { PUT } = await import("@/app/api/progress/route");
  const res = await PUT(new Request("http://x/api/progress", { method: "PUT", body: "{}" }));
  expect(res.status).toBe(403);
  expect(pool!.query).not.toHaveBeenCalled();
});

test("GET with a session returns sanitized progress", async () => {
  session = { user: { id: "u1" } };
  pool = { query: vi.fn().mockResolvedValue({ rows: [{ data: { ...emptyProgress(), xp: 42 } }] }) };
  const { GET } = await import("@/app/api/progress/route");
  const res = await GET();
  expect(res.status).toBe(200);
  expect((await res.json()).xp).toBe(42);
});

test("GET with a corrupt stored blob falls back to empty progress", async () => {
  session = { user: { id: "u1" } };
  pool = { query: vi.fn().mockResolvedValue({ rows: [{ data: { xp: "banyak" } }] }) };
  const { GET } = await import("@/app/api/progress/route");
  const res = await GET();
  expect(await res.json()).toEqual(emptyProgress());
});
