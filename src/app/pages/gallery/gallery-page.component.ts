import { Component } from '@angular/core';
import { PortfolioComponent } from '../../components/portfolio/portfolio.component';
import { SignatureComponent } from '../../components/signature/signature.component';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [PortfolioComponent, SignatureComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Salt, light & coffee steam</p>
        <h1>Gallery</h1>
        <p class="page-hero__lead">
          A look at mornings on the terrace, late swims, and nights when the deck glows.
        </p>
      </div>
    </section>
    <app-portfolio />
    <app-signature />
  `,
  styles: `
    .page-hero {
      padding: calc(var(--header-h) + 64px) 0 40px;
      background: var(--luma-bg-soft);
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
      max-width: 42ch;
      margin: 16px auto 0;
      color: var(--luma-muted);
    }
  `,
})
export class GalleryPageComponent {}
