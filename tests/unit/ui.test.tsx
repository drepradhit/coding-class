import { render, screen } from "@testing-library/react";
import { Badge } from "@/components/ui/Badge";

test("badge caps large counts", () => {
  render(<Badge count={120} />);
  expect(screen.getByText("99+")).toBeInTheDocument();
});

test("avatar shows up to two initials", async () => {
  const { Avatar } = await import("@/components/ui/Avatar");
  const { container, rerender } = render(<Avatar name="budi santoso wijaya" />);
  expect(container.textContent).toBe("BS");
  rerender(<Avatar name="  " />);
  expect(container.textContent).toBe("?");
});
