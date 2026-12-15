import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { copyEmail, gmailComposeUrl, openMail, outlookComposeUrl, telHref } from '../../core/mail';
import { FOOTER } from '../../data/content';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="contact">
      <div class="container contact__grid">
        <div class="contact__copy">
          <p class="eyebrow">Find us by the water</p>
          <h1>Visit Maré</h1>
          <p class="contact__lead">
            Walk the Shoreline path until you smell espresso and sea salt. We save shade tables for early birds.
          </p>

          <dl class="contact__details">
            <div>
              <dt>Address</dt>
              <dd class="contact__pre">{{ footer.address }}</dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{{ footer.hours }}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd><a [href]="phoneHref">{{ footer.phone }}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a [href]="gmailHref" target="_blank" rel="noopener noreferrer" (click)="sendEmail($event)">
                  {{ footer.email }}
                </a>
                <div class="contact__mail-actions">
                  <a [href]="gmailHref" target="_blank" rel="noopener noreferrer">Open in Gmail</a>
                  <a [href]="outlookHref" target="_blank" rel="noopener noreferrer">Outlook</a>
                  <button type="button" (click)="copyAddress($event)">
                    {{ copied() ? 'Copied' : 'Copy address' }}
                  </button>
                </div>
              </dd>
            </div>
          </dl>
        </div>

        <form class="contact__form" (ngSubmit)="submit()" #form="ngForm">
          <label>
            Name
            <input name="name" [(ngModel)]="name" required autocomplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" [(ngModel)]="email" required autocomplete="email" />
          </label>
          <label>
            Guests
            <input name="guests" type="number" min="1" max="12" [(ngModel)]="guests" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" [(ngModel)]="message" required></textarea>
          </label>
          <button class="btn-pill" type="submit" [disabled]="form.invalid || sent">
            {{ sent ? 'Email app opened' : 'Send request by email' }}
          </button>
          @if (sent) {
            <p class="contact__thanks">Your mail app should open with the reservation details — send when ready.</p>
          }
        </form>
      </div>
    </section>
  `,
  styles: `
    .contact {
      padding: calc(var(--header-h) + 72px) 0 100px;
      background:
        linear-gradient(180deg, rgba(14, 74, 90, 0.06), transparent 40%),
        var(--luma-bg);
    }

    .contact__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 56px;
      align-items: start;
    }

    .contact h1 {
      margin-top: 12px;
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 5vw, 4.2rem);
      font-weight: 400;
      letter-spacing: -0.03em;
      color: var(--luma-black);
    }

    .contact__lead {
      margin: 18px 0 32px;
      max-width: 40ch;
      color: var(--luma-muted);
    }

    .contact__details {
      display: grid;
      gap: 20px;
      margin: 0;
    }

    .contact__details dt {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--luma-soft);
      margin-bottom: 6px;
    }

    .contact__details dd {
      margin: 0;
      color: var(--luma-ink);
    }

    .contact__pre {
      white-space: pre-line;
    }

    .contact__form {
      display: grid;
      gap: 16px;
      padding: 32px;
      background: var(--luma-bg-soft);
      border: 1px solid var(--luma-line);
    }

    .contact__form label {
      display: grid;
      gap: 8px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--luma-muted);
    }

    .contact__form input,
    .contact__form textarea {
      width: 100%;
      padding: 14px 16px;
      border: 1px solid var(--luma-line);
      background: var(--luma-white);
      color: var(--luma-ink);
      font: inherit;
      letter-spacing: normal;
      text-transform: none;
      font-weight: 400;
      font-size: 1rem;
    }

    .contact__form input:focus,
    .contact__form textarea:focus {
      outline: 2px solid var(--luma-accent);
      outline-offset: 1px;
    }

    .contact__form .btn-pill {
      justify-content: center;
      margin-top: 8px;
    }

    .contact__form .btn-pill:disabled {
      opacity: 0.55;
      cursor: default;
    }

    .contact__thanks {
      color: var(--luma-accent-deep);
      font-size: 0.95rem;
    }

    .contact__mail-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 14px;
      margin-top: 10px;
    }

    .contact__mail-actions a,
    .contact__mail-actions button {
      border: 0;
      background: transparent;
      padding: 0;
      color: var(--luma-accent-deep);
      font: inherit;
      font-size: 0.85rem;
      text-decoration: underline;
      text-underline-offset: 3px;
      cursor: pointer;
    }

    @media (max-width: 900px) {
      .contact__grid {
        grid-template-columns: 1fr;
        gap: 36px;
      }
    }
  `,
})
export class ContactPageComponent {
  readonly footer = FOOTER;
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
  name = '';
  email = '';
  guests = 2;
  message = '';
  sent = false;

  sendEmail(event: Event): void {
    event.preventDefault();
    window.location.assign(this.gmailHref);
  }

  async copyAddress(event: Event): Promise<void> {
    event.preventDefault();
    const ok = await copyEmail(this.footer.email);
    if (ok) {
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2200);
    }
  }

  submit(): void {
    openMail({
      email: this.footer.email,
      subject: `Table request — ${this.name || 'Guest'} (${this.guests} guests)`,
      body: [
        `Name: ${this.name}`,
        `Email: ${this.email}`,
        `Guests: ${this.guests}`,
        '',
        this.message,
      ].join('\n'),
    });
    this.sent = true;
  }
}
