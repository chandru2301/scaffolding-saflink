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
  selectedProject: Project | null = null;
  isModalOpen = false;
  modalImageIndex = 0;

  projects: Project[] = [
    {
      id: 1,
      title: 'Industrial Access & Maintenance',
      location: 'Jurong Island',
      type: 'Industrial',
      imageUrl: '/assets/saflink-proj/IMG_4013.JPG',
      images: [
        '/assets/saflink-proj/IMG_4013.JPG',
        '/assets/saflink-proj/IMG_4013%20(copy).JPG',
        '/assets/saflink-proj/IMG_4013%20(another%20copy).JPG',
        '/assets/saflink-proj/IMG_4013%20(3rd%20copy).JPG'
      ],
      description: 'Full scaffolding and access solutions for major industrial maintenance works.',
      fullDescription: 'Comprehensive scaffolding solutions provided for a large-scale industrial maintenance project on Jurong Island. Our team ensured safe and efficient access for maintenance crews, strictly adhering to all safety protocols.',
      tags: ['Scaffolding', 'Safety'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '6 Months',
      scope: 'External scaffolding, suspended access'
    },
    {
      id: 2,
      title: 'High-Rise Construction Support',
      location: 'Marina Bay',
      type: 'Construction',
      imageUrl: '/assets/saflink-proj/IMG_4014.JPG',
      images: [
        '/assets/saflink-proj/IMG_4014.JPG',
        '/assets/saflink-proj/IMG_4014%20(copy).JPG',
        '/assets/saflink-proj/IMG_4014%20(another%20copy).JPG',
        '/assets/saflink-proj/IMG_4014%20(3rd%20copy).JPG'
      ],
      description: 'Modular scaffolding systems for commercial and residential building projects.',
      fullDescription: 'Supported the construction of a high-rise commercial building in Marina Bay with our modular scaffolding systems. Designed for speed and safety, our solutions facilitated rapid vertical progress.',
      tags: ['Formwork', 'Modular'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '12 Months',
      scope: 'Perimeter scaffolding, formwork support'
    },
    {
      id: 3,
      title: 'Refinery Access Solutions',
      location: 'Tuas',
      type: 'Oil & Gas',
      imageUrl: '/assets/saflink-proj/IMG_4015.JPG',
      images: [
        '/assets/saflink-proj/IMG_4015.JPG',
        '/assets/saflink-proj/IMG_4015%20(copy).JPG',
        '/assets/saflink-proj/IMG_4015%20(another%20copy).JPG',
        '/assets/saflink-proj/IMG_4015%20(3rd%20copy).JPG'
      ],
      description: 'Certified scaffolding and temporary works for petroleum industry clients.',
      fullDescription: 'Delivered specialized access solutions for a refinery expansion project in Tuas. Our certified scaffolding designs met the stringent requirements of the oil and gas sector.',
      tags: ['Certified', 'Compliant'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '8 Months',
      scope: 'Pipe rack access, vessel entry'
    },
    {
      id: 4,
      title: 'Pharmaceutical & Semiconductor',
      location: 'Woodlands',
      type: 'Clean Room',
      imageUrl: '/assets/saflink-proj/IMG_4016.JPG',
      images: [
        '/assets/saflink-proj/IMG_4016.JPG',
        '/assets/saflink-proj/IMG_4019.JPG',
        '/assets/saflink-proj/IMG_4020.JPG'
      ],
      description: 'Contamination-free scaffolding for FAB and clean room environments.',
      fullDescription: 'Provided clean room-compatible scaffolding for a pharmaceutical facility in Woodlands. We utilized non-shedding materials and strict contamination control procedures.',
      tags: ['Clean Room', 'FAB'],
      compliance: { mom: true, certified: true, safety: true },
      duration: '4 Months',
      scope: 'Clean room access, equipment installation'
    },
    {
      id: 5,
      title: 'Infrastructure & Maintenance',
      location: 'Island-wide',
      type: 'Infrastructure',
      imageUrl: '/assets/saflink-proj/IMG_4017.JPG',
      images: [
        '/assets/saflink-proj/IMG_4017.JPG',
        '/assets/saflink-proj/IMG_4021.JPG',
        '/assets/saflink-proj/IMG_4022.JPG'
      ],
      description: 'Rapid-deploy scaffolding for infrastructure upgrades and repair works.',
      fullDescription: 'Supported various infrastructure upgrade projects across Singapore with our rapid-deployment scaffolding teams. Ensuring minimal disruption to public services while maintaining high safety standards.',
      tags: ['Quick Setup', 'Reliable'],
      compliance: { mom: true, certified: true, safety: true },
      duration: 'Ongoing',
      scope: 'Bridge rendering, tunnel maintenance'
    },
    {
      id: 6,
      title: 'Multi-Sector Projects',
      location: 'Various',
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

  openProject(project: Project): void {
    this.selectedProject = project;
    this.modalImageIndex = 0;
    this.isModalOpen = true;
    document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
  }

  closeProject(): void {
    this.isModalOpen = false;
    setTimeout(() => {
      this.selectedProject = null;
    }, 300); // Wait for fade out animation
    document.body.style.overflow = '';
  }

  getModalImages(): string[] {
    return this.selectedProject?.images ?? [];
  }

  getCurrentModalImage(): string {
    const images = this.getModalImages();
    return images[this.modalImageIndex] ?? '';
  }

  nextModalImage(): void {
    const images = this.getModalImages();
    if (images.length <= 1) return;
    this.modalImageIndex = (this.modalImageIndex + 1) % images.length;
  }

  prevModalImage(): void {
    const images = this.getModalImages();
    if (images.length <= 1) return;
    this.modalImageIndex = (this.modalImageIndex - 1 + images.length) % images.length;
  }

  goToModalImage(index: number): void {
    const images = this.getModalImages();
    if (index >= 0 && index < images.length) {
      this.modalImageIndex = index;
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
