import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import { DropdownItemProps as CoreDropdownItemProps } from "@design-system-rte/core/components/dropdown/dropdown.interface";
import { DropdownManager } from "@design-system-rte/core/components/dropdown/DropdownManager";
import {
  ARROW_DOWN_KEY,
  ARROW_UP_KEY,
  ENTER_KEY,
  ESCAPE_KEY,
  SPACE_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { useContext } from "react";

import { useActiveKeyboard } from "../../../hooks/useActiveKeyboard";
import Badge from "../../badge/Badge";
import Checkbox from "../../checkbox/Checkbox";
import Divider from "../../divider/Divider";
import Icon from "../../icon/Icon";
import Link from "../../link/Link";
import { DropdownParentContext } from "../context/DropdownContext";
import Dropdown from "../Dropdown";
import { focusDropdownFirstElement, focusParentDropdownFirstElement } from "../DropdownUtils";
import { useDropdownState } from "../hooks/useDropdownState";

import styles from "./DropdownItem.module.scss";

interface DropdownItemProps extends Omit<CoreDropdownItemProps, "onClick">, React.HTMLAttributes<HTMLLIElement> {
  onClick?: (event: React.MouseEvent<HTMLLIElement> | React.KeyboardEvent<HTMLLIElement>) => void;
}

const DropdownItem = ({
  label,
  href,
  externalLink,
  leftIcon,
  trailingText,
  disabled,
  hasSeparator,
  hasIndent,
  children,
  badgeCount,
  badgeContent,
  badgeIcon,
  badgeType,
  badgeSize,
  showBadge,
  isSelected,
  isIndeterminate,
  onClick,
  hasCheckbox,
  isCritical,
  ...props
}: DropdownItemProps) => {
  const { dropdownId, autoClose, closeRoot } = useContext(DropdownParentContext) || {};
  const childDropdownId = `${dropdownId}-${label && label.replace(/\s+/g, "")}`;
  const { isOpen, open } = useDropdownState(childDropdownId);

  const handleMouseOver = () => {
    if (!dropdownId) return;
    DropdownManager.closeSubMenus(dropdownId);
    open();
  };

  const handleOnFocus = () => {
    if (!dropdownId) return;
    DropdownManager.closeSubMenus(dropdownId);
  };

  if (hasIndent && leftIcon) {
    console.warn(
      `DropdownItem: 'hasIndent' prop is ignored when 'leftIcon' is provided : displaying icon '${leftIcon}' for dropdownitem with label '${label}' without indentation.`,
    );
  }

  const isInsideLink = (target: EventTarget) => target instanceof Element && target.closest("a") !== null;

  const handleOnClick = (event: React.MouseEvent<HTMLLIElement> | React.KeyboardEvent<HTMLLIElement>) => {
    event.stopPropagation();
    if (disabled || !href) {
      event.preventDefault();
    }
    if (disabled) return;
    if (href && !isInsideLink(event.target)) {
      handleOnClickLink(event);
      return;
    }
    onClick?.(event);
    if (autoClose && closeRoot) {
      closeRoot();
    }
  };

  const handleOnClickLink = (event: React.MouseEvent<HTMLLIElement> | React.KeyboardEvent<HTMLLIElement>) => {
    const linkElement = event.currentTarget.querySelector("a");
    if (linkElement) {
      linkElement.click();
    }
  };

  const handleNonLinkKeyDown = (event: React.KeyboardEvent<HTMLLIElement>) => {
    if (disabled) return;
    if (onClick) {
      handleOnClick(event as unknown as React.KeyboardEvent<HTMLLIElement>);
    }
    if (children) {
      open();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLLIElement>) => {
    if ([SPACE_KEY, ENTER_KEY].includes(event.key)) {
      if (href) {
        handleOnClickLink(event);
      } else {
        handleNonLinkKeyDown(event);
      }
    }
  };

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (disabled) return;
    if (onClick) {
      onClick(event as unknown as React.MouseEvent<HTMLLIElement>);
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLLIElement>) => {
    e.preventDefault();
    if (e.key === TAB_KEY) {
      if (isOpen) {
        focusDropdownFirstElement(childDropdownId);
      }
      if (e.shiftKey) {
        if (dropdownId) {
          focusParentDropdownFirstElement(dropdownId);
        }
      }
    }
  };

  const { onKeyUp, onFocus, onKeyDown } = useActiveKeyboard<HTMLLIElement>(
    { onKeyUp: handleKeyUp, onFocus: handleOnFocus, onKeyDown: handleKeyDown },
    {
      interactiveKeyCodes: [SPACE_KEY, ENTER_KEY, TAB_KEY, ARROW_DOWN_KEY, ARROW_UP_KEY, ESCAPE_KEY],
    },
  );

  if (children) {
    return (
      <Dropdown
        hasParent
        dropdownId={childDropdownId}
        isOpen={isOpen}
        trigger={
          <>
            <li
              className={styles["dropdown-item"]}
              data-active={isOpen}
              data-disabled={disabled}
              data-critical={isCritical}
              role="menuitem"
              aria-haspopup={!!children}
              aria-expanded={!!children && isOpen}
              onMouseOver={handleMouseOver}
              onKeyUp={onKeyUp}
              onKeyDown={onKeyDown}
              onFocus={onFocus}
              tabIndex={0}
            >
              {hasIndent && <span style={{ width: "20px" }} />}
              {leftIcon && (
                <Icon
                  name={leftIcon}
                  className={styles["dropdown-item-icon"]}
                  appearance={isOpen ? "filled" : "outlined"}
                />
              )}
              {href ? (
                <Link
                  href={href}
                  externalLink={externalLink}
                  label={label || ""}
                  className={styles["dropdown-item-link"]}
                  style={{ textDecoration: "none", color: "inherit" }}
                />
              ) : (
                <span style={{ flex: "2" }}>{label}</span>
              )}
              <Icon name="arrow-chevron-right" className={styles["dropdown-item-icon"]} />
            </li>
            {hasSeparator && (
              <div className={styles["dropdown-divider"]}>
                <Divider />
              </div>
            )}
          </>
        }
      >
        {children}
      </Dropdown>
    );
  }
  return (
    <>
      <li
        className={styles["dropdown-item"]}
        data-disabled={disabled}
        data-active={isSelected}
        data-critical={isCritical}
        role="menuitem"
        onClick={handleOnClick}
        onMouseOver={handleMouseOver}
        onKeyUp={onKeyUp}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        tabIndex={0}
        {...props}
      >
        {hasCheckbox && (
          <Checkbox
            id={dropdownId + ":" + label}
            labelText=""
            aria-label={label || ""}
            checked={isSelected}
            indeterminate={isIndeterminate}
            onChange={handleOnChange}
          />
        )}
        {hasIndent && !leftIcon && <span style={{ width: "20px" }} />}
        {leftIcon && <Icon name={leftIcon} className={styles["dropdown-item-icon"]} />}
        {href ? (
          <Link
            href={href}
            externalLink={externalLink}
            label={label || ""}
            className={styles["dropdown-item-link"]}
            style={{ textDecoration: "none", color: "inherit" }}
          />
        ) : (
          <span style={{ flex: "2" }}>{label}</span>
        )}
        {trailingText && <div>{trailingText}</div>}
        {shouldDisplayBadge({ showBadge: !!showBadge, badgeContent, badgeCount, badgeIcon }) && (
          <Badge count={badgeCount} content={badgeContent} icon={badgeIcon} badgeType={badgeType} size={badgeSize} />
        )}
      </li>
      {hasSeparator && (
        <div className={styles["dropdown-divider"]}>
          <Divider />
        </div>
      )}
    </>
  );
};

export default DropdownItem;
