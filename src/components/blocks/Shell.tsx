import type { ColorMode } from "../../lib/color-mode";
import type { DocsThemeOptions, LayoutProps, SocialLink } from "../../types";
import Navbar from "./Navbar";
import "../../styles/globals.css";

type ShellProps = {
  siteTitle: string;
  home: string;
  path: string;
  options: DocsThemeOptions;
  socials: SocialLink[];
  sidebar: LayoutProps["sidebarItems"];
  storageKey: string;
  defaultMode: ColorMode;
  search?: LayoutProps["search"];
  docsUrl: string;
  children?: unknown;
};

export default function Shell(props: ShellProps) {
  return (
    <div class="docs-shell">
      <a class="docs-skip" href="#content">
        Skip to content
      </a>

      <Navbar
        siteTitle={props.siteTitle}
        home={props.home}
        path={props.path}
        links={props.options.nav || []}
        logo={props.options.logo}
        socials={props.socials}
        sidebar={props.sidebar}
        storageKey={props.storageKey}
        defaultMode={props.defaultMode}
        showSearch={props.options.search !== false}
        search={props.search}
        docsUrl={props.docsUrl}
      />

      {props.children}

      <div class="docs-light" aria-hidden="true" />
    </div>
  );
}
