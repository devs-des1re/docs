import { onCleanup, onMount } from "@krate/runtime";
import { dismissOutside, nameMenus } from "../../lib/menus";

const MENUS = ".docs-menu";

export default function MenuBehavior() {
  onMount(() => {
    nameMenus(MENUS);
    onCleanup(dismissOutside(MENUS));
  });

  return <span hidden />;
}
