import {
  DRAWER_PADDING,
  DRAWER_TRANSITION_DURATION,
  shouldUseDrawerDefaultFooter,
  shouldUseDrawerDefaultHeader,
} from "@design-system-rte/core";
import { DrawerProps as coreDrawerProps } from "@design-system-rte/core/components/drawer/drawer.interface";
import {
  computeTransform,
  getDrawerAriaAttributes,
  validateDrawerBeforeOpen,
  type DrawerValidationInput,
} from "@design-system-rte/core/components/drawer/drawer.utils";
import { RefObject, useEffect, useRef, useState } from "react";

import Backdrop from "../../abstract/backdrop/Backdrop";
import BaseFooter from "../../abstract/baseFooter/BaseFooter";
import BaseHeader from "../../abstract/baseHeader/BaseHeader";
import useAnimatedMount from "../../hooks/useAnimatedMount";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useKeydownEscape } from "../../hooks/useKeydownEscape";
import Button from "../button/Button";
import Divider from "../divider/Divider";
import IconButton from "../iconButton/IconButton";
import useFreezeNavigation from "../modal/hooks/useFreezeNavigation";
import { Overlay } from "../overlay/Overlay";

import styles from "./Drawer.module.scss";

interface DrawerProps extends coreDrawerProps, Omit<React.HTMLAttributes<HTMLDivElement>, "id" | "content"> {
  header?: React.ReactNode | React.ReactNode[];
  footer?: React.ReactNode | React.ReactNode[];
  content?: React.ReactNode | React.ReactNode[];
  children?: React.ReactNode | React.ReactNode[];
  width?: string;
}

const PADDING = 4;

const Header = ({
  isCollapsible,
  iconToggleCloseContainerRef,
  isOpen,
  isAnimating,
  handleOnClickToggle,
  shouldDisplayDefaultHeader,
  showHeader,
  id,
  title,
  icon,
  iconAppearance,
  onClose,
  isClosable,
  header,
  drawerLeftPosition,
}: {
  isCollapsible: boolean;
  iconToggleCloseContainerRef: RefObject<HTMLButtonElement>;
  isOpen: boolean;
  isAnimating: boolean;
  handleOnClickToggle: () => void;
  shouldDisplayDefaultHeader: boolean;
  showHeader: boolean;
  id: string;
  title?: string;
  icon?: string;
  iconAppearance?: "outlined" | "filled";
  onClose: () => void;
  isClosable: boolean;
  header?: React.ReactNode | React.ReactNode[];
  drawerLeftPosition: number;
}) => (
  <>
    {isCollapsible && (
      <IconButton
        ref={iconToggleCloseContainerRef}
        className={styles["drawer-toggle"]}
        style={{
          transition: "none",
          transform: computeTransform(isAnimating, drawerLeftPosition, PADDING),
        }}
        name={isOpen ? "right-panel-close" : "right-panel-open"}
        size="l"
        hierarchy="primary"
        onClick={handleOnClickToggle}
        aria-label={`Close drawer ${id}`}
      />
    )}
    {showHeader &&
      (shouldDisplayDefaultHeader ? (
        <BaseHeader
          id={id}
          title={title!}
          icon={icon}
          iconAppearance={iconAppearance}
          onClose={onClose}
          isClosable={isClosable}
          titleElementId={`${id}-drawer-title`}
        />
      ) : (
        <>{header}</>
      ))}
  </>
);

const Content = ({
  content,
  fixedHeader,
}: {
  content?: React.ReactNode | React.ReactNode[];
  fixedHeader?: boolean;
}) => (
  <div className={styles["drawer-content"]} data-fixed-header={fixedHeader} tabIndex={-1}>
    {content}
  </div>
);

const HeaderWithContent = ({
  fixedHeader,
  id,
  title,
  icon,
  iconAppearance,
  isCollapsible,
  iconToggleCloseContainerRef,
  isOpen,
  isAnimating,
  handleOnClickToggle,
  shouldDisplayDefaultHeader,
  showHeader,
  onClose,
  isClosable,
  header,
  drawerLeftPosition,
  content,
}: {
  fixedHeader?: boolean;
  id: string;
  title?: string;
  icon?: string;
  iconAppearance?: "outlined" | "filled";
  isCollapsible: boolean;
  iconToggleCloseContainerRef: RefObject<HTMLButtonElement>;
  isOpen: boolean;
  isAnimating: boolean;
  handleOnClickToggle: () => void;
  shouldDisplayDefaultHeader: boolean;
  showHeader: boolean;
  onClose: () => void;
  isClosable: boolean;
  header?: React.ReactNode | React.ReactNode[];
  drawerLeftPosition: number;
  content?: React.ReactNode | React.ReactNode[];
}) => {
  const headerProps = {
    id,
    title,
    icon,
    iconAppearance,
    isCollapsible,
    iconToggleCloseContainerRef,
    isOpen,
    isAnimating,
    handleOnClickToggle,
    shouldDisplayDefaultHeader: !!shouldDisplayDefaultHeader,
    showHeader,
    onClose,
    isClosable,
    header,
    drawerLeftPosition,
  };

  return fixedHeader ? (
    <>
      <Header {...headerProps} />
      <Content content={content} fixedHeader={fixedHeader} />
    </>
  ) : (
    <div className={styles["drawer-header-content"]}>
      <Header {...headerProps} />
      <Content content={content} />
    </div>
  );
};

