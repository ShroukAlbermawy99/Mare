import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO } from '../../data/content';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly hero = HERO;
}
