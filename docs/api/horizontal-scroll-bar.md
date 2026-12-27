---
title: HorizontalScrollBar
description: A horizontal scrollbar for an element that you pass to it.
---

```tsx framework=react file=Gallery.tsx
import { HorizontalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";

export function Gallery() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div className="layout">
      <HorizontalScrollBar
        container={scroller}
        trackProps={{ className: "track-horizontal" }}
        thumbProps={{ className: "thumb-horizontal" }}
      />
      <div className="scroller" ref={scroller}>
        <div style={{ width: 2000 }}>A very wide picture</div>
      </div>
    </div>
  );
}
```

```vue framework=vue file=Gallery.vue
<script setup lang="ts">
import { HorizontalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";

const scroller = ref<HTMLElement>();
</script>

<template>
  <div class="layout">
    <HorizontalScrollBar
      :container="scroller"
      :track-props="{ class: 'track-horizontal' }"
      :thumb-props="{ class: 'thumb-horizontal' }"
    />
    <div class="scroller" ref="scroller">
      <div style="width: 2000px">A very wide picture</div>
    </div>
  </div>
</template>
```

```tsx framework=solid file=Gallery.tsx
import { HorizontalScrollBar } from "@ez-kits/scrollbar-solid";
import { createSignal } from "solid-js";

export function Gallery() {
  const [scroller, setScroller] = createSignal<HTMLDivElement>();

  return (
    <div class="layout">
      <HorizontalScrollBar
        container={scroller()}
        trackProps={{ class: "track-horizontal" }}
        thumbProps={{ class: "thumb-horizontal" }}
      />
      <div class="scroller" ref={setScroller}>
        <div style={{ width: "2000px" }}>A very wide picture</div>
      </div>
    </div>
  );
}
```

## Props

:::only{react}
| Prop | Type | Meaning |
| --- | --- | --- |
| `container` | `HTMLElement \| RefObject<HTMLElement> \| null` | The element that scrolls. |
| `trackProps` | `HTMLAttributes` | Attributes for the track. |
| `thumbProps` | `HTMLAttributes` | Attributes for the thumb. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--horizontal-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |
:::

:::only{vue,solid}
| Prop | Type | Meaning |
| --- | --- | --- |
| `container` | `HTMLElement \| null` | The element that scrolls. |
| `trackProps` | `HTMLAttributes` | Attributes for the track. |
| `thumbProps` | `HTMLAttributes` | Attributes for the thumb. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--horizontal-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |
:::

See also the guide to [putting the scrollbar anywhere](../guides/placement.md).
