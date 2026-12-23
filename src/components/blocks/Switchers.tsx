import { Popover } from "@krate/components";
import type { Labels, LayoutProps } from "../../types";
import MenuLinks from "../ui/MenuLinks";

type SwitchersProps = {
  i18n?: LayoutProps["i18n"];
  labels: Labels;
};

function VersionSwitcher({ i18n, labels }: SwitchersProps) {
  const items = i18n?.versions || [];
  if (items.length < 2) return null;

  const label = items.find((item) => item.code === i18n?.version)?.label;

  return (
    <Popover id="docs-version" class="docs-menu" label={labels.version}>
      <Popover.Trigger class="docs-menu-trigger" value="version">
        <span class="docs-hidden">{labels.version}</span>
        <span>{label || i18n?.version}</span>
        <Icon name="mingcute:down-line" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Content class="docs-menu-panel" value="version">
        <MenuLinks items={items} current={i18n?.version} />
      </Popover.Content>
    </Popover>
  );
}

function LanguageSwitcher({ i18n, labels }: SwitchersProps) {
  const items = i18n?.locales || [];
  if (items.length < 2) return null;

  return (
    <Popover id="docs-language" class="docs-menu" label={labels.language}>
      <Popover.Trigger class="docs-icon-button" value="language">
        <span class="docs-hidden">{labels.language}</span>
        <Icon name="mingcute:translate-2-line" aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Content class="docs-menu-panel" value="language">
        <MenuLinks items={items} current={i18n?.locale} languages />
      </Popover.Content>
    </Popover>
  );
}

export function Switchers({ i18n, labels }: SwitchersProps) {
  return (
    <>
      <VersionSwitcher i18n={i18n} labels={labels} />
      <LanguageSwitcher i18n={i18n} labels={labels} />
    </>
  );
}

export function DrawerSwitchers({ i18n, labels }: SwitchersProps) {
  const versions = i18n?.versions || [];
  const locales = i18n?.locales || [];
  if (versions.length < 2 && locales.length < 2) return null;

  return (
    <div class="docs-drawer-switchers">
      {versions.length > 1 && (
        <nav aria-label={labels.version}>
          <p class="docs-menu-label">{labels.version}</p>
          <MenuLinks items={versions} current={i18n?.version} />
        </nav>
      )}
      {locales.length > 1 && (
        <nav aria-label={labels.language}>
          <p class="docs-menu-label">{labels.language}</p>
          <MenuLinks items={locales} current={i18n?.locale} languages />
        </nav>
      )}
    </div>
  );
}
