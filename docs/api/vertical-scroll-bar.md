---
title: VerticalScrollBar
description: A vertical scrollbar for an element that you pass to it.
---

```tsx framework=react file=Article.tsx
import { VerticalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";

export function Article() {
  const scroller = useRef<HTMLDivElement>(null);

  return (
    <div className="layout">
      <VerticalScrollBar
        container={scroller}
        trackProps={{ className: "track" }}
        thumbProps={{ className: "thumb" }}
      />
      <div className="scroller" ref={scroller}>
        {Array.from({ length: 50 }, (_, line) => (
          <p key={line}>Line {line + 1}</p>
        ))}
      </div>
    </div>
  );
}
```

```vue framework=vue file=Article.vue
<script setup lang="ts">
import { VerticalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";

const scroller = ref<HTMLElement>();
</script>

<template>
  <div class="layout">
    <VerticalScrollBar
      :container="scroller"
      :track-props="{ class: 'track' }"
      :thumb-props="{ class: 'thumb' }"
    />
    <div class="scroller" ref="scroller">
      <p v-for="line in 50" :key="line">Line {{ line }}</p>
    </div>
  </div>
</template>
```

```tsx framework=solid file=Article.tsx
import { VerticalScrollBar } from "@ez-kits/scrollbar-solid";
import { createSignal } from "solid-js";

export function Article() {
  const [scroller, setScroller] = createSignal<HTMLDivElement>();

  return (
    <div class="layout">
      <VerticalScrollBar
        container={scroller()}
        trackProps={{ class: "track" }}
        thumbProps={{ class: "thumb" }}
      />
      <div class="scroller" ref={setScroller}>
        {Array.from({ length: 50 }, (_, line) => (
          <p>Line {line + 1}</p>
        ))}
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
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--vertical-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |
:::

:::only{vue,solid}
| Prop | Type | Meaning |
| --- | --- | --- |
| `container` | `HTMLElement \| null` | The element that scrolls. |
| `trackProps` | `HTMLAttributes` | Attributes for the track. |
| `thumbProps` | `HTMLAttributes` | Attributes for the thumb. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the scrolling element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--vertical-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |
:::

See also the guide to [putting the scrollbar anywhere](../guides/placement.md).
