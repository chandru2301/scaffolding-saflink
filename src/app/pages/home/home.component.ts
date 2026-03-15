import { Component, OnInit, OnDestroy, AfterViewInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, IconComponent, FooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  private readonly seo = inject(SeoService);

  displayedManPower = signal(0);
  displayedClients = signal(0);
  displayedProjects = signal(0);

  private readonly TARGET_MAN_POWER = 200;
  private readonly TARGET_CLIENTS = 100;
  private readonly TARGET_PROJECTS = 300;
  private readonly ANIMATION_DURATION = 2000;
  private readonly FPS = 60;
  private animationStarted = false;
  private observer!: IntersectionObserver;

  ngOnInit(): void {
    this.seo.setPageMeta({
      title: 'Saflink | Saflink Group – MOM-Approved Scaffolding Services in Singapore',
      description: 'Saflink (Saflink Group) provides certified scaffolding, access solutions and zero-accident services for commercial and industrial projects in Singapore.',
      canonicalPath: '/',
      ogType: 'website'
    });
    this.seo.setStructuredData(this.getOrganizationSchema());
    this.setupScrollAnimations();
    this.setupIntersectionObserver();
  }

  private getOrganizationSchema(): object {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Saflink Group',
      alternateName: ['Saflink', 'Saflink Group'],
      url: 'https://saflinkgroup.net',
      description: 'Saflink (Saflink Group) – MOM-approved scaffolding and access solutions in Singapore.',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+65-6464-9020',
        contactType: 'customer service',
        areaServed: 'SG'
      }
    };
  }

  ngAfterViewInit(): void {
    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => this.observer.observe(el));
    
    // Setup counter animation
    this.setupCounterAnimation();
  }

  private setupCounterAnimation(): void {
    const counters = document.querySelectorAll('.counter');
    
    const animateCounter = (counter: Element) => {
      const target = parseInt(counter.parentElement?.getAttribute('data-target') || '0');
      const duration = 3000;
      const increment = target / (duration / 16);
      let current = 0;
      
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current).toString();
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target.toString();
        }
      };
      
      updateCounter();
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target.querySelector('.counter');
          if (counter) {
            animateCounter(counter);
            counterObserver.unobserve(entry.target);
          }
        }
      });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.statistic-card').forEach(card => {
      counterObserver.observe(card);
    });
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupScrollAnimations(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
  }

  private setupIntersectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.startAnimation();
      return;
    }

    const statisticsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.animationStarted) {
            this.animationStarted = true;
            this.startAnimation();
            statisticsObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    const statisticsSection = document.querySelector('.statistics-section');
    if (statisticsSection) {
      statisticsObserver.observe(statisticsSection);
    } else {
      setTimeout(() => this.startAnimation(), 500);
    }
  }

  private startAnimation(): void {
    this.animateNumber(this.displayedManPower, this.TARGET_MAN_POWER);
    this.animateNumber(this.displayedClients, this.TARGET_CLIENTS);
    this.animateNumber(this.displayedProjects, this.TARGET_PROJECTS);
  }

  private animateNumber(currentValue: any, target: number): void {
    const startTime = Date.now();
    const startValue = 0;
    const totalFrames = (this.ANIMATION_DURATION / 1000) * this.FPS;
    const increment = target / totalFrames;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / this.ANIMATION_DURATION, 1);
      
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(startValue + (target * easedProgress));
      
      currentValue.set(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        currentValue.set(target);
      }
    };

    requestAnimationFrame(animate);
  }

  handleGetQuote(): void {
    console.log('Get Quote clicked');
  }

  handleViewServices(): void {
    console.log('View Services clicked');
  }

  handleContactUs(): void {
    console.log('Contact Us clicked');
  }
}
