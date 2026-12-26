---
title: createHorizontalScrollBar
description: Runs a horizontal scrollbar on elements that you write yourself.
frameworks: [solid]
---

```tsx framework=solid file=Gallery.tsx
import { createHorizontalScrollBar } from "@ez-kits/scrollbar-solid";

export function Gallery() {
  let scroller!: HTMLDivElement;
  let track!: HTMLDivElement;
  let thumb!: HTMLDivElement;

  createHorizontalScrollBar({
    getContainerElement: () => scroller,
    getTrackElement: () => track,
    getThumbElement: () => thumb,
  });

  return (
    <div class="layout">
      <div class="scroller" ref={scroller}>
        <div style={{ width: "2000px" }}>A very wide picture</div>
      </div>
      <div class="track-horizontal" ref={track}>
        <div class="thumb-horizontal" ref={thumb} />
      </div>
    </div>
  );
}
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
| `getContainerElement` | `() => HTMLElement \| null \| undefined` | Returns the element that scrolls. Required. |
| `getTrackElement` | `() => HTMLElement \| null \| undefined` | Returns the track. Required. |
| `getThumbElement` | `() => HTMLElement \| null \| undefined` | Returns the thumb. Required. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--horizontal-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |

`shouldAttachScrollBarStateToContainer` can also be a signal.

See also the guide to [using your own elements](../guides/own-elements.md).
