import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { EXTERNAL_LINK_HINT } from "@design-system-rte/core/components/link";

import { RouterLinkConfig, RouterLinkValue } from "../../utils/navigation/router-link-inputs";
import { IconComponent } from "../icon/icon.component";

@Component({
  selector: "rte-link",
  imports: [CommonModule, IconComponent, RouterLink],
  templateUrl: "./link.component.html",
  styleUrl: "./link.component.scss",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkComponent {
  readonly externalLinkHint = EXTERNAL_LINK_HINT;

  readonly id = input<string>();
  readonly label = input("");
  readonly href = input<string>("#");
  readonly routerLink = input<RouterLinkValue>();
  readonly routerLinkConfig = input<RouterLinkConfig>();
  readonly subtle = input<boolean>(false);
  readonly externalLink = input<boolean>(false);
  readonly reverse = input<boolean>(false);
  readonly maxWidth = input<number>();
}
