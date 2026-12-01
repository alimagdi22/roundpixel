import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-client-success',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './client-success.component.html',
  styleUrls: ['./client-success.component.scss']
})
export class ClientSuccessComponent implements AfterViewInit, OnDestroy {
  @ViewChild('sliderRef') sliderRef!: ElementRef<HTMLElement>;
  
  /** Partner logos live in public/partners. Add or replace files freely: sizing is normalised at runtime. */
  logos: { name: string; src: string }[] = [
    { name: 'Amadeus', src: 'partners/amadeus.png' },
    { name: 'Travelport', src: 'partners/travelport.png' },
    { name: 'Turkish Airlines', src: 'partners/turkish-airlines.png' },
    { name: 'Air Arabia', src: 'partners/air-arabia.png' },
    { name: 'Skyscanner', src: 'partners/skyscanner.png' },
    { name: 'Hotelbeds', src: 'partners/hotelbeds.png' },
    { name: 'Jazeera Airways', src: 'partners/jazeera.png' },
    { name: 'Air Cairo', src: 'partners/air-cairo.png' },
    { name: 'Fly Cham', src: 'partners/fly-cham.png' },
    { name: 'Wego', src: 'partners/wego.png' },
    { name: 'WebBeds', src: 'partners/webbeds.png' },
    { name: 'TBO.com', src: 'partners/tbo.png' },
    { name: 'Verteil', src: 'partners/verteil.png' },
    { name: 'Smyrooms', src: 'partners/smyrooms.png' },
    { name: 'dcs plus', src: 'partners/dcs-plus.png' },
    { name: 'Hepstar', src: 'partners/hepstar.png' },
    { name: 'Mastercard Payment Gateway Services', src: 'partners/mastercard-gateway.png' },
    { name: 'Amazon Payment Services', src: 'partners/amazon-payment-services.png' },
    { name: 'PayFort', src: 'partners/payfort.png' },
    { name: 'Checkout.com', src: 'partners/checkout.svg' },
    { name: 'Tap Payments', src: 'partners/tap.svg' }
  ];

  /** The list rendered twice in a row, so the strip can loop without a visible rewind. */
  readonly loopedLogos = [...this.logos, ...this.logos];

  /**
   * Gives every logo the same visual weight whatever its file size or shape:
   * each one is scaled to cover the same area, so wide wordmarks come out
   * shorter and compact marks taller, all inside the same fixed cell.
   */
  normalizeLogo(event: Event) {
    const img = event.target as HTMLImageElement;
    if (!img.naturalWidth || !img.naturalHeight) {
      return;
    }
    const ratio = img.naturalWidth / img.naturalHeight;
    const area = 5200; // px², the shared visual footprint
    const maxWidth = 168;
    const maxHeight = 56;
    let width = Math.sqrt(area * ratio);
    let height = width / ratio;
    const fit = Math.min(1, maxWidth / width, maxHeight / height);
    width *= fit;
    height *= fit;
    img.style.width = `${Math.round(width)}px`;
    img.style.height = `${Math.round(height)}px`;
  }


  /** Pause between steps, in milliseconds. The strip moves one logo per step. */
  readonly autoplayDelay = 2500;

  private autoplayTimer: ReturnType<typeof setInterval> | null = null;

  ngAfterViewInit() {
    this.startAutoplay();
  }

  ngOnDestroy() {
    this.stopAutoplay();
  }

  /** Starts auto-advancing; skipped for visitors who ask for reduced motion. */
  startAutoplay() {
    this.stopAutoplay();
    if (this.logos.length < 2 || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    this.autoplayTimer = setInterval(() => {
      if (!document.hidden) {
        this.next();
      }
    }, this.autoplayDelay);
  }

  /** Pauses auto-advancing (while hovering, focusing or touching the slider). */
  stopAutoplay() {
    if (this.autoplayTimer !== null) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  /** Moves the strip forward by exactly one logo. */
  private next() {
    const el = this.sliderRef.nativeElement;
    const item = el.firstElementChild as HTMLElement | null;
    if (!item || !item.offsetWidth) {
      return;
    }
    const step = item.offsetWidth;
    const loopWidth = step * this.logos.length; // width of one full copy of the list
    let position = Math.round(el.scrollLeft / step);

    // Once the first copy has scrolled past, jump back by one copy. Both copies
    // are identical, so the jump is invisible and the strip never runs out.
    if (position >= this.logos.length) {
      position -= this.logos.length;
      el.scrollTo({ left: el.scrollLeft - loopWidth, behavior: 'instant' });
    }
    el.scrollTo({ left: (position + 1) * step, behavior: 'smooth' });
  }
}
