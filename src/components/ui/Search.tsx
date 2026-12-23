import { DocsSearch } from "@krate/base-docs-theme/search";
import { onMount } from "@krate/runtime";
import { scopeSearch } from "../../lib/search-scope";
import type { LayoutProps } from "../../types";

type SearchProps = {
  search?: LayoutProps["search"];
  docsUrl: string;
  oldVersions: string[];
};

export default function Search(props: SearchProps) {
  onMount(() =>
    scopeSearch(props.docsUrl.replace(/\/+$/, ""), props.oldVersions),
  );

  return (
    <DocsSearch
      placeholder={props.search?.placeholder || "Search"}
      hotkey={props.search?.hotkey}
      docsUrl={props.docsUrl}
    />
  );
}
