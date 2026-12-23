type VersionBannerProps = {
  version: string;
  current: string;
  url: string;
  samePage: boolean;
};

export default function VersionBanner(props: VersionBannerProps) {
  return (
    <aside
      class="docs-version-banner"
      aria-label="Old version"
      data-pagefind-ignore
    >
      <Icon name="mingcute:history-line" aria-hidden="true" />
      <p>
        You are reading the docs for {props.version}, an older version.{" "}
        <Link href={props.url}>
          {props.samePage
            ? `Read this page in ${props.current}`
            : `Go to the ${props.current} docs`}
        </Link>
      </p>
    </aside>
  );
}