const Footer = ({
  fixedHeader,
  shouldDisplayDefaultFooter,
  primaryButtonLabel,
  secondaryButtonLabel,
  footer,
  onClickPrimaryButton,
  onClickSecondaryButton,
  showFooter,
}: {
  fixedHeader?: boolean;
  shouldDisplayDefaultFooter: boolean;
  primaryButtonLabel?: string;
  secondaryButtonLabel?: string;
  footer?: React.ReactNode | React.ReactNode[];
  onClickPrimaryButton?: () => void;
  onClickSecondaryButton?: () => void;
  showFooter: boolean;
}) => {
  if (!showFooter) {
    return null;
  }

  return (
    <div className={styles["drawer-footer"]} data-fixed-header={fixedHeader}>
      {shouldDisplayDefaultFooter ? (
        <BaseFooter
          primaryButton={<Button label={primaryButtonLabel!} hierarchy="primary" onClick={onClickPrimaryButton} />}
          secondaryButton={
            secondaryButtonLabel ? (
              <Button label={secondaryButtonLabel} hierarchy="secondary" onClick={onClickSecondaryButton} />
            ) : undefined
          }
        />
      ) : (
        footer && <>{footer}</>
      )}
    </div>
  );
};

const buildDrawerValidationInput = ({
  header,
  title,
  footer,
  primaryButtonLabel,
  position = "modal",
  children,
  content,
  showHeader = true,
  showFooter = true,
  ariaLabel,
}: DrawerProps): DrawerValidationInput => ({
  hasCustomHeader: !!header,
  hasTitle: !!title,
  hasCustomFooter: !!footer,
  hasPrimaryButtonLabel: !!primaryButtonLabel,
  position,
  hasMainContent: !!children,
  hasDrawerContent: content == null ? false : true,
  showHeader,
  showFooter,
  hasAriaLabel: !!ariaLabel?.trim(),
});

