import { render, screen } from "@testing-library/react";
import { ShapeTile } from "@/components/ui/ShapeTile";
import { Badge } from "@/components/ui/Badge";

test("scallop renders svg path with tone fill", () => {
  const { container } = render(<ShapeTile shape="scallop" tone="pastel-blue" label="HTML" />);
  expect(container.querySelector("svg path")).toHaveAttribute("fill", "var(--pastel-blue)");
  expect(screen.getByText("HTML")).toBeInTheDocument();
});

test("image shape renders decorative img", () => {
  const { container } = render(<ShapeTile shape="image" imageSrc="/x.png" label="JavaScript" />);
  expect(container.querySelector("img")).toHaveAttribute("alt", "");
  expect(screen.getByText("JavaScript")).toBeInTheDocument();
});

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
