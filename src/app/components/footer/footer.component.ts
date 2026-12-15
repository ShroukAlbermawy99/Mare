import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { copyEmail, gmailComposeUrl, outlookComposeUrl, telHref } from '../../core/mail';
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
  readonly phoneHref = telHref(FOOTER.phone);
  readonly gmailHref = gmailComposeUrl({
    email: FOOTER.email,
    subject: 'Hello Maré Beach Café',
    body: 'Hi Maré team,\n\n',
  });
  readonly outlookHref = outlookComposeUrl({
    email: FOOTER.email,
    subject: 'Hello Maré Beach Café',
    body: 'Hi Maré team,\n\n',
  });
  readonly copied = signal(false);

  sendEmail(event: Event) {
    // Keep default Gmail navigation; also assign explicitly for reliability.
    event.preventDefault();
    window.location.assign(this.gmailHref);
  }

  async copyAddress(event: Event) {
    event.preventDefault();
    const ok = await copyEmail(this.footer.email);
    if (ok) {
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2200);
    }
  }
}
