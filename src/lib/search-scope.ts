type Result = { href?: string; path?: string; url?: string };

type SearchApi = {
  scoped?: boolean;
  maxResults?: number;
  search: (query: string, options?: { limit?: number }) => Promise<Result[]>;
};

type SearchWindow = Window & { __krateSearch?: SearchApi };

const DEFAULT_LIMIT = 8;

export function versionOf(url: string, base: string, versions: string[]) {
  const path = url.replace(/^[a-z]+:\/\/[^/]+/i, "");
  const index = path.indexOf(`${base}/`);
  if (index === -1) return "";

  const segment = path.slice(index + base.length + 1).split(/[/?#]/)[0];
  return versions.includes(segment) ? segment : "";
}

export function scopeSearch(base: string, oldVersions: string[]) {
  if (oldVersions.length === 0) return;

  const apply = () => {
    const api = (window as SearchWindow).__krateSearch;
    if (!api || api.scoped) return;

    const search = api.search.bind(api);
    api.scoped = true;
    api.search = async (query, options) => {
      const limit = options?.limit || api.maxResults || DEFAULT_LIMIT;
      const current = versionOf(location.pathname, base, oldVersions);
      let size = limit * (oldVersions.length + 1);
      let seen = -1;

      while (true) {
        const results = await search(query, { limit: size });
        const matches = results.filter((item) => {
          const url = item.href || item.path || item.url || "";
          return versionOf(url, base, oldVersions) === current;
        });
        if (matches.length >= limit || results.length <= seen) {
          return matches.slice(0, limit);
        }

        seen = results.length;
        size *= 4;
      }
    };
  };

  window.addEventListener("krate:search-ready", apply);
  apply();
}
