import { cn } from "@/lib/utils";

test("custom radius tokens merge", () => {
  expect(cn("rounded-card", "rounded-pill")).toBe("rounded-pill");
});

test("custom color tokens merge", () => {
  expect(cn("bg-pastel-blue p-4", "bg-ink")).toBe("p-4 bg-ink");
});

test("custom font-size tokens do not clobber text colors", () => {
  expect(cn("text-muted text-small", "text-title")).toBe("text-muted text-title");
});
