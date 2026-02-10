import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent, IconComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer!: IntersectionObserver;

  ngOnInit() {
    this.setupScrollAnimations();
  }

  ngAfterViewInit() {
    this.startHeaderAnimations();
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private startHeaderAnimations() {
    setTimeout(() => {
      const elements = document.querySelectorAll('.animate-badge, .animate-title, .animate-icon, .animate-subtitle');
      elements.forEach((element, index) => {
        element.classList.add('animate-active');
      });
    }, 100);
  }

  private setupScrollAnimations() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-on-scroll');
        }
      });
    }, { threshold: 0.1 });

    setTimeout(() => {
      const animateElements = document.querySelectorAll('.animate-on-scroll-trigger');
      animateElements.forEach(element => {
        this.observer.observe(element);
      });
    }, 500);
  }
}

