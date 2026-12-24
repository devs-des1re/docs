# Contributing

Bug reports, ideas and pull requests are welcome. Please open an issue before starting a large change or adding an option, so the approach can be agreed first.

For security problems, follow the [security policy](SECURITY.md) instead of opening an issue.

## Setup

You need Node 22 or newer, Git, and Microsoft Edge on Windows or Google Chrome elsewhere for the browser tests.

```bash
git clone https://github.com/devs-des1re/docs.git
cd docs
npm ci
npm run dev
```

`npm run dev` serves the playground, a small docs site that uses the theme from source.

## Checks

CI runs these on every push and pull request:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
```

Use `npm run format` to fix formatting. The tests need an internet connection, because they download icons and install the packed theme into a new project.

## Styles

- All styles live in one stylesheet, and every colour, space, corner and font is a token.
- Hover effects change colour only.
- Icons are Iconify names used with the `Icon` component.
- Use Krate's own components where they exist.

## Pull requests

- Branch from `main` and open the pull request against `main`.
- Start every bug fix with a test that fails without it.
- Follow [Conventional Commits](https://www.conventionalcommits.org), for example `fix: keep the menu open on small screens`.
- Describe new options in the README. A test fails if one is missing.

## Releases

Maintainers release from `main`:

```bash
npm version minor -m "chore: release v%s"
git push --follow-tags
```

The tag runs CI, publishes the package to npm and writes the release notes.
