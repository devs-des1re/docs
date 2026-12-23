import type { Labels } from "../../types";

type VersionBannerProps = {
  version: string;
  current: string;
  url: string;
  samePage: boolean;
  labels: Labels;
};

export default function VersionBanner(props: VersionBannerProps) {
  return (
    <aside
      class="docs-version-banner"
      aria-label={props.labels.version}
      data-pagefind-ignore
    >
      <Icon name="mingcute:history-line" aria-hidden="true" />
      <p>
        {props.labels.oldVersion.replace("{version}", props.version)}{" "}
        <Link href={props.url}>
          {props.samePage
            ? props.labels.oldVersionPage.replace("{version}", props.current)
            : props.labels.oldVersionDocs.replace("{version}", props.current)}
        </Link>
      </p>
    </aside>
  );
}
