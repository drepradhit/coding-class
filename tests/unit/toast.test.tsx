import { act, fireEvent, render, screen } from "@testing-library/react";
import { ToastProvider, useToast } from "@/components/ui/Toast";

function Trigger() {
  const { show } = useToast();
  return <button onClick={() => ["a", "b", "c", "d"].forEach((m) => show(m))}>go</button>;
}

test("keeps at most 3 toasts and removes them after 2500ms", () => {
  vi.useFakeTimers();
  render(
    <ToastProvider>
      <Trigger />
    </ToastProvider>,
  );
  fireEvent.click(screen.getByText("go"));
  expect(screen.queryByText("a")).toBeNull();
  expect(screen.getByRole("status").textContent).toBe("bcd");
  act(() => vi.advanceTimersByTime(3000));
  // Exiting toasts stay mounted as inert until motion finishes the exit animation.
  expect(screen.getByText("d")).toHaveAttribute("inert");
  vi.useRealTimers();
});
