import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRAND, FOOTER, NAV_LINKS } from '../../data/content';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly brand = BRAND;
  readonly footer = FOOTER;
  readonly links = NAV_LINKS;
}
