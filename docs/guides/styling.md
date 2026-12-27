---
title: Style the scrollbar
description: Draw the track and thumb with CSS, and change them on hover, drag and scroll.
buildsOn: [getting-started/installation]
---

The examples here use the classes from [Installation](../getting-started/installation.md).

## Place the thumb

The track and the thumb start as empty `div` elements without any size. The library sets three CSS variables on the track, in pixels, and the thumb inherits them:

| Variable | Meaning |
| --- | --- |
| `--thumb-size` | How long the thumb is. |
| `--thumb-offset` | How far the thumb is from the start of the track. |
| `--track-size` | How long the track is. |

A vertical thumb uses them for its height and for `translateY`:

```css file=scrollbar.css {2-3}
.thumb {
  height: var(--thumb-size);
  transform: translateY(var(--thumb-offset));
}
```

A horizontal thumb uses its width and `translateX`:

```css file=scrollbar.css {2-3}
.thumb-horizontal {
  width: var(--thumb-size);
  transform: translateX(var(--thumb-offset));
}
```

## Keep the thumb easy to grab

With a lot of content the thumb gets very short. Set a smallest size in pixels, and the library takes it into account when it places the thumb.

```css file=scrollbar.css {2}
.thumb {
  min-height: 24px;
}
```

Use `min-width` for a horizontal thumb.

## React to hover and drag

The library adds these attributes to the track while something is true, and removes them after:

| Attribute | When it is there |
| --- | --- |
| `data-is-hovering-track` | The pointer is over the track. |
| `data-is-hovering-thumb` | The pointer is over the thumb. |
| `data-is-dragging-thumb` | Someone is dragging the thumb. |
| `data-is-scrolling` | The content is scrolling. |
| `data-is-scrollable` | There is more content than fits. |

```css file=scrollbar.css
.track[data-is-hovering-thumb] .thumb {
  background: goldenrod;
}

.track[data-is-dragging-thumb] .thumb {
  background: darkorange;
}
```

## Hide the scrollbar when it is not needed

Hide the track until the content is longer than the area.

```css file=scrollbar.css
.track:not([data-is-scrollable]) {
  visibility: hidden;
}
```

The attribute follows the content, so the track comes back when more is added.

> [!TIP]
> Use `visibility` or `opacity`, not `display: none`. The library measures the track, and a track that is not displayed has no size.
