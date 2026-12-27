import type { Check } from "ez-demo/test";

const check: Check = async ({ frame, page }) => {
  const thumb = frame.locator(".thumb");
  const color = (wanted: string) =>
    frame.waitForFunction(
      (value) => getComputedStyle(document.querySelector(".thumb")!).backgroundColor === value,
      wanted,
    );
  await color("rgb(128, 128, 128)");
  const box = (await thumb.boundingBox())!;
  if (box.height < 24) throw new Error(`The thumb is ${box.height}px high.`);
  await page.mouse.move(box.x + 4, box.y + 10);
  await color("rgb(218, 165, 32)");
  await page.mouse.down();
  await page.mouse.move(box.x + 4, box.y + 90, { steps: 5 });
  await color("rgb(255, 140, 0)");
  await page.mouse.up();
  await frame.waitForFunction(() => document.querySelector(".scroller")!.scrollTop > 300);
  await frame.getByRole("button", { name: "Show 4 lines" }).click();
  await frame.waitForFunction(() => getComputedStyle(document.querySelector(".track")!).visibility === "hidden");
  await frame.getByRole("button", { name: "Show 50 lines" }).click();
  await frame.waitForFunction(() => getComputedStyle(document.querySelector(".track")!).visibility === "visible");
};
export default check;
