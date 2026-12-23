import { feedbackUrl } from "../../lib/feedback-url";
import { formatDate } from "../../lib/format-date";
import type { Feedback, LayoutProps } from "../../types";

type PageFooterProps = {
  title: string;
  editUrl?: string;
  lastUpdated?: string;
  tags: NonNullable<LayoutProps["tagLinks"]>;
  feedback?: Feedback;
};

export default function PageFooter(props: PageFooterProps) {
  return (
    <footer class="docs-page-footer">
      {props.tags.length > 0 && (
        <div class="docs-tags">
          {props.tags.map((tag) => (
            <Link class="docs-badge" href={tag.url}>
              {tag.name}
            </Link>
          ))}
        </div>
      )}
      <div class="docs-page-meta">
        {props.lastUpdated && (
          <span>
            Last updated{" "}
            <time dateTime={props.lastUpdated}>
              {formatDate(props.lastUpdated)}
            </time>
          </span>
        )}
        {props.editUrl && (
          <a class="docs-text-button" href={props.editUrl}>
            <Icon name="mingcute:edit-2-line" aria-hidden="true" />
            <span>Edit this page</span>
          </a>
        )}
      </div>
      {props.feedback && (
        <div class="docs-feedback">
          <span>{props.feedback.label || "Was this page helpful?"}</span>
          <a
            class="docs-icon-button"
            href={feedbackUrl(props.feedback, props.title, true)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Yes, this page was helpful"
          >
            <Icon name="mingcute:thumb-up-2-line" aria-hidden="true" />
          </a>
          <a
            class="docs-icon-button"
            href={feedbackUrl(props.feedback, props.title, false)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="No, this page was not helpful"
          >
            <Icon name="mingcute:thumb-down-2-line" aria-hidden="true" />
          </a>
        </div>
      )}
    </footer>
  );
}
