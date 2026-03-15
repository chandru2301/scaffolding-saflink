import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs/operators';
import { inject } from '@angular/core';
import { LogoComponent } from '../logo/logo.component';

interface DropdownItem {
  label: string;
  path: string;
}

interface NavigationLink {
  label: string;
  path: string;
  dropdown?: DropdownItem[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, LogoComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  
  isSticky: boolean = false;
  isMobileMenuOpen: boolean = false;
  openDropdown = signal<string | null>(null);
  private routeSignal = signal<string>('');

  logoText: string = 'Saflink';
  logoImageUrl: string = '/assets/saflink.webp';
  logoAltText: string = 'Saflink Group Logo';

  navigationLinks: NavigationLink[] = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { 
      label: 'Services', 
      path: '/services',
      dropdown: [
        { label: 'Scaffolding', path: '/services' }
      ]
    },
    { 
      label: 'Projects', 
      path: '/projects',
      dropdown: [
        { label: 'Ongoing Projects', path: '/projects/ongoing' },
        { label: 'Completed Projects', path: '/projects/completed' }
      ]
    },
    { label: 'Clients', path: '/clients' },
    { label: 'Certificates & Awards', path: '/certificates' },
    { label: 'Contact', path: '/contact' }
  ];

  ctaText: string = 'Get Quote';

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollPosition = window.pageYOffset || this.document.documentElement.scrollTop || 0;
    const wasSticky = this.isSticky;
    this.isSticky = scrollPosition > 50;
    
    // Update body class for styling purposes
    if (this.isSticky !== wasSticky) {
      if (this.isSticky) {
        this.document.body.classList.add('navbar-sticky-active');
      } else {
        this.document.body.classList.remove('navbar-sticky-active');
      }
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.navbar-item-dropdown')) {
      this.openDropdown.set(null);
    }
  }

  ngOnInit(): void {
    this.routeSignal.set(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        this.routeSignal.set(this.router.url);
        this.cdr.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.document.body.classList.remove('navbar-sticky-active');
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (!this.isMobileMenuOpen) {
      this.openDropdown.set(null);
    }
  }

  toggleDropdown(event: Event, linkLabel: string): void {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.openDropdown() === linkLabel) {
      this.openDropdown.set(null);
    } else {
      this.openDropdown.set(linkLabel);
    }
  }

  handleLinkClick(event: Event, path: string): void {
    event.preventDefault();
    this.isMobileMenuOpen = false;
    this.openDropdown.set(null);
    
    // Navigate using Angular Router
    this.router.navigate([path]).catch(err => {
      console.error('Navigation error:', err);
    });
  }

  handleDropdownItemClick(event: Event, path: string): void {
    event.preventDefault();
    event.stopPropagation();
    this.isMobileMenuOpen = false;
    this.openDropdown.set(null);
    
    // Navigate using Angular Router
    this.router.navigate([path]).catch(err => {
      console.error('Navigation error:', err);
    });
  }

  handleCtaClick(): void {
    this.isMobileMenuOpen = false;
    this.openDropdown.set(null);
    this.router.navigate(['/contact']);
  }

  hasDropdown(link: NavigationLink): boolean {
    return !!link.dropdown && link.dropdown.length > 0;
  }

  isDropdownOpen(linkLabel: string): boolean {
    return this.openDropdown() === linkLabel;
  }

  isRouteActive(path: string, exact = false): boolean {
    void this.routeSignal();
    const url = this.router.url.split('?')[0].replace(/\/$/, '') || '/';
    const normalizedPath = path.replace(/\/$/, '') || '/';
    if (exact) {
      return url === normalizedPath || url === normalizedPath + '/';
    }
    return url === normalizedPath || url.startsWith(normalizedPath + '/');
  }

  isHomeActive(): boolean {
    void this.routeSignal();
    const url = this.router.url.split('?')[0].replace(/\/$/, '') || '/';
    return url === '' || url === '/' || url === '/home';
  }
}

