import { Component } from '@angular/core';
import { AboutComponent } from '../../components/about/about.component';
import { ServicesComponent } from '../../components/services/services.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [AboutComponent, ServicesComponent, TestimonialsComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Since the first summer swell</p>
        <h1>About Maré</h1>
        <p class="page-hero__lead">
          We opened a tiny counter on Shoreline Walk and grew into the beach café locals claim as their own.
        </p>
      </div>
    </section>
    <app-about />
    <app-services />
    <app-testimonials />
  `,
  styles: `
    .page-hero {
      padding: calc(var(--header-h) + 64px) 0 24px;
      background:
        radial-gradient(circle at 80% 0%, rgba(94, 183, 176, 0.22), transparent 45%),
        var(--luma-bg);
      text-align: center;
    }

    .page-hero h1 {
      margin-top: 12px;
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 6vw, 4.8rem);
      font-weight: 400;
      letter-spacing: -0.03em;
      color: var(--luma-black);
    }

    .page-hero__lead {
      max-width: 44ch;
      margin: 16px auto 0;
      color: var(--luma-muted);
    }
  `,
})
export class AboutPageComponent {}
