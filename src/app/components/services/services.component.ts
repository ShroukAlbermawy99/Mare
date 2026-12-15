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
  private resizeTimer?: number;

  constructor() {
    afterNextRender(() => {
      ScrollTrigger.config({ ignoreMobileResize: true });

      const start = () => this.setup();
      requestAnimationFrame(() => requestAnimationFrame(start));

      const onResize = () => {
        window.clearTimeout(this.resizeTimer);
        this.resizeTimer = window.setTimeout(() => this.setup(), 200);
      };
      window.addEventListener('resize', onResize);
      window.addEventListener('orientationchange', onResize);

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onResize);
        window.clearTimeout(this.resizeTimer);
        this.teardown();
      });
    });
  }

  private setup(): void {
    this.teardown();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.initStack();
  }

  private isCompact(): boolean {
    return window.matchMedia('(max-width: 900px)').matches;
  }

  private initStack(): void {
    const section = this.section()?.nativeElement;
    const cards = this.cardRefs()
      .map((ref) => ref?.nativeElement)
      .filter((el): el is HTMLElement => !!el);

    if (!section || cards.length < 2) return;

    const compact = this.isCompact();
    const pinOffset = compact ? 72 : 88;
    // Higher scrub lag = smoother up/down through pins (less snap)
    const scrub = compact ? 1.05 : 1.25;
    const scaleTo = compact ? 0.95 : 0.92;
    const radiusFrom = compact ? 16 : 0;
    const radiusTo = compact ? 22 : 18;
    const tail = section.querySelector('.services__tail') as HTMLElement | null;

    this.ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        const isLast = index === cards.length - 1;
        const next = cards[index + 1];

        ScrollTrigger.create({
          trigger: card,
          start: `top top+=${pinOffset}`,
          // Sync non-last pins to the next card arriving — smoother than fixed distance
          ...(isLast
            ? {
                end: () => `+=${Math.round(window.innerHeight * (compact ? 1.2 : 1.35))}`,
                pinSpacing: true,
              }
            : {
                endTrigger: next,
                end: `top top+=${pinOffset}`,
                pinSpacing: false,
              }),
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
          preventOverlaps: true,
        });

        if (isLast) return;

        const shade = card.querySelector('.service-card__shade');

        gsap.fromTo(
          card,
          { scale: 1, borderRadius: radiusFrom },
          {
            scale: scaleTo,
            borderRadius: radiusTo,
            ease: 'none',
            scrollTrigger: {
              trigger: next,
              start: 'top bottom',
              end: `top top+=${pinOffset}`,
              scrub,
              invalidateOnRefresh: true,
              fastScrollEnd: true,
            },
          },
        );

        if (shade) {
          gsap.fromTo(
            shade,
            { opacity: 0 },
            {
              opacity: compact ? 0.8 : 1,
              ease: 'none',
              scrollTrigger: {
                trigger: next,
                start: 'top bottom',
                end: `top top+=${pinOffset}`,
                scrub,
                invalidateOnRefresh: true,
                fastScrollEnd: true,
              },
            },
          );
        }
      });

      if (tail) {
        gsap.set(tail, {
          height: () => Math.round(window.innerHeight * (compact ? 0.32 : 0.4)),
        });
      }

      // Refresh twice so pin spacers settle before the next section
      ScrollTrigger.refresh();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);
  }

  private teardown(): void {
    this.ctx?.revert();
    this.ctx = undefined;
  }
}
