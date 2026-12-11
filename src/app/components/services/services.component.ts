import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
})
export class ServicesComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly section = viewChild<ElementRef<HTMLElement>>('section');
  private readonly cardRefs = viewChildren<ElementRef<HTMLElement>>('card');

  readonly services = SERVICES;

  private ctx?: gsap.Context;

  constructor() {
    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // Cards can lag one frame after route render
      const start = () => this.initStack();
      requestAnimationFrame(() => requestAnimationFrame(start));

      this.destroyRef.onDestroy(() => this.teardown());
    });
  }

  private initStack(): void {
    const section = this.section()?.nativeElement;
    const cards = this.cardRefs()
      .map((ref) => ref?.nativeElement)
      .filter((el): el is HTMLElement => !!el);

    if (!section || cards.length < 2) return;

    this.teardown();

    this.ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        const isLast = index === cards.length - 1;

        ScrollTrigger.create({
          trigger: card,
          start: 'top top+=88',
          end: () => `+=${Math.round(window.innerHeight * (isLast ? 0.55 : 1.05))}`,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        });

        if (isLast) return;

        const next = cards[index + 1];
        const shade = card.querySelector('.service-card__shade');

        // Previous card shrinks + darkens as the next one covers it
        gsap.fromTo(
          card,
          { scale: 1, borderRadius: 0 },
          {
            scale: 0.9,
            borderRadius: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top bottom',
              end: 'top top+=88',
              scrub: 0.85,
              invalidateOnRefresh: true,
            },
          }
        );

        if (shade) {
          gsap.fromTo(
            shade,
            { opacity: 0 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: next,
                start: 'top bottom',
                end: 'top top+=88',
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, section);
  }

  private teardown(): void {
    this.ctx?.revert();
    this.ctx = undefined;
  }
}
