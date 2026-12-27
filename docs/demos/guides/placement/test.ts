import type { Check } from "ez-demo/test";

const check: Check = async ({ frame, page }) => {
  const thumb = (await frame.locator(".thumb").boundingBox())!;
  const text = (await frame.locator(".scroller").boundingBox())!;
  if (thumb.x + thumb.width > text.x) throw new Error("The scrollbar is not on the left.");
  await page.mouse.move(thumb.x + 4, thumb.y + 8);
  await page.mouse.down();
  await page.mouse.move(thumb.x + 4, thumb.y + 100, { steps: 5 });
  await page.mouse.up();
  await frame.waitForFunction(() => document.querySelector(".scroller")!.scrollTop > 300);
  await frame.locator(".scroller").evaluate((element) => element.scrollTo(0, 0));
  await frame.waitForFunction(
    (top) => Math.abs(document.querySelector(".thumb")!.getBoundingClientRect().top - top) < 2,
    await frame.locator(".track").evaluate((element) => element.getBoundingClientRect().top),
  );
};
export default check;
