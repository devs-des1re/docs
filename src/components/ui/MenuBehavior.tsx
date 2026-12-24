import { onCleanup, onMount } from "@krate/runtime";
import {
  dismissOutside,
  nameButtons,
  nameMenus,
  returnFocus,
} from "../../lib/menus";

const MENUS = ".docs-menu";
const CLOSE = ".docs-drawer-close";

export default function MenuBehavior() {
  onMount(() => {
    nameMenus(MENUS);
    nameButtons(CLOSE);
    onCleanup(dismissOutside(MENUS));
    onCleanup(returnFocus());
  });

  return <span hidden />;
}
