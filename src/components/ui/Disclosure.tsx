type DisclosureProps = {
  label: string;
  value?: string;
  children?: unknown;
};

export default function Disclosure(props: DisclosureProps) {
  return (
    <div class="docs-disclosure">
      <details>
        <summary>
          <span>{props.label}</span>
          {props.value && (
            <span class="docs-disclosure-value">{props.value}</span>
          )}
          <Icon name="mingcute:down-line" aria-hidden="true" />
        </summary>
      </details>
      <div class="docs-disclosure-body">
        <div>{props.children}</div>
      </div>
    </div>
  );
}