const DrawerMounted = ({
  id,
  title,
  icon,
  iconAppearance,
  isOpen,
  onClose,
  onClickToggle,
  closeOnOverlayClick = false,
  primaryButtonLabel,
  secondaryButtonLabel,
  isCollapsible = false,
  content,
  header,
  footer,
  position = "modal",
  width,
  children,
  fixedHeader,
  showHeader = true,
  showFooter = true,
  closeOnEscape = false,
  isClosable = true,
  ariaLabel,
  onClickPrimaryButton,
  onClickSecondaryButton,
  ...props
}: DrawerProps) => {
  const { shouldRender, isAnimating } = useAnimatedMount(isOpen, DRAWER_TRANSITION_DURATION);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const [modalPanelReady, setModalPanelReady] = useState(false);

  useEffect(() => {
    if (!shouldRender) {
      setModalPanelReady(false);
    }
  }, [shouldRender]);

  const assignDrawerPanelRef = useRef((node: HTMLDivElement | null) => {
    drawerRef.current = node;
    setModalPanelReady(node !== null);
  }).current;
  const iconToggleOpenContainerRef = useRef<HTMLButtonElement | null>(null);
  const iconToggleCloseContainerRef = useRef<HTMLButtonElement | null>(null);

  const drawerLeftPosition = drawerRef.current?.clientWidth || 0;

  useKeydownEscape(closeOnEscape ? onClose : () => {});
  useFocusTrap(drawerRef.current!, shouldRender && position === "modal");
  useFreezeNavigation(position === "modal" && isOpen);

  const shouldDisplayDefaultHeader = shouldUseDrawerDefaultHeader(header, title);
  const shouldDisplayDefaultFooter = shouldUseDrawerDefaultFooter(footer, primaryButtonLabel);

  const computeTransform = (padding: number = 0) => {
    return isAnimating ? `translateX(-${drawerLeftPosition + padding}px)` : "none";
  };

  const handleOnClickToggle = () => {
    if (isOpen && iconToggleOpenContainerRef.current) {
      iconToggleOpenContainerRef.current.focus();
    }
    if (!isOpen && iconToggleCloseContainerRef.current) {
      iconToggleCloseContainerRef.current.focus();
    }
    onClickToggle();
  };

  const drawerAriaAttributes = getDrawerAriaAttributes({
    id,
    showHeader,
    hasCustomHeader: !!header,
    hasTitle: !!title,
    ariaLabel,
  });

  const headerWithContentProps = {
    fixedHeader,
    id,
    title,
    icon,
    iconAppearance,
    isCollapsible,
    iconToggleCloseContainerRef,
    isOpen,
    isAnimating,
    handleOnClickToggle,
    shouldDisplayDefaultHeader: !!shouldDisplayDefaultHeader,
    showHeader,
    onClose,
    isClosable,
    header,
    drawerLeftPosition,
    content,
  };

  const footerProps = {
    fixedHeader,
    shouldDisplayDefaultFooter: !!shouldDisplayDefaultFooter,
    primaryButtonLabel,
    secondaryButtonLabel,
    footer,
    onClickPrimaryButton,
    onClickSecondaryButton,
    showFooter,
  };

  return (
    <>
      {position === "responsive" ? (
        <>
          <div className={styles["drawer-responsive-container"]}>
            {isCollapsible && (
              <IconButton
                className={styles["drawer-toggle"]}
                style={{
                  position: "absolute",
                  top: 24,
                  right: 4,
                  transition: "transform 240ms ease-out",
                  opacity: isAnimating ? 0 : 1,
                  transform: computeTransform(DRAWER_PADDING),
                }}
                name="right-panel-open"
                size="l"
                hierarchy="primary"
                onClick={handleOnClickToggle}
                aria-label={`Close drawer ${id}`}
              />
            )}
            <Divider
              orientation="vertical"
              style={{
                position: "absolute",
                right: "0px",
                transition: "transform 240ms ease-out",
                visibility: isAnimating ? "visible" : "hidden",
                transform: computeTransform(),
              }}
            />
            <div
              className={styles["drawer-children"]}
              data-open={isAnimating}
              style={{
                marginRight: isAnimating ? width : 0,
              }}
            >
              {children}
            </div>
            <div
              className={styles["drawer"]}
              ref={drawerRef}
              data-open={isAnimating}
              role="region"
              aria-labelledby={drawerAriaAttributes.ariaLabelledby}
              aria-label={drawerAriaAttributes.ariaLabel}
              data-position={position}
              data-fixed-header={fixedHeader}
              style={{
                width,
                transform: isAnimating ? `none` : `translateX(${width || "100%"})`,
                visibility: isAnimating ? "visible" : "hidden",
              }}
              {...props}
            >
              <HeaderWithContent {...headerWithContentProps} />
              <Footer {...footerProps} />
            </div>
          </div>
        </>
      ) : (
        <>
          {isCollapsible && (
            <IconButton
              ref={iconToggleOpenContainerRef}
              className={styles["drawer-toggle"]}
              style={{
                position: "absolute",
                top: 24,
                right: 4,
                opacity: isAnimating ? 0 : 1,
              }}
              name={"right-panel-open"}
              size="l"
              hierarchy="primary"
              onClick={handleOnClickToggle}
              aria-label={`Close drawer ${id}`}
            />
          )}
          {shouldRender && (
            <Overlay hasBackdrop={modalPanelReady}>
              <Backdrop isAnimating={isAnimating} onClick={closeOnOverlayClick ? onClose : undefined} />
              <div
                ref={assignDrawerPanelRef}
                className={styles["drawer"]}
                data-open={isAnimating}
                data-fixed-header={fixedHeader}
                data-position={position}
                role="dialog"
                aria-modal="true"
                aria-labelledby={drawerAriaAttributes.ariaLabelledby}
                aria-label={drawerAriaAttributes.ariaLabel}
                style={{
                  width,
                }}
                {...props}
              >
                <HeaderWithContent {...headerWithContentProps} />
                <Footer {...footerProps} />
              </div>
            </Overlay>
          )}
        </>
      )}
    </>
  );
};

const Drawer = (props: DrawerProps) => {
  if (props.isOpen && !validateDrawerBeforeOpen(buildDrawerValidationInput(props))) {
    return null;
  }
  return <DrawerMounted {...props} />;
};

export default Drawer;
