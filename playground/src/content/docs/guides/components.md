---
title: Components
description: Every content block the theme styles.
order: 2
tags: [components, markdown]
---

# Components

## Callouts

:::note
Extra detail that is useful but not essential.
:::

:::tip
A quicker way to do something, with `code` and a [link](/docs).
:::

:::warning
Something that can catch you out.
:::

:::danger
Something that can lose data.
:::

> [!IMPORTANT]
> GitHub alerts work too.

## Code

```ts title="krate.config.ts" {1,4}
import { docsTheme } from "@devs-des1re/docs";

export default defineConfig({
  plugins: [docs({ theme: docsTheme() })],
});
```

```bash
npm install @devs-des1re/docs
```

```
No language here.
```

## Code group

:::code-group

```bash
npm install @devs-des1re/docs
```

```json
{ "dependencies": { "@devs-des1re/docs": "^0.1.0" } }
```

:::

## Tabs

:::tabs
::tab Windows
Use **PowerShell** to run the command.
::tab macOS
Use _Terminal_ to run the command.
:::

## Steps

:::steps
::step Install
Run `npm install`.
::step Build
Run `npm run build`.
:::

## Cards

:::card Getting started
Install the theme and write your first page.
:::

## Lists

- One
  - Nested
- Two

Tasks work too:

- [x] Done
- [ ] Not done
