import type { ColorMode } from "../../lib/color-mode";
import { navHref } from "../../lib/docs-links";
import type { LayoutProps, ResolvedOptions, SocialLink } from "../../types";
import MenuBehavior from "../ui/MenuBehavior";
import Announcement from "./Announcement";
import Navbar from "./Navbar";
import SiteFooter from "./SiteFooter";
import "../../styles/globals.css";

type ShellProps = {
  siteTitle: string;
  home: string;
  path: string;
  options: ResolvedOptions;
  routeBase: string;
  i18n?: LayoutProps["i18n"];
  oldVersions: string[];
  socials: SocialLink[];
  sidebar: LayoutProps["sidebarItems"];
  storageKey: string;
  defaultMode: ColorMode;
  search?: LayoutProps["search"];
  docsUrl: string;
  children?: unknown;
};

export default function Shell(props: ShellProps) {
  const options = props.options;
  const newsLink = options.announcement?.link
    ? navHref(
        options.announcement.link,
        props.routeBase,
        props.home,
        props.sidebar,
      )
    : "";

  return (
    <div class="docs-shell">
      <a class="docs-skip" href="#content">
        {options.labels.skip}
      </a>

      {options.announcement && (
        <Announcement
          text={options.announcement.text}
          link={newsLink}
          linkText={options.announcement.linkText}
          dismissible={options.announcement.dismissible === true}
          label={options.labels.announcement}
          dismissLabel={options.labels.dismiss}
        />
      )}

      <Navbar
        siteTitle={props.siteTitle}
        home={props.home}
        path={props.path}
        links={options.nav || []}
        cta={options.cta}
        labels={options.labels}
        routeBase={props.routeBase}
        i18n={props.i18n}
        oldVersions={props.oldVersions}
        logo={options.logo}
        socials={props.socials}
        sidebar={props.sidebar}
        showSidebar={options.sidebar !== false}
        storageKey={props.storageKey}
        defaultMode={props.defaultMode}
        showSearch={options.search !== false}
        search={props.search}
        docsUrl={props.docsUrl}
      />

      {props.children}

      {options.footer && (
        <SiteFooter
          footer={options.footer}
          routeBase={props.routeBase}
          home={props.home}
          sidebar={props.sidebar}
        />
      )}
      {options.spotlight !== false && (
        <div class="docs-light" aria-hidden="true" />
      )}
      <MenuBehavior />
    </div>
  );
}
