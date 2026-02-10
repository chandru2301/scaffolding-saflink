import { Component, OnInit, OnDestroy, HostListener, signal, effect, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero-image-slider',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-image-slider.component.html',
  styleUrls: ['./hero-image-slider.component.scss']
})
export class HeroImageSliderComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('sliderElement', { static: false }) sliderElement!: ElementRef<HTMLElement>;
  
  images: string[] = [
    '/assets/bg/hm1.jpg',
    '/assets/bg/hm2.jpg',
    '/assets/bg/hm3.jpg',
    '/assets/bg/hm4.jpg',
    '/assets/bg/hm5.jpg'
  ];

  currentIndex = signal(0);
  previousIndex = signal(-1);
  isAnimating = signal(false);
  textVisible = signal(false);
  isMobile = false;
  
  private intervalId?: number;
  private intersectionObserver?: IntersectionObserver;
  private readonly ANIMATION_DURATION = 1200; // 1.2 seconds for smooth transition
  private readonly AUTO_PLAY_INTERVAL = 5000; // 5 seconds
  private isInViewport = true;

  constructor() {
    // Effect to handle text animation after image slides in
    effect(() => {
      if (!this.isAnimating() && this.currentIndex() >= 0) {
        // Show text after image animation completes
        setTimeout(() => {
          this.textVisible.set(true);
        }, 500);
      } else {
        // Hide text when starting new animation
        this.textVisible.set(false);
      }
    }, { allowSignalWrites: true });
  }

  ngOnInit(): void {
    this.checkMobile();
    // Show first image immediately on load
    setTimeout(() => {
      this.textVisible.set(true);
    }, 800);
  }

  ngAfterViewInit(): void {
    this.startAutoPlay();
    setTimeout(() => {
      this.setupIntersectionObserver();
    }, 100);
  }

  ngOnDestroy(): void {
    this.stopAutoPlay();
    this.disconnectIntersectionObserver();
  }

  @HostListener('window:resize', [])
  onResize(): void {
    this.checkMobile();
  }

  private checkMobile(): void {
    this.isMobile = window.innerWidth <= 768;
  }

  private startAutoPlay(): void {
    if (this.intervalId) {
      return;
    }
    this.intervalId = window.setInterval(() => {
      this.nextImage();
    }, this.AUTO_PLAY_INTERVAL);
  }

  private stopAutoPlay(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }

  private setupIntersectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    setTimeout(() => {
      const element = this.sliderElement?.nativeElement;
      if (!element) {
        return;
      }

      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const wasInViewport = this.isInViewport;
            this.isInViewport = entry.isIntersecting;
            
            if (this.isInViewport && !wasInViewport) {
              if (!this.intervalId) {
                this.startAutoPlay();
              }
            } else if (!this.isInViewport && wasInViewport) {
              this.stopAutoPlay();
            }
          });
        },
        {
          threshold: 0.3,
          rootMargin: '0px'
        }
      );

      this.intersectionObserver.observe(element);
    }, 200);
  }

  private disconnectIntersectionObserver(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = undefined;
    }
  }

  private nextImage(): void {
    if (this.isAnimating()) {
      return; // Prevent overlapping animations
    }

    // Hide text first
    this.textVisible.set(false);
    
    // Store previous index before changing
    this.previousIndex.set(this.currentIndex());
    
    // Start animation
    this.isAnimating.set(true);
    
    // Use requestAnimationFrame to ensure smooth transition
    requestAnimationFrame(() => {
      // Change to next image
      const nextIndex = (this.currentIndex() + 1) % this.images.length;
      this.currentIndex.set(nextIndex);
      
      // Animation completes
      setTimeout(() => {
        this.isAnimating.set(false);
        // Clear previous index after animation completes
        setTimeout(() => {
          this.previousIndex.set(-1);
        }, 100);
      }, this.ANIMATION_DURATION);
    });
  }

  isPrevious(index: number): boolean {
    const prevIdx = this.previousIndex();
    return prevIdx >= 0 && index === prevIdx && this.isAnimating() && index !== this.currentIndex();
  }

  isCurrent(index: number): boolean {
    return index === this.currentIndex();
  }
}
