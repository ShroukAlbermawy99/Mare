import { Component } from '@angular/core';
import { PortfolioComponent } from '../../components/portfolio/portfolio.component';
import { SignatureComponent } from '../../components/signature/signature.component';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [PortfolioComponent, SignatureComponent],
  template: `
    <section class="page-hero">
      <div class="page-hero__glow" aria-hidden="true"></div>
      <div class="page-hero__wave" aria-hidden="true"></div>
      <div class="container page-hero__inner">
        <p class="eyebrow">Salt, light &amp; coffee steam</p>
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
      position: relative;
      overflow: hidden;
      padding: calc(var(--header-h) + 72px) 0 56px;
      background:
        linear-gradient(160deg, rgba(14, 74, 90, 0.1), rgba(47, 158, 149, 0.08)),
        var(--luma-bg-soft);
      text-align: center;
    }

    .page-hero__glow {
      position: absolute;
      inset: -20% auto auto 50%;
      width: min(72vw, 640px);
      height: min(72vw, 640px);
      translate: -50% 0;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(47, 158, 149, 0.28), transparent 68%);
      animation: gallery-glow 8s ease-in-out infinite;
      pointer-events: none;
    }

    .page-hero__wave {
      position: absolute;
      inset: auto 0 -28px;
      height: 84px;
      background:
        radial-gradient(120px 36px at 10% 40%, rgba(255, 255, 255, 0.55), transparent 70%),
        radial-gradient(160px 42px at 40% 55%, rgba(255, 255, 255, 0.4), transparent 72%),
        radial-gradient(140px 38px at 70% 35%, rgba(255, 255, 255, 0.5), transparent 70%),
        radial-gradient(180px 44px at 92% 60%, rgba(255, 255, 255, 0.35), transparent 72%);
      opacity: 0.7;
      animation: gallery-wave 10s ease-in-out infinite;
      pointer-events: none;
    }

    .page-hero__inner {
      position: relative;
      z-index: 1;
    }

    .page-hero .eyebrow {
      animation: gallery-rise 0.9s ease both;
    }

    .page-hero h1 {
      margin-top: 12px;
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 6vw, 4.8rem);
      font-weight: 400;
      letter-spacing: -0.03em;
      color: var(--luma-black);
      animation: gallery-rise 1s ease 0.12s both;
    }

    .page-hero__lead {
      max-width: 42ch;
      margin: 16px auto 0;
      color: var(--luma-muted);
      animation: gallery-rise 1.05s ease 0.24s both;
    }

    @keyframes gallery-rise {
      from {
        opacity: 0;
        transform: translateY(18px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    @keyframes gallery-glow {
      0%,
      100% {
        transform: scale(1);
        opacity: 0.85;
      }
      50% {
        transform: scale(1.12);
        opacity: 1;
      }
    }

    @keyframes gallery-wave {
      0%,
      100% {
        transform: translateX(0);
      }
      50% {
        transform: translateX(-28px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .page-hero__glow,
      .page-hero__wave,
      .page-hero .eyebrow,
      .page-hero h1,
      .page-hero__lead {
        animation: none;
      }
    }
  `,
})
export class GalleryPageComponent {}
