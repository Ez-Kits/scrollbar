---
title: useVerticalScrollBar
description: Runs a vertical scrollbar on elements that you write yourself.
frameworks: [react, vue]
---

```tsx framework=react file=Article.tsx
import { useVerticalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";

export function Article() {
  const scroller = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);

  useVerticalScrollBar({
    getContainerElement: () => scroller.current,
    getTrackElement: () => track.current,
    getThumbElement: () => thumb.current,
  });

  return (
    <div className="layout">
      <div className="scroller" ref={scroller}>
        {Array.from({ length: 50 }, (_, line) => (
          <p key={line}>Line {line + 1}</p>
        ))}
      </div>
      <div className="track" ref={track}>
        <div className="thumb" ref={thumb} />
      </div>
    </div>
  );
}
```

```vue framework=vue file=Article.vue
<script setup lang="ts">
import { useVerticalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";

const scroller = ref<HTMLElement>();
const track = ref<HTMLElement>();
const thumb = ref<HTMLElement>();

useVerticalScrollBar({
  getContainerElement: () => scroller.value,
  getTrackElement: () => track.value,
  getThumbElement: () => thumb.value,
});
</script>

<template>
  <div class="layout">
    <div class="scroller" ref="scroller">
      <p v-for="line in 50" :key="line">Line {{ line }}</p>
    </div>
    <div class="track" ref="track">
      <div class="thumb" ref="thumb" />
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
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--vertical-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |

:::only{vue}
`shouldAttachScrollBarStateToContainer` can also be a ref.
:::

See also the guide to [using your own elements](../guides/own-elements.md).
