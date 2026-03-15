import { Component, OnInit, signal, AfterViewInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientsService, Client } from '../../services/clients.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-clients-section',
  standalone: true,
  imports: [CommonModule, IconComponent],
  templateUrl: './clients-section.component.html',
  styleUrls: ['./clients-section.component.scss']
})
export class ClientsSectionComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('marqueeContainer', { static: false }) marqueeContainer!: ElementRef<HTMLDivElement>;
  
  clients = signal<Client[]>([]);
  isInViewport = signal(false);
  
  private intersectionObserver?: IntersectionObserver;
  private animationId?: number;

  constructor(private clientsService: ClientsService) {}

  ngOnInit(): void {
    this.clients.set(this.clientsService.getClients());
  }

  ngAfterViewInit(): void {
    this.setupIntersectionObserver();
  }

  ngOnDestroy(): void {
    this.disconnectIntersectionObserver();
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private setupIntersectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    setTimeout(() => {
      const element = this.marqueeContainer?.nativeElement;
      if (!element) {
        return;
      }

      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            this.isInViewport.set(entry.isIntersecting);
          });
        },
        {
          threshold: 0.1,
          rootMargin: '50px'
        }
      );

      this.intersectionObserver.observe(element);
    }, 100);
  }

  private disconnectIntersectionObserver(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = undefined;
    }
  }

  /** Display count for the "Trusted by X+ Clients" headline (actual logo count may differ). */
  readonly displayClientCount = 100;

  getClientCount(): number {
    return this.clientsService.getClientCount();
  }

  getFirstRowClients(): Client[] {
    const allClients = this.clients();
    const third = Math.ceil(allClients.length / 3);
    return allClients.slice(0, third);
  }

  getSecondRowClients(): Client[] {
    const allClients = this.clients();
    const third = Math.ceil(allClients.length / 3);
    return allClients.slice(third, third * 2);
  }

  getThirdRowClients(): Client[] {
    const allClients = this.clients();
    const third = Math.ceil(allClients.length / 3);
    return allClients.slice(third * 2);
  }
}

