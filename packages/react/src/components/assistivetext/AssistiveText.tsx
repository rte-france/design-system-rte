import { ASSISTIVE_TEXT_ICON_SIZE } from "@design-system-rte/core/components/assistive-text/assistive-text.constants";
import { AssistiveTextProps } from "@design-system-rte/core/components/assistive-text/assistive-text.interface";
import { getIconNameFromAppearance } from "@design-system-rte/core/components/assistive-text/assistive-text.utils";

import Icon from "../icon/Icon";
import Link from "../link/Link";

import styles from "./AssistiveText.module.scss";

const AssistiveText = ({
  label,
  appearance,
  showIcon,
  href,
  width,
  id,
  isCompact,
  isDisabled = false,
}: AssistiveTextProps) => {
  const icon = getIconNameFromAppearance(appearance);

  return (
    <div
      className={styles["assistive-text"]}
      data-appearance={appearance}
      style={{ width: `${width}px` }}
      data-compact={isCompact}
      data-disabled={isDisabled}
    >
      {showIcon && icon && (
        <Icon
          name={icon}
          appearance="outlined"
          className={styles[`assistive-icon-${appearance}`]}
          size={ASSISTIVE_TEXT_ICON_SIZE}
        />
      )}
      {appearance === "link" ? <Link id={id} label={label} href={href} externalLink /> : <span id={id}>{label}</span>}
    </div>
  );
};

export default AssistiveText;
