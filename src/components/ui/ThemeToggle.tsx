import { onMount } from "@krate/runtime";
import {
  type ColorMode,
  toggleColorMode,
  watchColorMode,
} from "../../lib/color-mode";

type ThemeToggleProps = {
  storageKey: string;
  defaultMode: ColorMode;
  lightLabel: string;
  darkLabel: string;
};

export default function ThemeToggle(props: ThemeToggleProps) {
  onMount(() => watchColorMode(props.storageKey, props.defaultMode));

  return (
    <button
      class="docs-icon-button docs-theme-toggle"
      type="button"
      aria-label={props.darkLabel}
      data-light-label={props.lightLabel}
      data-dark-label={props.darkLabel}
      onClick={() => toggleColorMode(props.storageKey)}
    >
      <Icon name="mingcute:sun-fill" aria-hidden="true" />
      <Icon name="mingcute:moon-fill" aria-hidden="true" />
    </button>
  );
}
