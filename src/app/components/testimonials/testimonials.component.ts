import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/content';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  readonly data = TESTIMONIALS;
}
