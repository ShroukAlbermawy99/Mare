import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoriesComponent } from '../../components/categories/categories.component';
import { ProductsComponent } from '../../components/products/products.component';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [RouterLink, CategoriesComponent, ProductsComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <p class="eyebrow">Fresh from the shore</p>
        <h1>Menu</h1>
        <p class="page-hero__lead">
          Espresso, cold brews, brunch plates, and ocean snacks — made to order while the tide rolls in.
        </p>
        <a class="btn-pill" routerLink="/contact">Reserve a table</a>
      </div>
    </section>
    <app-categories />
    <app-products />
  `,
  styles: `
    .page-hero {
      padding: calc(var(--header-h) + 64px) 0 48px;
      background:
        linear-gradient(160deg, rgba(14, 74, 90, 0.08), rgba(94, 183, 176, 0.12)),
        var(--luma-bg-soft);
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
      margin: 16px auto 28px;
      color: var(--luma-muted);
    }
  `,
})
export class MenuPageComponent {}
