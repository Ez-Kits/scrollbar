---
title: ScrollBar
description: The component that makes its content scroll and draws the scrollbars.
---

```tsx framework=react file=Article.tsx
import { ScrollBar } from "@ez-kits/scrollbar-react";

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

It draws nothing you can see until you [add styles](../getting-started/installation.md#add-the-styles).

## Props

| Prop | Type | Meaning |
| --- | --- | --- |
| `vertical` | `boolean \| object` | Whether to add a vertical scrollbar. Pass [an object](#scrollbar-options) to style it. Default: `true` |
| `horizontal` | `boolean \| object` | The same for the horizontal scrollbar. Default: `true` |
| `scrollerProps` | `HTMLAttributes` | Attributes for the inner element that scrolls. |

Every other attribute goes to the outer element.

## Scrollbar options

These go in the object that you pass to `vertical` or `horizontal`:

| Option | Type | Meaning |
| --- | --- | --- |
| `trackProps` | `HTMLAttributes` | Attributes for the track. |
| `thumbProps` | `HTMLAttributes` | Attributes for the thumb. |
| `shouldAttachScrollBarStateToContainer` | `boolean` | Whether the inner element also gets the [variables and attributes](../guides/styling.md#place-the-thumb) of the track, with names such as `--vertical-thumb-size`. Default: `true` |
| `getElementsToAttachScrollBarStateTo` | `() => Iterable<HTMLElement \| null \| undefined>` | Returns more elements that get the same variables and attributes as the track. |

See also the guides to [styling the scrollbar](../guides/styling.md) and [choosing the direction](../guides/directions.md).
