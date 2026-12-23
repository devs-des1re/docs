---
title: Writing pages
description: Markdown features the theme has to style.
order: 1
---

# Writing pages

Pages are plain Markdown with a little frontmatter. Link to [other pages](/docs/getting-started) and use `inline code` freely.

## Frontmatter

Every page starts with a title and a description.

```md
---
title: Writing pages
description: Markdown features the theme has to style.
order: 1
---
```

### Ordering

Lower numbers come first.

1. Set `order` on each page.
2. Set it on `index.md` to move a section.

### Hiding the contents list

Set `toc: false` on pages that do not need one.

## Tables

| Option  | Type      | Default |
| ------- | --------- | ------- |
| `title` | `string`  | None    |
| `order` | `number`  | None    |
| `toc`   | `boolean` | `true`  |

## Lists and quotes

- Keep pages short.
- Put one idea in each section.

> Documentation is read far more often than it is written.

## Code

```ts
import { defineConfig, docs } from "@krate/core";
import { docsTheme } from "@devs-des1re/docs";

export default defineConfig({
  plugins: [docs({ title: "My project", theme: docsTheme() })],
});
```

## Callouts

:::note
This is a note.
:::

## Images

Images scale down to fit the page.
