import { Component, inject } from '@angular/core';
import { OrderService } from '../../core/order.service';
import { PRODUCTS } from '../../data/content';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  private readonly orders = inject(OrderService);
  readonly products = PRODUCTS;

  stars(rating: number): ('full' | 'half' | 'empty')[] {
    return Array.from({ length: 5 }, (_, i) => {
      const value = i + 1;
      if (rating >= value) return 'full';
      if (rating >= value - 0.5) return 'half';
      return 'empty';
    });
  }

  addToOrder(product: (typeof PRODUCTS)[number]) {
    this.orders.add(product);
  }
}
