import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ABOUT } from '../../data/content';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  readonly about = ABOUT;
}
