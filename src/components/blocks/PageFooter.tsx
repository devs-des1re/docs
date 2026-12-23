import { feedbackUrl } from "../../lib/feedback-url";
import { formatDate } from "../../lib/format-date";
import type { Feedback, Labels, LayoutProps } from "../../types";

type PageFooterProps = {
  title: string;
  editUrl?: string;
  lastUpdated?: string;
  tags: NonNullable<LayoutProps["tagLinks"]>;
  feedback?: Feedback;
  labels: Labels;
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
            {props.labels.lastUpdated}{" "}
            <time dateTime={props.lastUpdated}>
              {formatDate(props.lastUpdated, props.labels.months)}
            </time>
          </span>
        )}
        {props.editUrl && (
          <a class="docs-text-button" href={props.editUrl}>
            <Icon name="mingcute:edit-2-line" aria-hidden="true" />
            <span>{props.labels.editPage}</span>
          </a>
        )}
      </div>
      {props.feedback && (
        <div class="docs-feedback">
          <span>{props.labels.feedback}</span>
          <a
            class="docs-icon-button"
            href={feedbackUrl(props.feedback, props.title, true)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={props.labels.feedbackYes}
          >
            <Icon name="mingcute:thumb-up-2-line" aria-hidden="true" />
          </a>
          <a
            class="docs-icon-button"
            href={feedbackUrl(props.feedback, props.title, false)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={props.labels.feedbackNo}
          >
            <Icon name="mingcute:thumb-down-2-line" aria-hidden="true" />
          </a>
        </div>
      )}
    </footer>
  );
}
