import { createSignal } from "@krate/runtime";
import { toMarkdown } from "../../lib/to-markdown";

const PARTS = ".docs-title, .docs-description, .docs-content";
const RESET_MS = 2000;

type CopyPageProps = {
  label: string;
  copied: string;
  failed: string;
};

export default function CopyPage(props: CopyPageProps) {
  const [label, setLabel] = createSignal(props.label);

  const copy = async () => {
    const markdown = [...document.querySelectorAll(PARTS)]
      .map((part) => {
        const root = document.createElement("div");
        root.append(part.cloneNode(true));
        return toMarkdown(root);
      })
      .filter(Boolean)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(markdown + "\n");
      setLabel(props.copied);
    } catch {
      setLabel(props.failed);
    }
    setTimeout(() => setLabel(props.label), RESET_MS);
  };

  return (
    <button class="docs-text-button" type="button" onClick={copy}>
      <Icon name="mingcute:copy-2-line" aria-hidden="true" />
      <span aria-live="polite">{label()}</span>
    </button>
  );
}
