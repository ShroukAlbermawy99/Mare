import { Component } from '@angular/core';
import { HeroComponent } from '../../components/hero/hero.component';
import { AboutComponent } from '../../components/about/about.component';
import { ServicesComponent } from '../../components/services/services.component';
import { SignatureComponent } from '../../components/signature/signature.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    SignatureComponent,
    TestimonialsComponent,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-services />
    <app-signature />
    <app-testimonials />
  `,
})
export class HomePageComponent {}
