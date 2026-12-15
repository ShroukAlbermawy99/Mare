import { Component, computed, signal } from '@angular/core';
import { PORTFOLIO } from '../../data/content';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
})
export class PortfolioComponent {
  readonly portfolio = PORTFOLIO;
  readonly expanded = signal(false);

  readonly visibleCases = computed(() =>
    this.expanded()
      ? [...this.portfolio.cases, ...this.portfolio.moreCases]
      : this.portfolio.cases,
  );

  toggleMore() {
    this.expanded.update((value) => !value);
  }
}
