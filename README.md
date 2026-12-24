# @devs-des1re/docs

[![npm](https://img.shields.io/npm/v/@devs-des1re/docs)](https://www.npmjs.com/package/@devs-des1re/docs)
[![CI](https://img.shields.io/github/actions/workflow/status/devs-des1re/docs/ci.yml?branch=main&label=CI)](https://github.com/devs-des1re/docs/actions/workflows/ci.yml)
[![License](https://img.shields.io/github/license/devs-des1re/docs)](LICENSE)

A docs theme for [Krate](https://krate.js.org) with a floating navbar, light and dark modes, versions, languages, search and full control over how it looks.

## Get started

You need Node 22 or newer.

```bash
npx @devs-des1re/docs init my-docs
cd my-docs
npm install
npm run dev
```

`init` never overwrites a file you already have, so you can also run it inside an existing project.

Write pages as Markdown in `src/content/docs`. Change the name, links and theme in `src/site.ts`.

## Add it to an existing Krate site

```bash
npm install @devs-des1re/docs
```

Then use the theme in `krate.config.ts`:

```ts
import { defineConfig, docs } from "@krate/core";
import { docsLlms, docsTheme } from "@devs-des1re/docs";

export default defineConfig({
  plugins: [
    docsLlms(),
    docs({
      contentDir: "src/content/docs",
      title: "My docs",
      theme: docsTheme({ nav: [{ text: "Guide", link: "/docs" }] }),
    }),
  ],
});
```

To type check the project, install `@types/node` and add `"files": ["node_modules/@krate/components/src/react.d.ts"]` to `tsconfig.json`. Projects made with `init` already have both.

`docsLlms` is optional. It writes `llms.txt` and `llms-full.txt` for AI tools.

## Site

The home page, the 404 page and the docs share one object, made with `defineSite`:

```ts
import { defineSite } from "@devs-des1re/docs/site";

export const site = defineSite({
  title: "My docs",
  url: "https://docs.example.com",
  theme: {
    logo: "/logo.png",
  },
});
```

Projects made with `init` come with a default logo, used in the navbar and as the favicon. Replace `public/logo.png` to use your own.

Pass `site.theme` to `docsTheme`, and `site` to the `Home` and `NotFound` pages from `@devs-des1re/docs/home` and `@devs-des1re/docs/not-found`. Give those pages a `locale` to show them in another language, for example in `src/pages/fr/index.tsx`.

| Option         | Default  | What it does                                            |
| -------------- | -------- | ------------------------------------------------------- |
| `title`        | required | Name in the navbar and page titles                      |
| `url`          | none     | Full address of the site, used for SEO                  |
| `description`  | none     | Short summary of the site                               |
| `versions`     | none     | `current` version and the list of all `versions`        |
| `home`         | `/docs/` | Where the docs start                                    |
| `socials`      | none     | Icon links in the navbar, each with an `icon` and `url` |
| `defaultTheme` | `system` | `system`, `light` or `dark`                             |
| `theme`        | none     | The theme options below                                 |

## Theme options

Every option is optional.

| Option          | Default            | What it does                                                                                     |
| --------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| `nav`           | none               | Links in the navbar. Each has `text` and a `link`, or `items` for a dropdown. `icon` is optional |
| `cta`           | none               | Button at the end of the navbar, with `text` and `link`                                          |
| `logo`          | none               | Image path, or `light` and `dark` paths                                                          |
| `announcement`  | none               | Bar above the navbar                                                                             |
| `footer`        | none               | Footer at the bottom of every page                                                               |
| `colors`        | black and white    | Colours for `light` and `dark` mode                                                              |
| `fonts`         | Satoshi            | Fonts for text and code                                                                          |
| `radius`        | none               | Corner sizes                                                                                     |
| `widths`        | none               | Widths of the page parts                                                                         |
| `spotlight`     | on                 | The light at the top of the page. `false` removes it                                             |
| `tokens`        | none               | Any other CSS variable, by name                                                                  |
| `search`        | on                 | `false` removes the search box                                                                   |
| `sidebar`       | `true`             | Shows the sidebar                                                                                |
| `toc`           | on                 | `false` removes the contents list. `levels` picks the headings, `[2, 4]` by default              |
| `tags`          | `true`             | Shows page tags                                                                                  |
| `copyPage`      | `true`             | Shows the button that copies a page as Markdown                                                  |
| `feedback`      | none               | Asks if the page helped and opens a GitHub issue                                                 |
| `labels`        | English            | All built-in text                                                                                |
| `locales`       | none               | `nav`, `cta`, `footer`, `announcement` and `labels` per language                                 |
| `titleTemplate` | `{page} \| {site}` | Page title in the browser tab                                                                    |
| `url`           | from the site      | Full address of the site, used for SEO                                                           |

### Navbar

```ts
nav: [
  { text: "Guide", link: "/docs/guide" },
  {
    text: "More",
    items: [{ text: "API", link: "/docs/api", icon: "mingcute:code-line" }],
  },
],
cta: { text: "Get started", link: "/docs/getting-started" },
```

Icons are [Iconify](https://icon-sets.iconify.design) names.

### Colours

Set any of these under `colors.light` or `colors.dark`:

| Colour        | Used for                                           |
| ------------- | -------------------------------------------------- |
| `bg`          | Page background                                    |
| `surface`     | Code blocks and the mobile menu                    |
| `card`        | Menus and inline code                              |
| `text`        | Headings and main text                             |
| `textSoft`    | Body text                                          |
| `muted`       | Secondary text                                     |
| `faint`       | Markers and underlines                             |
| `line`        | Borders                                            |
| `lineSoft`    | Subtle borders                                     |
| `accent`      | Buttons, focus rings and the contents marker       |
| `accentHover` | Buttons on hover, mixed from `accent` when not set |
| `accentText`  | Text on buttons                                    |
| `success`     | Tips                                               |
| `warning`     | Warnings and the old version banner                |
| `danger`      | Danger callouts                                    |
| `note`        | Notes                                              |

Code colours come from Krate's `markdown.codeTheme` in `krate.config.ts`.

### Fonts, corners and widths

| Option           | Default  | What it does                                          |
| ---------------- | -------- | ----------------------------------------------------- |
| `fonts.url`      | Satoshi  | Stylesheet that loads the font. `false` loads nothing |
| `fonts.sans`     | Satoshi  | Font family for text                                  |
| `fonts.mono`     | system   | Font family for code                                  |
| `radius.sm`      | `0.4rem` | Badges and inline code                                |
| `radius.md`      | `0.8rem` | Code blocks and sidebar links                         |
| `radius.lg`      | `1.5rem` | Cards                                                 |
| `radius.pill`    | `3rem`   | Navbar and buttons                                    |
| `widths.page`    | `86rem`  | Whole docs page                                       |
| `widths.content` | `46rem`  | Text column                                           |
| `widths.navbar`  | `64rem`  | Navbar and home page                                  |
| `widths.sidebar` | `15rem`  | Sidebar                                               |
| `widths.toc`     | `13rem`  | Contents list                                         |

### Spotlight

| Option     | Default        | What it does                              |
| ---------- | -------------- | ----------------------------------------- |
| `color`    | white or black | One colour, or `light` and `dark` colours |
| `strength` | `1`            | How bright it is                          |
| `size`     | `1`            | How far it spreads                        |
| `grain`    | `true`         | Adds the texture                          |

### Announcement and footer

| Option                     | Default  | What it does                                               |
| -------------------------- | -------- | ---------------------------------------------------------- |
| `announcement.text`        | required | The message                                                |
| `announcement.link`        | none     | Where it leads                                             |
| `announcement.linkText`    | none     | Text of the link. Without it the whole message is the link |
| `announcement.dismissible` | `false`  | Lets visitors hide it. It comes back when the text changes |
| `footer.text`              | none     | Line at the bottom                                         |
| `footer.columns`           | none     | Groups of links, each with a `title` and `links`           |

### Feedback

| Option        | Default  | What it does                           |
| ------------- | -------- | -------------------------------------- |
| `repo`        | required | GitHub repository, like `owner/name`   |
| `discussions` | `false`  | Opens a discussion instead of an issue |

### Labels and languages

```ts
labels: { next: "Up next" },
locales: {
  fr: {
    nav: [{ text: "Guide", link: "/docs/guide" }],
    labels: { next: "Suivant", previous: "Retour" },
  },
},
```

A language uses the main options for anything it leaves out. On docs pages, links are sent to the right language and version for you.

The home and 404 pages cannot see which docs pages are translated, so list them under the language. Links to any other page keep the main language.

| Option       | Default | What it does                                                                                  |
| ------------ | ------- | --------------------------------------------------------------------------------------------- |
| `translated` | none    | Pages that exist in this language, like `["/docs", "/docs/guide"]`, or `true` for all of them |

| Label            | Default                                                   | Where it shows                                    |
| ---------------- | --------------------------------------------------------- | ------------------------------------------------- |
| `skip`           | Skip to content                                           | Link that jumps past the navbar                   |
| `mainNav`        | Primary                                                   | Screen reader name of the navbar links            |
| `docsNav`        | Documentation                                             | Screen reader name of the sidebar                 |
| `breadcrumbNav`  | Breadcrumb                                                | Screen reader name of the breadcrumbs             |
| `pageNav`        | Pagination                                                | Screen reader name of the previous and next links |
| `toggleSection`  | Toggle {section}                                          | Button that folds a sidebar section               |
| `menu`           | Menu                                                      | Mobile menu button and title                      |
| `close`          | Close                                                     | Button that closes the mobile menu                |
| `search`         | Search                                                    | Search button and field                           |
| `lightMode`      | Switch to light mode                                      | Theme button in dark mode                         |
| `darkMode`       | Switch to dark mode                                       | Theme button in light mode                        |
| `version`        | Version                                                   | Version menu                                      |
| `language`       | Language                                                  | Language menu                                     |
| `oldVersion`     | You are reading the docs for {version}, an older version. | Banner on old versions                            |
| `oldVersionPage` | Read this page in {version}                               | Banner link when the page still exists            |
| `oldVersionDocs` | Go to the {version} docs                                  | Banner link when it does not                      |
| `onThisPage`     | On this page                                              | Title of the contents list                        |
| `copyPage`       | Copy page                                                 | Copy button                                       |
| `copied`         | Copied                                                    | Copy button after copying                         |
| `copyFailed`     | Copy failed                                               | Copy button when copying fails                    |
| `lastUpdated`    | Last updated                                              | Text before the date                              |
| `months`         | January to December                                       | Twelve month names used in dates                  |
| `editPage`       | Edit this page                                            | Edit link                                         |
| `feedback`       | Was this page helpful?                                    | Feedback question                                 |
| `feedbackYes`    | Yes, this page was helpful                                | Thumbs up button                                  |
| `feedbackNo`     | No, this page was not helpful                             | Thumbs down button                                |
| `previous`       | Previous                                                  | Previous page card                                |
| `next`           | Next                                                      | Next page card                                    |
| `announcement`   | Announcement                                              | Screen reader name of the announcement            |
| `dismiss`        | Dismiss                                                   | Button that hides the announcement                |
| `notFoundTitle`  | Page not found                                            | 404 page title                                    |
| `notFoundText`   | This page does not exist, or it has moved.                | 404 page text                                     |
| `notFoundLink`   | Back to the docs                                          | 404 page button                                   |

A few hints inside the search window are part of Krate and stay in English.

## Docs options from Krate

The sidebar order, edit links, search shortcut, social image and similar settings belong to Krate's own `docs()` and `site` options. See [Customizing docs](https://krate.js.org/docs/guides/customizing-docs/).

## Replace a part

When an option is not enough, copy a part into your project and edit it:

```bash
npx @devs-des1re/docs eject Pagination
```

This adds the part to `src/theme`, along with the parts that show it, and updates your config and pages to use them. Everything else still comes from the package. Files you have already edited are never overwritten.

Run `npx @devs-des1re/docs eject` to list the parts. Eject `styles` to own the whole stylesheet.

You can also import parts, such as `@devs-des1re/docs/components/blocks/Toc`, and use your own layout:

```ts
docsTheme(site.theme, { layout: "./src/theme/layout.tsx" });
```

## Development

```bash
npm install
npm run dev
```

This serves the playground, a small docs site that uses the theme from source. See [CONTRIBUTING.md](CONTRIBUTING.md) for the checks and how to propose a change, and the [security policy](SECURITY.md) to report a vulnerability.

## License

[MIT](LICENSE) © Arjun Patel
