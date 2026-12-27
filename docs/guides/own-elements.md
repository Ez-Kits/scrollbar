---
title: Use your own elements
description: Write the track and the thumb yourself, and let the library run them.
buildsOn: [guides/placement]
---

## Connect your elements

The components render a `div` for the track and one for the thumb. When you need other elements there, such as an icon in the thumb, write them yourself and tell the library which is which.

:::only{react,vue}
Call `useVerticalScrollBar` or `useHorizontalScrollBar`, depending on the direction.
:::

:::only{solid}
Call `createVerticalScrollBar` or `createHorizontalScrollBar`, depending on the direction.
:::

```tsx framework=react file=Article.tsx {11,12,13}
import { useVerticalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";
import "./scrollbar.css";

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

```vue framework=vue file=Article.vue {11,12,13}
<script setup lang="ts">
import { useVerticalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";
import "./scrollbar.css";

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

```tsx framework=solid file=Article.tsx {10,11,12}
import { createVerticalScrollBar } from "@ez-kits/scrollbar-solid";
import "./scrollbar.css";

export function Article() {
  let scroller!: HTMLDivElement;
  let track!: HTMLDivElement;
  let thumb!: HTMLDivElement;

  createVerticalScrollBar({
    getContainerElement: () => scroller,
    getTrackElement: () => track,
    getThumbElement: () => thumb,
  });

  return (
    <div class="layout">
      <div class="scroller" ref={scroller}>
        {Array.from({ length: 50 }, (_, line) => (
          <p>Line {line + 1}</p>
        ))}
      </div>
      <div class="track" ref={track}>
        <div class="thumb" ref={thumb} />
      </div>
    </div>
  );
}
```

Put the thumb inside the track, since it reads its size and place from the track. The styles are the same as in [Put the scrollbar anywhere](placement.md#add-the-styles).

:::only{react,vue}
See the options of [useVerticalScrollBar](../api/use-vertical-scroll-bar.md) and [useHorizontalScrollBar](../api/use-horizontal-scroll-bar.md).
:::

:::only{solid}
See the options of [createVerticalScrollBar](../api/create-vertical-scroll-bar.md) and [createHorizontalScrollBar](../api/create-horizontal-scroll-bar.md).
:::
