import { Popover } from "@krate/components";
import { onCleanup, onMount } from "@krate/runtime";
import { dismissOutside } from "../../lib/dismiss";
import type { LayoutProps } from "../../types";
import SwitcherLinks from "../ui/SwitcherLinks";

type SwitchersProps = {
  i18n?: LayoutProps["i18n"];
};

function VersionSwitcher({ i18n }: SwitchersProps) {
  const items = i18n?.versions || [];
  if (items.length < 2) return null;

  const label = items.find((item) => item.code === i18n?.version)?.label;

  return (
    <Popover id="docs-version" class="docs-switcher" label="Version">
      <Popover.Trigger class="docs-switcher-trigger" value="version">
        <span class="docs-hidden">Version</span>
        <span>{label || i18n?.version}</span>
        <Icon name="mingcute:down-line" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Content class="docs-switcher-panel" value="version">
        <SwitcherLinks items={items} current={i18n?.version} />
      </Popover.Content>
    </Popover>
  );
}

function LanguageSwitcher({ i18n }: SwitchersProps) {
  const items = i18n?.locales || [];
  if (items.length < 2) return null;

  return (
    <Popover id="docs-language" class="docs-switcher" label="Language">
      <Popover.Trigger class="docs-icon-button" value="language">
        <span class="docs-hidden">Language</span>
        <Icon name="mingcute:translate-2-line" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Content class="docs-switcher-panel" value="language">
        <SwitcherLinks items={items} current={i18n?.locale} languages />
      </Popover.Content>
    </Popover>
  );
}

export function Switchers({ i18n }: SwitchersProps) {
  onMount(() => {
    onCleanup(dismissOutside(["#docs-version", "#docs-language"]));
  });

  return (
    <>
      <VersionSwitcher i18n={i18n} />
      <LanguageSwitcher i18n={i18n} />
    </>
  );
}

export function DrawerSwitchers({ i18n }: SwitchersProps) {
  const versions = i18n?.versions || [];
  const locales = i18n?.locales || [];
  if (versions.length < 2 && locales.length < 2) return null;

  return (
    <div class="docs-drawer-switchers">
      {versions.length > 1 && (
        <nav aria-label="Version">
          <p class="docs-switcher-label">Version</p>
          <SwitcherLinks items={versions} current={i18n?.version} />
        </nav>
      )}
      {locales.length > 1 && (
        <nav aria-label="Language">
          <p class="docs-switcher-label">Language</p>
          <SwitcherLinks items={locales} current={i18n?.locale} languages />
        </nav>
      )}
    </div>
  );
}
