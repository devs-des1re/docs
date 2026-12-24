export type LlmsPage = {
  file: string;
  title: string;
  description: string;
  order: number;
  draft: boolean;
  body: string;
};

type LlmsSite = {
  url: string;
  title: string;
  description?: string;
  routeBase: string;
  defaultLocale?: string;
  locales: string[];
  localeLabels: Record<string, string>;
  oldVersions: string[];
  trailingSlash?: boolean;
};

const LAST = 999;

function unquote(value: string) {
  const single = value.match(/^'((?:''|[^'])*)'/);
  if (single) return single[1].replaceAll("''", "'");

  const double = value.match(/^"(?:\\.|[^"\\])*"/);
  if (double) {
    try {
      return String(JSON.parse(double[0]));
    } catch {
      return double[0].slice(1, -1);
    }
  }

  return value.replace(/(^|\s)#.*$/, "").trim();
}

function field(frontmatter: string, name: string) {
  const match = frontmatter.match(
    new RegExp(`^${name}:[ \\t]*(.*)((?:\\n(?:[ \\t]+.*|(?=\\n)))*)`, "m"),
  );
  if (!match) return "";

  const [, first, rest] = match;
  const lines = rest.split("\n").map((line) => line.trim());
  if (/^[|>][-+\d]*\s*(#.*)?$/.test(first)) {
    return lines.filter(Boolean).join(" ");
  }
  return unquote([first.trim(), ...lines].filter(Boolean).join(" "));
}

export function parsePage(file: string, source: string): LlmsPage {
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
  const frontmatter = match?.[1] || "";
  const body = text.slice(match?.[0].length || 0).trim();
  const order = Number(field(frontmatter, "order") || LAST);
  const name = file.replace(/\.mdx?$/, "").replace(/\/index$/, "");

  return {
    file,
    title: field(frontmatter, "title") || name.split("/").pop() || name,
    description: field(frontmatter, "description"),
    order: Number.isNaN(order) ? LAST : order,
    draft: field(frontmatter, "draft") === "true",
    body,
  };
}

export function pageSlugs(
  pages: string[],
  routeBase: string,
  locales: string[],
) {
  const base = routeBase.replace(/^\/|\/$/g, "");
  const slugs = pages.flatMap((page) => {
    const parts = page.replace(/\\/g, "/").split("/.krate/gen/");
    if (parts.length < 2) return [];

    const route = parts[1].replace(/\.[jt]sx?$/, "");
    const locale = locales.find((code) => route.startsWith(`${code}/`));
    const rest = locale ? route.slice(locale.length + 1) : route;
    if (rest !== base && !rest.startsWith(`${base}/`)) return [];

    return [
      [locale, rest.slice(base.length + 1).replace(/(^|\/)index$/, "")]
        .filter(Boolean)
        .join("/"),
    ];
  });

  return [...new Set(slugs)];
}

function isIndex(page: LlmsPage) {
  return /(^|\/)index\.mdx?$/.test(page.file);
}

function byOrder(a: LlmsPage, b: LlmsPage) {
  return (
    Number(isIndex(b)) - Number(isIndex(a)) ||
    a.order - b.order ||
    a.title.localeCompare(b.title)
  );
}

export function buildLlms(all: LlmsPage[], site: LlmsSite) {
  const translations = site.locales.filter(
    (locale) => locale !== site.defaultLocale,
  );
  const first = (page: LlmsPage) => page.file.split("/")[0];
  const pages = all.filter(
    (page) => !page.draft && !site.oldVersions.includes(first(page)),
  );
  const main = pages.filter((page) => !translations.includes(first(page)));

  const url = (page: LlmsPage) => {
    const slug = page.file
      .replace(/\.mdx?$/, "")
      .replace(/(^|\/)index$/, "")
      .split("/")
      .filter(Boolean);
    const locale = translations.includes(slug[0]) ? `/${slug.shift()}` : "";
    const base = `${site.url.replace(/\/+$/, "")}${locale}${site.routeBase}`;

    return `${[base, ...slug].join("/")}${site.trailingSlash === false ? "" : "/"}`;
  };
  const line = (page: LlmsPage) =>
    `- [${page.title}](${url(page)})${page.description ? `: ${page.description}` : ""}`;

  const root = main.filter((page) => !page.file.includes("/")).sort(byOrder);
  const folders = [
    ...new Set(main.filter((page) => page.file.includes("/")).map(first)),
  ]
    .map((folder) => {
      const items = main
        .filter((page) => page.file.startsWith(`${folder}/`))
        .sort(byOrder);
      const index = items.find((page) =>
        /^[^/]+\/index\.mdx?$/.test(page.file),
      );
      return {
        title: index?.title || folder,
        order: index?.order ?? LAST,
        items,
      };
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  const languages = translations
    .map((locale) => ({
      title: site.localeLabels[locale] || locale,
      items: pages.filter((page) => first(page) === locale).sort(byOrder),
    }))
    .filter((section) => section.items.length > 0);

  const sections = [{ title: "Docs", items: root }, ...folders, ...languages]
    .filter((section) => section.items.length > 0)
    .map(
      (section) =>
        `## ${section.title}\n\n${section.items.map(line).join("\n")}`,
    );
  const header = [
    `# ${site.title}`,
    ...(site.description ? [`> ${site.description}`] : []),
  ];
  const bodies = [...root, ...folders.flatMap((folder) => folder.items)].map(
    (page) => {
      const heading = page.body.match(/^# .*/)?.[0];
      const text = page.body.slice(heading?.length || 0).trim();

      return [heading || `# ${page.title}`, `URL: ${url(page)}`, text]
        .filter(Boolean)
        .join("\n\n");
    },
  );

  return {
    index: `${[...header, ...sections].join("\n\n")}\n`,
    full: `${[header.join("\n\n"), ...bodies].join("\n\n---\n\n")}\n`,
  };
}
