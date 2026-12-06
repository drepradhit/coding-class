import { cn } from "@/lib/utils";

test("custom radius tokens merge", () => {
  expect(cn("rounded-card", "rounded-control")).toBe("rounded-control");
});

test("custom color tokens merge", () => {
  expect(cn("bg-teal-50 p-4", "bg-navy")).toBe("p-4 bg-navy");
});

test("custom font-size tokens do not clobber text colors", () => {
  expect(cn("text-muted text-small", "text-title")).toBe("text-muted text-title");
});
