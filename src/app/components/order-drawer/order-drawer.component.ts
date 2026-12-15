import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../core/order.service';

@Component({
  selector: 'app-order-drawer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-drawer.component.html',
  styleUrl: './order-drawer.component.scss',
})
export class OrderDrawerComponent {
  readonly orders = inject(OrderService);

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.orders.open()) {
      this.orders.close();
    }
  }

  inc(name: string, qty: number) {
    this.orders.setQty(name, qty + 1);
  }

  dec(name: string, qty: number) {
    this.orders.setQty(name, qty - 1);
  }
}
