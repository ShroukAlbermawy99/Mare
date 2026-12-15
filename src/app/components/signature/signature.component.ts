import { Component, HostListener, OnDestroy, signal } from '@angular/core';
import { SIGNATURE } from '../../data/content';

@Component({
  selector: 'app-signature',
  standalone: true,
  templateUrl: './signature.component.html',
  styleUrl: './signature.component.scss',
})
export class SignatureComponent implements OnDestroy {
  readonly signature = SIGNATURE;
  readonly videoOpen = signal(false);
  readonly slide = signal(0);

  private timer?: number;

  openVideo() {
    this.videoOpen.set(true);
    this.slide.set(0);
    this.startFilm();
  }

  closeVideo() {
    this.videoOpen.set(false);
    this.stopFilm();
  }

  goToSlide(index: number) {
    this.slide.set(index);
    this.startFilm();
  }

  nextSlide() {
    const total = this.signature.film.length;
    this.slide.update((i) => (i + 1) % total);
  }

  prevSlide() {
    const total = this.signature.film.length;
    this.slide.update((i) => (i - 1 + total) % total);
  }

  private startFilm() {
    this.stopFilm();
    this.timer = window.setInterval(() => this.nextSlide(), 4200);
  }

  private stopFilm() {
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  ngOnDestroy() {
    this.stopFilm();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.videoOpen()) {
      this.closeVideo();
    }
  }
}
