---
title: Put the scrollbar anywhere
description: Place the scrollbar on the left, or in another part of the page.
---

## Place it yourself

`ScrollBar` puts the scrollbar next to your content. To choose the place, use `VerticalScrollBar` or `HorizontalScrollBar`, and pass the element that scrolls as `container`. Here the scrollbar is on the left:

```tsx framework=react file=Article.tsx {11}
import { VerticalScrollBar } from "@ez-kits/scrollbar-react";
import { useRef } from "react";
import "./scrollbar.css";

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

```vue framework=vue file=Article.vue {12}
<script setup lang="ts">
import { VerticalScrollBar } from "@ez-kits/scrollbar-vue";
import { ref } from "vue";
import "./scrollbar.css";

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

```tsx framework=solid file=Article.tsx {11}
import { VerticalScrollBar } from "@ez-kits/scrollbar-solid";
import { createSignal } from "solid-js";
import "./scrollbar.css";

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

:::only{solid}
Keep the element in a signal. A plain variable is still empty when the scrollbar reads it.
:::

## Add the styles

The scrolling element is your own now, so give it a height and `overflow: auto` yourself.

```css file=scrollbar.css
.layout {
  display: flex;
  gap: 8px;
  height: 300px;
}

.scroller {
  flex: 1;
  overflow: auto;
  scrollbar-width: none;
}

.track {
  width: 8px;
}

.thumb {
  height: var(--thumb-size);
  min-height: 24px;
  border-radius: 4px;
  background: gray;
  transform: translateY(var(--thumb-offset));
}
```

See the props of [VerticalScrollBar](../api/vertical-scroll-bar.md) and [HorizontalScrollBar](../api/horizontal-scroll-bar.md).
