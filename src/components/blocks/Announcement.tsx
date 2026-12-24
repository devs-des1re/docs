import { onMount } from "@krate/runtime";
import { dismissAnnouncement, watchAnnouncement } from "../../lib/announcement";

type AnnouncementProps = {
  text: string;
  link?: string;
  linkText?: string;
  dismissible: boolean;
  label: string;
  dismissLabel: string;
};

export default function Announcement(props: AnnouncementProps) {
  onMount(() => watchAnnouncement());

  return (
    <aside
      class="docs-announcement"
      aria-label={props.label}
      data-dismissible={props.dismissible ? props.text : undefined}
      data-pagefind-ignore
    >
      <p>
        {props.link && !props.linkText ? (
          <Link href={props.link}>{props.text}</Link>
        ) : (
          <span>{props.text}</span>
        )}
        {props.link && props.linkText && (
          <Link href={props.link}>{props.linkText}</Link>
        )}
      </p>
      {props.dismissible && (
        <button
          class="docs-announcement-close"
          type="button"
          aria-label={props.dismissLabel}
          onClick={() => dismissAnnouncement(props.text)}
        >
          <Icon name="mingcute:close-line" aria-hidden="true" />
        </button>
      )}
    </aside>
  );
}
