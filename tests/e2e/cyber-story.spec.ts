import { test, expect } from "@playwright/test";
import { cyber } from "../../content/exercises/cyber";
import { stories } from "../../content/cyber/stories";

test.describe.configure({ mode: "parallel" });
for (const { scene } of cyber) {
  test("Film " + scene.source, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/belajar/cyber/" + scene.slug);
    const player = page.locator("[data-story]");
    const shots = stories[scene.source];
    expect(shots.length).toBeGreaterThan(1);
    await expect(
      player.getByRole("button", { name: "Putar", exact: true }),
    ).toBeVisible();
    for (const [i, shot] of shots.entries()) {
      await expect(player.getByRole("heading")).toHaveText(shot[0]);
      await expect(player).toContainText(shot[4]);
      await expect(player.getByRole("img")).toHaveAccessibleName(
        [shot[0] + " · " + shot[2], shot[3]].join(" → "),
      );
      const overflow = await player
        .locator('svg[role="img"] text')
        .evaluateAll((nodes) =>
          nodes.some((n) => {
            const r = n.getBoundingClientRect(),
              parent = n.closest('svg[role="img"]')!.getBoundingClientRect();
            return r.left < parent.left - 1 || r.right > parent.right + 1;
          }),
        );
      expect(overflow, shot[0]).toBeFalsy();
      await player
        .getByRole("button", {
          name:
            i === shots.length - 1
              ? "Bandingkan"
              : scene.source === "p1-l02"
                ? "Lihat Pentest →"
                : "Lanjut →",
          exact: true,
        })
        .press("Enter");
    }
    await expect(player.getByRole("heading")).toHaveText(
      scene.source === "p1-l02" ? "SOC vs Pentest" : "Bandingkan hasil",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
    await player
      .getByRole("button", { name: shots[1][0], exact: true })
      .press("Enter");
    await player
      .getByRole("button", { name: "Adegan sebelumnya" })
      .press("Enter");
    await expect(player.getByRole("heading")).toHaveText(shots[0][0]);
    expect(errors).toEqual([]);
  });
}
test("SOC plays, pauses, advances to Pentest and compares both jobs", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/belajar/cyber/foundation/p1-l02");
  const player = page.locator("[data-story]");
  await expect(
    page.getByRole("button", { name: "Mulai latihan" }),
  ).toBeEnabled();
  await player.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await expect(player).toContainText("Alarm muncul");
  await player.getByRole("button", { name: "Jeda" }).click();
  const pause = await player.getByRole("img").innerHTML();
  await page.waitForTimeout(450);
  expect(await player.getByRole("img").innerHTML()).toBe(pause);
  await player.getByRole("button", { name: "Lanjutkan" }).click();
  await expect(player.getByRole("heading")).toHaveText("Pentest");
  await expect(player).toContainText("Laporan perbaikan");
  await expect(player.getByRole("table")).toContainText("Audit resmi");
  await page.getByRole("button", { name: "↺ Ulangi" }).click();
  await expect(player.getByRole("heading")).toHaveText("SOC");
});
