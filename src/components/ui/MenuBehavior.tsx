import { onCleanup, onMount } from "@krate/runtime";
import { dismissOutside, nameMenus, returnFocus } from "../../lib/menus";

const MENUS = ".docs-menu";

export default function MenuBehavior() {
  onMount(() => {
    nameMenus(MENUS);
    onCleanup(dismissOutside(MENUS));
    onCleanup(returnFocus());
  });

  return <span hidden />;
}
