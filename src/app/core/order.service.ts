import { Injectable, computed, signal } from '@angular/core';

export type OrderItem = {
  name: string;
  price: string;
  image: string;
  qty: number;
};

@Injectable({ providedIn: 'root' })
export class OrderService {
  readonly open = signal(false);
  readonly items = signal<OrderItem[]>([]);
  readonly count = computed(() => this.items().reduce((sum, item) => sum + item.qty, 0));

  add(product: { name: string; price: string; image: string }) {
    this.items.update((list) => {
      const existing = list.find((item) => item.name === product.name);
      if (existing) {
        return list.map((item) =>
          item.name === product.name ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...list, { ...product, qty: 1 }];
    });
    this.open.set(true);
  }

  setQty(name: string, qty: number) {
    this.items.update((list) =>
      list
        .map((item) => (item.name === name ? { ...item, qty } : item))
        .filter((item) => item.qty > 0),
    );
  }

  remove(name: string) {
    this.items.update((list) => list.filter((item) => item.name !== name));
  }

  clear() {
    this.items.set([]);
  }

  close() {
    this.open.set(false);
  }

  show() {
    this.open.set(true);
  }
}
