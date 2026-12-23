import type { LayoutProps } from "../../types";

type PaginationProps = Pick<
  LayoutProps,
  "prevTitle" | "prevLink" | "nextTitle" | "nextLink"
>;

export default function Pagination(props: PaginationProps) {
  if (!props.prevLink && !props.nextLink) return null;

  return (
    <nav class="docs-pagination" aria-label="Pagination">
      {props.prevLink && (
        <Link class="docs-page-card" href={props.prevLink} rel="prev">
          <span class="docs-page-hint">Previous</span>
          <span class="docs-page-name">{props.prevTitle}</span>
        </Link>
      )}
      {props.nextLink && (
        <Link
          class="docs-page-card docs-page-next"
          href={props.nextLink}
          rel="next"
        >
          <span class="docs-page-hint">Next</span>
          <span class="docs-page-name">{props.nextTitle}</span>
        </Link>
      )}
    </nav>
  );
}
