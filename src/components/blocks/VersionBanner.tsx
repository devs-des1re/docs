import { fill } from "../../lib/fill";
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
        {fill(props.labels.oldVersion, { version: props.version })}{" "}
        <Link href={props.url}>
          {props.samePage
            ? fill(props.labels.oldVersionPage, { version: props.current })
            : fill(props.labels.oldVersionDocs, { version: props.current })}
        </Link>
      </p>
    </aside>
  );
}
