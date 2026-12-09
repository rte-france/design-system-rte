import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, ElementRef, input, output, inject } from "@angular/core";
import { Direction, Size } from "@design-system-rte/core/components/common/common-types";
import { IconSize } from "@design-system-rte/core/components/icon/icon.constants";
import {
  COMPLETION_STATES,
  STEPPER_DEFAULT_NAV_ARIA_LABEL,
} from "@design-system-rte/core/components/stepper/stepper.constants";
import { StepperProps } from "@design-system-rte/core/components/stepper/stepper.interface";
import {
  focusNextNotStepElement,
  focusNextStepElement,
  focusPreviousNotStepElement,
  focusPreviousStepElement,
  isStepClickable as coreIsStepClickable,
} from "@design-system-rte/core/components/stepper/stepper.utils";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import { IconComponent } from "../icon/icon.component";

const segmentClass = "rte-stepper-button";

@Component({
  selector: "rte-stepper",
  imports: [CommonModule, IconComponent],
  templateUrl: "./stepper.component.html",
  styleUrl: "./stepper.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperComponent {
  readonly steps = input<StepperProps["steps"]>([]);
  readonly activeStepId = input<string>();
  readonly orientation = input<Direction>("horizontal");
  readonly ariaLabel = input<string>(STEPPER_DEFAULT_NAV_ARIA_LABEL);

  readonly iconSize: Record<Size, number> = IconSize;
  readonly completionState = COMPLETION_STATES;

  private readonly stepperRef = inject(ElementRef);

  readonly clickStep = output<StepperProps["steps"][number]>();

  isStepActive(id: string): boolean {
    return this.activeStepId() === id;
  }

  isStepClickable(step: StepperProps["steps"][number]): boolean {
    return (
      !!step.onClick &&
      coreIsStepClickable({
        completionState: step.completionState,
        clickableCompleteStep: step.clickableCompleteStep || false,
      })
    );
  }

  isStepFocusable(step: StepperProps["steps"][number]): boolean {
    return this.isStepClickable(step) || this.isStepActive(step.id);
  }

  handleStepClick(step: StepperProps["steps"][number]) {
    if (this.isStepClickable(step) && !this.isStepActive(step.id) && step.onClick) {
      step.onClick();
      this.clickStep.emit(step);
    }
  }

  handleKeyDown(event: KeyboardEvent) {
    if (event.key === TAB_KEY) {
      event.preventDefault();
      if (event.shiftKey) {
        focusPreviousNotStepElement(segmentClass, this.stepperRef.nativeElement);
      } else {
        focusNextNotStepElement(segmentClass, this.stepperRef.nativeElement);
      }
    }
    if ([ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();

      const allSteps = this.stepperRef.nativeElement.querySelectorAll("button");
      if (allSteps) {
        const currentFocusSteppedIndex = Array.from(allSteps).findIndex((step) => step === document.activeElement);
        if (this.orientation() === "horizontal") {
          switch (event.key) {
            case ARROW_LEFT_KEY: {
              focusPreviousStepElement(currentFocusSteppedIndex, Array.from(allSteps));
              break;
            }
            case ARROW_RIGHT_KEY: {
              focusNextStepElement(currentFocusSteppedIndex, Array.from(allSteps));
              break;
            }
            default:
              return;
          }
        } else {
          switch (event.key) {
            case ARROW_UP_KEY: {
              focusPreviousStepElement(currentFocusSteppedIndex, Array.from(allSteps));
              break;
            }
            case ARROW_DOWN_KEY: {
              focusNextStepElement(currentFocusSteppedIndex, Array.from(allSteps));
              break;
            }
            default:
              return;
          }
        }
      }
    }
  }
}
