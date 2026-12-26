---
title: Installation
description: Install Ez Scrollbar and make a first area scroll.
---

## Install the package

```bash framework=react
npm install @ez-kits/scrollbar-react
```

```bash framework=vue
npm install @ez-kits/scrollbar-vue
```

```bash framework=solid
npm install @ez-kits/scrollbar-solid
```

## Add the styles

The library adds no styles of its own. Give the area a height, let the inner element scroll, and hide the browser's scrollbar. The library sets `--thumb-size` and `--thumb-offset`, and your CSS uses them to draw the thumb.

```css file=scrollbar.css {9,19,23}
.scroll-area {
  position: relative;
  height: 300px;
}

.scroller {
  height: 100%;
  overflow: auto;
  scrollbar-width: none;
}

.track {
  position: absolute;
  inset: 0 0 0 auto;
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

## Wrap your content

`ScrollBar` puts your content in an element that scrolls, and adds the track and thumb next to it. Each class goes to one of those elements.

```tsx framework=react file=Article.tsx
import { ScrollBar } from "@ez-kits/scrollbar-react";
import "./scrollbar.css";

export function Article() {
  return (
    <ScrollBar
      className="scroll-area"
      scrollerProps={{ className: "scroller" }}
      vertical={{
        trackProps: { className: "track" },
        thumbProps: { className: "thumb" },
      }}
      horizontal={false}
    >
      {Array.from({ length: 50 }, (_, line) => (
        <p key={line}>Line {line + 1}</p>
      ))}
    </ScrollBar>
  );
}
```

```vue framework=vue file=Article.vue
<script setup lang="ts">
import { ScrollBar } from "@ez-kits/scrollbar-vue";
import "./scrollbar.css";
</script>

<template>
  <ScrollBar
    class="scroll-area"
    :scroller-props="{ class: 'scroller' }"
    :vertical="{
      trackProps: { class: 'track' },
      thumbProps: { class: 'thumb' },
    }"
    :horizontal="false"
  >
    <p v-for="line in 50" :key="line">Line {{ line }}</p>
  </ScrollBar>
</template>
```

```tsx framework=solid file=Article.tsx
import { ScrollBar } from "@ez-kits/scrollbar-solid";
import "./scrollbar.css";

export function Article() {
  return (
    <ScrollBar
      class="scroll-area"
      scrollerProps={{ class: "scroller" }}
      vertical={{
        trackProps: { class: "track" },
        thumbProps: { class: "thumb" },
      }}
      horizontal={false}
    >
      {Array.from({ length: 50 }, (_, line) => (
        <p>Line {line + 1}</p>
      ))}
    </ScrollBar>
  );
}
```

## Next step

[Style the scrollbar](../guides/styling.md) to match your app.
