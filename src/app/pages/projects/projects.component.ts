import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

export interface Project {
  id: number;
  title: string;
  location: string;
  type: string;
  imageUrl: string;
  images: string[]; // Multiple images for carousel
  description: string; // Short description for card
  fullDescription: string; // Detailed description for modal
  tags: string[];
  compliance: {
    mom: boolean;
    certified: boolean;
    safety: boolean;
  };
  duration?: string;
  scope?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    FooterComponent,
    IconComponent
  ],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit, AfterViewInit, OnDestroy {
  private observer!: IntersectionObserver;

  projects: Project[] = [
    {
      id: 1,
      title: 'HDP',
      location: '',
      type: 'Industrial',
      imageUrl: '/assets/saflink-proj/IMG_4013.JPG',
      images: [
        '/assets/saflink-proj/IMG_4013.JPG',
        '/assets/saflink-proj/IMG_4013%20(copy).JPG',
        '/assets/saflink-proj/IMG_4013%20(another%20copy).JPG',
        '/assets/saflink-proj/IMG_4013%20(3rd%20copy).JPG'
      ],
      description: 'Full scaffolding and access solutions for major industrial maintenance works.',
      fullDescription: 'Comprehensive scaffolding solutions provided for a large-scale industrial maintenance project. Our team ensured safe and efficient access for maintenance crews, strictly adhering to all safety protocols.',
      tags: ['Scaffolding', 'Safety'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '6 Months',
      scope: 'External scaffolding, suspended access'
    },
    {
      id: 2,
      title: 'MPOCGT',
      location: '',
      type: 'Construction',
      imageUrl: '/assets/saflink-proj/IMG_4014.JPG',
      images: [
        '/assets/saflink-proj/IMG_4014.JPG',
        '/assets/saflink-proj/IMG_4014%20(copy).JPG',
        '/assets/saflink-proj/IMG_4014%20(another%20copy).JPG',
        '/assets/saflink-proj/IMG_4014%20(3rd%20copy).JPG'
      ],
      description: 'Modular scaffolding systems for commercial and residential building projects.',
      fullDescription: 'Supported the construction with our modular scaffolding systems. Designed for speed and safety, our solutions facilitated rapid vertical progress.',
      tags: ['Formwork', 'Modular'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '12 Months',
      scope: 'Perimeter scaffolding, formwork support'
    },
    {
      id: 3,
      title: 'ECO',
      location: '',
      type: 'Clean Room',
      imageUrl: '/assets/saflink-proj/IMG_4016.JPG',
      images: [
        '/assets/saflink-proj/IMG_4016.JPG',
        '/assets/saflink-proj/IMG_4019.JPG',
        '/assets/saflink-proj/IMG_4020.JPG'
      ],
      description: 'Contamination-free scaffolding for FAB and clean room environments.',
      fullDescription: 'Provided clean room-compatible scaffolding for a pharmaceutical facility. We utilized non-shedding materials and strict contamination control procedures.',
      tags: ['Clean Room', 'FAB'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '4 Months',
      scope: 'Clean room access, equipment installation'
    },
    {
      id: 4,
      title: 'EXXON',
      location: '',
      type: 'Infrastructure',
      imageUrl: '/assets/saflink-proj/IMG_4017.JPG',
      images: [
        '/assets/saflink-proj/IMG_4017.JPG',
        '/assets/saflink-proj/IMG_4021.JPG',
        '/assets/saflink-proj/IMG_4022.JPG'
      ],
      description: 'Rapid-deploy scaffolding for infrastructure upgrades and repair works.',
      fullDescription: 'Supported various infrastructure upgrade projects with our rapid-deployment scaffolding teams. Ensuring minimal disruption while maintaining high safety standards.',
      tags: ['Quick Setup', 'Reliable'],
      compliance: { mom: true, certified: true, safety: true },
      duration: 'Ongoing',
      scope: 'Bridge rendering, tunnel maintenance'
    },
    {
      id: 5,
      title: 'MPOCGT',
      location: '',
      type: 'General',
      imageUrl: '/assets/saflink-proj/IMG_4018.JPG',
      images: [
        '/assets/saflink-proj/IMG_4018.JPG',
        '/assets/saflink-proj/IMG_4024.JPG',
        '/assets/saflink-proj/IMG_4025.JPG',
        '/assets/saflink-proj/IMG_4026.JPG'
      ],
      description: 'Tailored access solutions across data centres, warehouses, and more.',
      fullDescription: 'We provide versatile access solutions for a wide range of sectors including data centers and logistics warehouses. Our custom designs address unique site challenges effectively.',
      tags: ['Versatile', 'Custom'],
      compliance: { mom: true, certified: true, safety: true },
      duration: 'Ongoing',
      scope: 'Custom access platforms, mobile towers'
    }
  ];

  ngOnInit(): void {
    this.setupScrollAnimations();
  }

  ngAfterViewInit(): void {
    this.startHeaderAnimations();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private startHeaderAnimations(): void {
    setTimeout(() => {
      const elements = document.querySelectorAll('.animate-badge, .animate-title, .animate-subtitle');
      elements.forEach((element) => {
        element.classList.add('animate-active');
      });
    }, 100);
  }

  private setupScrollAnimations(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
          }
        });
      },
      { threshold: 0.1 }
    );

    setTimeout(() => {
      const animateElements = document.querySelectorAll('.animate-on-scroll-trigger');
      animateElements.forEach((element) => {
        this.observer.observe(element);
      });
    }, 500);
  }
}
