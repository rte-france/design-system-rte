import {
  AfterViewInit,
  ComponentRef,
  Directive,
  ElementRef,
  HostListener,
  inject,
  input,
  OnDestroy,
  Renderer2,
  ViewContainerRef,
} from "@angular/core";
import { getAutoPlacement, getCoordinates, Position } from "@design-system-rte/core";
import { TOOLTIP_FADE_OUT_DURATION, TOOLTIP_GAP } from "@design-system-rte/core/components/tooltip/tooltip.constants";
import { getTooltipGap } from "@design-system-rte/core/components/tooltip/tooltip.utils";
import { FOCUSABLE_ELEMENTS_QUERY } from "@design-system-rte/core/constants/dom/dom.constants";
import { hasEllipsisInSubtree } from "@design-system-rte/core/utils/ellipsis.utils";

import { OverlayService } from "../../services/overlay.service";
import { isElementInParentWithOverlay } from "../../utils";

import { TooltipComponent } from "./tooltip.component";

@Directive({
  selector: "[rteTooltip]",
})
export class TooltipDirective implements AfterViewInit, OnDestroy {
  readonly rteTooltip = input.required<string>();
  readonly rteTooltipPosition = input<Position>("auto");
  readonly rteTooltipAlignment = input("center");
  readonly rteTooltipArrow = input(true);
  readonly rteTooltipShouldFocusTrigger = input(true);
  readonly rteTooltipGap = input<number>(TOOLTIP_GAP);
  readonly rteTooltipShowOnEllipsis = input(false);
  readonly rteTooltipPreventOpening = input(false);

  private tooltipRef: ComponentRef<TooltipComponent> | null = null;
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;
  private hostElement: HTMLElement;
  private overlayService: OverlayService;
  private readonly handleViewportChange = () => this.positionTooltip();
  private readonly handleFocusableTriggerFocus = () => this.onFocus();
  private readonly handleFocusableTriggerBlur = () => this.onBlur();

  private elementRef = inject(ElementRef);
  private viewContainerRef = inject(ViewContainerRef);
  private renderer = inject(Renderer2);

  @HostListener("mouseenter")
  onMouseEnter(): void {
    this.showTooltip();
  }

  @HostListener("mouseleave")
  onMouseLeave(): void {
    this.hideTooltip();
  }

  @HostListener("focus")
  onFocus(): void {
    this.showTooltip();
  }

  @HostListener("blur")
  onBlur(): void {
    this.hideTooltip();
  }

  constructor() {
    this.overlayService = inject(OverlayService);
    this.hostElement = this.elementRef.nativeElement;
  }

  ngAfterViewInit() {
    if (!this.rteTooltipShouldFocusTrigger()) {
      this.renderer.setAttribute(this.hostElement, "tabindex", "-1");
      const focusableTrigger = this.hostElement.querySelectorAll(FOCUSABLE_ELEMENTS_QUERY)[0];
      if (focusableTrigger) {
        focusableTrigger.addEventListener("focus", this.handleFocusableTriggerFocus);
        focusableTrigger.addEventListener("blur", this.handleFocusableTriggerBlur);
      }
    } else {
      this.renderer.setAttribute(this.hostElement, "tabindex", "0");
    }
    window.addEventListener("scroll", this.handleViewportChange);
    window.addEventListener("resize", this.handleViewportChange);
  }

  ngOnDestroy() {
    this.clearHideTimeout();
    if (!this.rteTooltipShouldFocusTrigger()) {
      const focusableTrigger = this.hostElement.querySelectorAll(FOCUSABLE_ELEMENTS_QUERY)[0];
      if (focusableTrigger) {
        focusableTrigger.removeEventListener("focus", this.handleFocusableTriggerFocus);
        focusableTrigger.removeEventListener("blur", this.handleFocusableTriggerBlur);
      }
    }
    window.removeEventListener("scroll", this.handleViewportChange);
    window.removeEventListener("resize", this.handleViewportChange);
    this.hideTooltip();
  }

  showTooltip(): void {
    if (this.rteTooltipPreventOpening()) {
      return;
    }

    if (this.rteTooltipShowOnEllipsis() && !hasEllipsisInSubtree(this.hostElement)) {
      return;
    }

    this.clearHideTimeout();

    if (this.tooltipRef) {
      this.tooltipRef.destroy();
    }

    this.tooltipRef = this.overlayService.create(TooltipComponent, this.viewContainerRef);
    this.assignDirectiveToComponent();
  }

  private assignDirectiveToComponent(): void {
    if (this.tooltipRef) {
      const isInParentWithOverlay = isElementInParentWithOverlay(this.hostElement);
      this.tooltipRef.setInput("isInParentWithOverlay", isInParentWithOverlay);
      this.tooltipRef.setInput("label", this.rteTooltip());
      this.tooltipRef.setInput("position", this.getResolvedPosition());
      this.tooltipRef.setInput("alignment", this.rteTooltipAlignment());
      this.tooltipRef.setInput("arrow", this.rteTooltipArrow());

      requestAnimationFrame(() => this.positionTooltip());
    }
  }

  private getTooltipBodyElement(): HTMLElement {
    const hostElement = this.tooltipRef!.location.nativeElement as HTMLElement;
    return hostElement.querySelector<HTMLElement>(".tooltip") ?? hostElement;
  }

  private getResolvedPosition(): Exclude<Position, "auto"> {
    const configuredPosition = this.rteTooltipPosition();

    if (configuredPosition !== "auto") {
      return configuredPosition;
    }

    if (!this.tooltipRef) {
      return "top";
    }

    const tooltipBodyElement = this.getTooltipBodyElement();
    const gap = getTooltipGap(this.rteTooltipArrow(), this.rteTooltipGap());
    return getAutoPlacement(this.hostElement, tooltipBodyElement, "top", gap, true);
  }

  private positionTooltip(): void {
    if (this.tooltipRef) {
      const tooltipElement = this.tooltipRef.location.nativeElement as HTMLElement;
      const tooltipBodyElement = this.getTooltipBodyElement();
      const gap = getTooltipGap(this.rteTooltipArrow(), this.rteTooltipGap());
      const position = this.getResolvedPosition();

      this.tooltipRef.setInput("position", position);

      const computedCoordinates = getCoordinates(position, this.hostElement, tooltipBodyElement, gap);

      this.renderer.setStyle(this.hostElement, "position", "relative");
      this.renderer.setStyle(tooltipElement, "top", `${computedCoordinates.top}px`);
      this.renderer.setStyle(tooltipElement, "left", `${computedCoordinates.left}px`);
    }
  }

  private hideTooltip(): void {
    if (!this.tooltipRef) {
      return;
    }

    const tooltipRef = this.tooltipRef;
    const tooltipElement = tooltipRef.location.nativeElement;

    this.renderer.setStyle(tooltipElement, "opacity", "0");

    this.clearHideTimeout();
    this.hideTimeout = setTimeout(() => {
      if (this.tooltipRef === tooltipRef) {
        tooltipRef.destroy();
        this.tooltipRef = null;
        this.overlayService.destroy();
      }
      this.hideTimeout = null;
    }, TOOLTIP_FADE_OUT_DURATION);
  }

  private clearHideTimeout(): void {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }
}
