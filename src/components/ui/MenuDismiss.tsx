import { onCleanup, onMount } from "@krate/runtime";
import { dismissOutside } from "../../lib/dismiss";

export default function MenuDismiss() {
  onMount(() => {
    onCleanup(dismissOutside(".docs-menu"));
  });

  return <span hidden />;
}
