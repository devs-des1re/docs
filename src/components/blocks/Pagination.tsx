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
        <Link class="docs-pagination-prev" href={props.prevLink} rel="prev">
          {props.prevTitle}
        </Link>
      )}
      {props.nextLink && (
        <Link class="docs-pagination-next" href={props.nextLink} rel="next">
          {props.nextTitle}
        </Link>
      )}
    </nav>
  );
}
