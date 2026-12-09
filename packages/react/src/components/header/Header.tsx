import {
  HEADER_DEFAULT_BREADCRUMBS_ARIA_LABEL,
  HEADER_DEFAULT_NAV_ARIA_LABEL,
  HeaderIconButtonConfig,
  HeaderProps as CoreHeaderProps,
} from "@design-system-rte/core";
import { appendExternalLinkHint } from "@design-system-rte/core/components/link/link.constants";
import { forwardRef } from "react";

import { useNavigationLinkComponent } from "../../provider/NavigationContext";
import Avatar from "../avatar/Avatar";
import Breadcrumbs from "../breadcrumbs/Breadcrumbs";
import Button from "../button/Button";
import Divider from "../divider/Divider";
import { RegularIconIdKey, TogglableIconIdKey } from "../icon/Icon";
import IconButton from "../iconButton/IconButton";
import Searchbar from "../searchbar/Searchbar";

import styles from "./Header.module.scss";
import HeaderMobile from "./headerMobile/HeaderMobile";
import { useBreakpoints } from "./hooks/useBreakpoints";
import useHeaderScrollBehavior from "./hooks/useScrollBehavior";

interface HeaderProps extends CoreHeaderProps, Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  iconButtons?: HeaderIconButtonConfig<RegularIconIdKey | TogglableIconIdKey>[];
  leftSectionContent?: React.ReactNode;
  rightSectionContent?: React.ReactNode;
  mobileMenuContent?: React.ReactNode;
  mobileMenuIconProps?: HeaderIconButtonConfig<RegularIconIdKey | TogglableIconIdKey>;
  searchbarProps?: React.ComponentProps<typeof Searchbar>;
}

