---
title: Choose the direction
description: Show a vertical scrollbar, a horizontal one, or both.
buildsOn: [getting-started/installation]
---

The examples here build on the styles from [Installation](../getting-started/installation.md#add-the-styles).

## Show only one scrollbar

`ScrollBar` adds both scrollbars unless you turn one off. Set `horizontal` to `false` for lists and articles, and `vertical` to `false` for content that is only wide.

```tsx framework=react file=Gallery.tsx {9}
import { ScrollBar } from "@ez-kits/scrollbar-react";
import "./scrollbar.css";

export function Gallery() {
  return (
    <ScrollBar
      className="scroll-area"
      scrollerProps={{ className: "scroller" }}
      vertical={false}
      horizontal={{
        trackProps: { className: "track-horizontal" },
        thumbProps: { className: "thumb-horizontal" },
      }}
    >
      <div style={{ width: 2000 }}>A very wide picture</div>
    </ScrollBar>
  );
}
```

```vue framework=vue file=Gallery.vue {10}
<script setup lang="ts">
import { ScrollBar } from "@ez-kits/scrollbar-vue";
import "./scrollbar.css";
</script>

<template>
  <ScrollBar
    class="scroll-area"
    :scroller-props="{ class: 'scroller' }"
    :vertical="false"
    :horizontal="{
      trackProps: { class: 'track-horizontal' },
      thumbProps: { class: 'thumb-horizontal' },
    }"
  >
    <div style="width: 2000px">A very wide picture</div>
  </ScrollBar>
</template>
```

```tsx framework=solid file=Gallery.tsx {9}
import { ScrollBar } from "@ez-kits/scrollbar-solid";
import "./scrollbar.css";

export function Gallery() {
  return (
    <ScrollBar
      class="scroll-area"
      scrollerProps={{ class: "scroller" }}
      vertical={false}
      horizontal={{
        trackProps: { class: "track-horizontal" },
        thumbProps: { class: "thumb-horizontal" },
      }}
    >
      <div style={{ width: "2000px" }}>A very wide picture</div>
    </ScrollBar>
  );
}
```

This hides the scrollbar, not the scrolling. To stop the scrolling too, set `overflow-x` or `overflow-y` to `hidden` on the inner element.

## Style the horizontal scrollbar

A horizontal track lies along the bottom, and its thumb uses the size as a width.

```css file=scrollbar.css {8,11}
.track-horizontal {
  position: absolute;
  inset: auto 0 0 0;
  height: 8px;
}

.thumb-horizontal {
  width: var(--thumb-size);
  min-width: 24px;
  height: 100%;
  transform: translateX(var(--thumb-offset));
  border-radius: 4px;
  background: gray;
}
```

## Show both

Pass an object to `vertical` and to `horizontal`, each with its own classes.

```tsx framework=react file=Board.tsx {9,13}
import { ScrollBar } from "@ez-kits/scrollbar-react";
import "./scrollbar.css";

export function Board() {
  return (
    <ScrollBar
      className="scroll-area"
      scrollerProps={{ className: "scroller" }}
      vertical={{
        trackProps: { className: "track" },
        thumbProps: { className: "thumb" },
      }}
      horizontal={{
        trackProps: { className: "track-horizontal" },
        thumbProps: { className: "thumb-horizontal" },
      }}
    >
      <div style={{ width: 2000, height: 1000 }}>A very large picture</div>
    </ScrollBar>
  );
}
```

```vue framework=vue file=Board.vue {10,14}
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
    :horizontal="{
      trackProps: { class: 'track-horizontal' },
      thumbProps: { class: 'thumb-horizontal' },
    }"
  >
    <div style="width: 2000px; height: 1000px">A very large picture</div>
  </ScrollBar>
</template>
```

```tsx framework=solid file=Board.tsx {9,13}
import { ScrollBar } from "@ez-kits/scrollbar-solid";
import "./scrollbar.css";

export function Board() {
  return (
    <ScrollBar
      class="scroll-area"
      scrollerProps={{ class: "scroller" }}
      vertical={{
        trackProps: { class: "track" },
        thumbProps: { class: "thumb" },
      }}
      horizontal={{
        trackProps: { class: "track-horizontal" },
        thumbProps: { class: "thumb-horizontal" },
      }}
    >
      <div style={{ width: "2000px", height: "1000px" }}>A very large picture</div>
    </ScrollBar>
  );
}
```

Leave some room at the end of each track, so that they do not cross in the corner:

```css file=scrollbar.css
.track {
  bottom: 8px;
}

.track-horizontal {
  right: 8px;
}
```
