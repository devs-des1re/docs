import { onCleanup, onMount } from "@krate/runtime";
import { watchScrollers } from "../../lib/scroll-focus";

export default function ScrollFocus() {
  onMount(() => {
    onCleanup(watchScrollers(".docs-content pre, .docs-content .table-wrap"));
  });

  return <span hidden />;
}
