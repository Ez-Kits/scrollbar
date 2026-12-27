---
title: useHorizontalScrollBar
description: Runs a horizontal scrollbar on elements that you write yourself.
frameworks: [react, vue]
---

```tsx framework=react file=Gallery.tsx
import { useHorizontalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";

export function Gallery() {
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useHorizontalScrollBar({
    getContainerElement: () => scroller.current,
    getTrackElement: () => track.current,
    getThumbElement: () => thumb.current,
  });

  return (
    <div className="layout">
      <div className="scroller" ref={scroller}>
        <div style={{ width: 2000 }}>A very wide picture</div>
      </div>
      <div className="track-horizontal" ref={track}>
        <div className="thumb-horizontal" ref={thumb} />
      </div>
    </div>
  );
}
```

```vue framework=vue file=Gallery.vue
<script setup lang="ts">
import { useHorizontalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";

const scroller = ref<HTMLElement>();
const track = ref<HTMLElement>();
const thumb = ref<HTMLElement>();

useHorizontalScrollBar({
  getContainerElement: () => scroller.value,
  getTrackElement: () => track.value,
  getThumbElement: () => thumb.value,
});
</script>

<template>
  <div class="layout">
    <div class="scroller" ref="scroller">
      <div style="width: 2000px">A very wide picture</div>
    </div>
    <div class="track-horizontal" ref="track">
      <div class="thumb-horizontal" ref="thumb" />
    </div>
  </div>
</template>
```

## Options

| Option | Type | Meaning |
| --- | --- | --- |
| `getContainerElement` | `() => HTMLElement \| null \| undefined` | Returns the element that scrolls. Required. |
| `getTrackElement` | `() => HTMLElement \| null \| undefined` | Returns the track. Required. |
| `getThumbElement` | `() => HTMLElement \| null \| undefined` | Returns the thumb. Required. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--horizontal-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |

:::only{vue}
`shouldAttachScrollBarStateToContainer` can also be a ref.
:::

See also the guide to [using your own elements](../guides/own-elements.md).
