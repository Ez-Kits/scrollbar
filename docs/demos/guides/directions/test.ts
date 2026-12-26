import type { Check } from "ez-demo/test";

const check: Check = async ({ open, frame, page }) => {
  const drag = async (selector: string, x: number, y: number) => {
    const box = (await frame.locator(selector).boundingBox())!;
    const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x + x, from.y + y, { steps: 5 });
    await page.mouse.up();
  };
  const scrolled = (side: "scrollLeft" | "scrollTop") =>
    frame.waitForFunction((name) => document.querySelector(".scroller")![name] > 50, side);
  await open("Only one");
  if (await frame.locator(".track").count()) throw new Error("There is a vertical scrollbar.");
  await drag(".thumb-horizontal", 90, 0);
  await scrolled("scrollLeft");
  await open("Both");
  await drag(".thumb-horizontal", 90, 0);
  await scrolled("scrollLeft");
  await drag(".thumb", 0, 60);
  await scrolled("scrollTop");
  const across = (await frame.locator(".track-horizontal").boundingBox())!;
  const down = (await frame.locator(".track").boundingBox())!;
  if (across.x + across.width > down.x + 0.5 && down.y + down.height > across.y + 0.5)
    throw new Error("The tracks cross in the corner.");
};
export default check;
