import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SIGNATURE } from '../../data/content';

@Component({
  selector: 'app-signature',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './signature.component.html',
  styleUrl: './signature.component.scss',
})
export class SignatureComponent {
  readonly signature = SIGNATURE;
}