const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      logoSrc,
      applicationName,
      versionNumber,
      leftSectionContent,
      hasLeftSection = true,
      hasRightSection = true,
      appearance = "brand",
      compactSpacing = false,
      rightSectionContent,
      hasDivider = false,
      subHeaderConfig,
      hasSearchbar = true,
      searchbarProps,
      actionButton,
      iconButtons,
      navigationAriaLabel = HEADER_DEFAULT_NAV_ARIA_LABEL,
      navigationItems = [],
      hasAvatar = true,
      avatarProps,
      isSticky = false,
      showAtScrollUp = false,
      homeLink = "/",
      mobileSearchButtonAriaLabel = "Rechercher",
      onSearchActiveChange,
      mobileMenuContent,
      onMobileMenuClick,
      isMobileMenuOpen = false,
      mobileMenuItems,
      onMobileMenuClose,
      mobileMenuIconProps,
      onActionButtonClick,
      onIconButtonClick,
    }: HeaderProps,
    ref,
  ) => {
    const { isMobile } = useBreakpoints();

    const hasIconButtons = iconButtons && iconButtons.length > 0;

    const hasMiddleSection = navigationItems && navigationItems.length > 0;

    const { isVisible } = useHeaderScrollBehavior({ isSticky, showAtScrollUp });

    const shouldDisplayVersionNumber = !compactSpacing && versionNumber;

    const LinkComponent = useNavigationLinkComponent();

    return (
      <header
        ref={ref}
        role="banner"
        className={styles["rte-header"]}
        data-compact={compactSpacing}
        data-appearance={appearance}
        data-sticky={isSticky}
        data-visible={isVisible}
      >
        <div className={styles["rte-header-main"]} data-compact={compactSpacing}>
          {isMobile ? (
            <HeaderMobile
              logoSrc={logoSrc}
              applicationName={applicationName}
              hasLeftSection={hasLeftSection}
              leftSectionContent={leftSectionContent}
              compactSpacing={compactSpacing}
              appearance={appearance}
              mobileSearchButtonAriaLabel={mobileSearchButtonAriaLabel}
              onSearchActiveChange={onSearchActiveChange}
              mobileMenuContent={mobileMenuContent}
              onMobileMenuClick={onMobileMenuClick}
              isMobileMenuOpen={isMobileMenuOpen}
              mobileMenuItems={mobileMenuItems}
              onMobileMenuClose={onMobileMenuClose}
              mobileMenuIconProps={mobileMenuIconProps}
              hasSearchbar={hasSearchbar}
            />
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                alignSelf: "stretch",
              }}
            >
              <div className={styles["rte-header-left"]}>
                {hasLeftSection ? (
                  leftSectionContent || (
                    <>
                      <LinkComponent href={homeLink} className={styles["rte-header-home"]}>
                        {logoSrc && <img src={logoSrc} alt="Logo" className={styles["rte-header-logo"]} />}
                        {applicationName && <span className={styles["rte-header-app-name"]}>{applicationName}</span>}
                      </LinkComponent>
                      {shouldDisplayVersionNumber && (
                        <div className={styles["rte-header-version"]}>
                          <span>{versionNumber}</span>
                        </div>
                      )}
                    </>
                  )
                ) : (
                  <></>
                )}
              </div>
              {hasMiddleSection && (
                <div className={styles["rte-header-middle"]}>
                  <div className={styles["rte-header-nav"]} aria-label={navigationAriaLabel}>
                    <ul className={styles["rte-header-nav-list"]}>
                      {navigationItems.map((item, index) => (
                        <li key={index} className={styles["rte-header-nav-item"]} data-disabled={item.disabled}>
                          {item.externalLink ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={appendExternalLinkHint(item.ariaLabel || item.label)}
                              className={styles["rte-header-nav-link"]}
                              aria-disabled={item.disabled}
                              aria-current={item.active ? "page" : undefined}
                              tabIndex={item.disabled ? -1 : 0}
                              data-active={item.active}
                              data-disabled={item.disabled}
                            >
                              {item.label}
                            </a>
                          ) : (
                            <LinkComponent
                              href={item.href}
                              aria-label={item.ariaLabel || item.label}
                              className={styles["rte-header-nav-link"]}
                              aria-disabled={item.disabled}
                              aria-current={item.active ? "page" : undefined}
                              tabIndex={item.disabled ? -1 : 0}
                              data-active={item.active}
                              data-disabled={item.disabled}
                            >
                              {item.label}
                            </LinkComponent>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
              {hasRightSection && (
                <div className={styles["rte-header-right"]}>
                  <div>
                    {hasSearchbar && (
                      <Searchbar
                        {...searchbarProps}
                        appearance={appearance === "brand" ? "primary" : "secondary"}
                        compactSpacing={compactSpacing}
                      />
                    )}
                  </div>
                  {actionButton && (
                    <Button
                      type="button"
                      label={actionButton.label}
                      icon={actionButton.iconName}
                      disabled={actionButton.disabled}
                      size={compactSpacing ? "s" : "m"}
                      appearance={appearance}
                      hierarchy={appearance === "brand" ? "primary" : "transparent"}
                      onClick={onActionButtonClick}
                    />
                  )}
                  {hasIconButtons && (
                    <div className={styles["rte-header-icon-buttons"]}>
                      {iconButtons.map((iconButton, index) => (
                        <div key={index} className={styles["rte-header-icon-button-wrapper"]}>
                          <IconButton
                            name={iconButton.iconName}
                            aria-label={iconButton.ariaLabel}
                            disabled={iconButton.disabled}
                            size={compactSpacing ? "m" : "l"}
                            appearance={appearance}
                            hierarchy={appearance === "brand" ? "text" : "transparent"}
                            badgeCount={iconButton.badge?.count}
                            badgeContent={iconButton.badge?.content}
                            badgeIcon={iconButton.badge?.icon}
                            badgeType={iconButton.badge?.badgeType}
                            onClick={() => onIconButtonClick?.(iconButton.iconName)}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {hasAvatar && avatarProps && (
                    <Avatar
                      size={compactSpacing ? 24 : 32}
                      imgSrc={avatarProps.imgSrc}
                      alt={avatarProps.alt}
                      initials={avatarProps.initials}
                      onClick={avatarProps.onClick}
                      colorType={avatarProps.colorType}
                      layout={avatarProps.layout}
                      status={avatarProps.status}
                      type={avatarProps.type ?? "user"}
                      decorativeColor={avatarProps.decorativeColor}
                    />
                  )}
                  {rightSectionContent}
                </div>
              )}
            </div>
          )}
        </div>
        {hasDivider && <Divider />}

        {subHeaderConfig && (
          <div className={styles["rte-header-subheader"]} data-is-compact={compactSpacing}>
            <nav
              className={styles["rte-header-breadcrumbs"]}
              aria-label={subHeaderConfig?.ariaLabel || HEADER_DEFAULT_BREADCRUMBS_ARIA_LABEL}
            >
              <Breadcrumbs
                items={subHeaderConfig?.items || []}
                aria-label={subHeaderConfig?.ariaLabel || HEADER_DEFAULT_BREADCRUMBS_ARIA_LABEL}
              />
            </nav>
          </div>
        )}
      </header>
    );
  },
);

export default Header;
