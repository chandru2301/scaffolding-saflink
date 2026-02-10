import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CertificatesService, Certificate, CertificateCategory } from '../../shared/services/certificates.service';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ClientsSectionComponent } from '../../shared/components/clients-section/clients-section.component';

@Component({
  selector: 'app-certificates',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent, NavbarComponent, FooterComponent, ClientsSectionComponent],
  templateUrl: './certificates.component.html',
  styleUrls: ['./certificates.component.scss']
})
export class CertificatesComponent implements OnInit {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly certificatesService = inject(CertificatesService);

  selectedCategory = signal<CertificateCategory>('all');
  certificates = signal<Certificate[]>([]);
  categories = signal<Array<{ key: CertificateCategory; label: string; count: number }>>([]);
  isLoading = signal(false);

  filteredCertificates = computed(() => {
    return this.certificates();
  });

  ngOnInit(): void {
    this.loadCategories();
    this.loadCertificates();
  }

  loadCategories(): void {
    this.categories.set(this.certificatesService.getCategories());
  }

  loadCertificates(): void {
    this.isLoading.set(true);
    setTimeout(() => {
      const certs = this.certificatesService.getCertificates(this.selectedCategory());
      this.certificates.set(certs);
      this.isLoading.set(false);
    }, 300);
  }

  selectCategory(category: CertificateCategory): void {
    if (this.selectedCategory() === category) {
      return;
    }
    this.selectedCategory.set(category);
    this.loadCertificates();
  }

  scrollToCertificatesSection(): void {
    const section = document.getElementById('certificates-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  getTypeBadgeClass(type: string): string {
    switch (type) {
      case 'ASC':
        return 'badge-asc';
      case 'ISO':
        return 'badge-iso';
      case 'BizSAFE':
        return 'badge-bizsafe';
      default:
        return 'badge-default';
    }
  }

  getPdfUrl(filePath: string): SafeResourceUrl {
    // Use direct PDF embed with view parameters optimized for mobile
    // FitH = Fit to height, toolbar=0 = hide toolbar, navpanes=0 = hide navigation
    const isMobile = window.innerWidth <= 768;
    const viewParam = isMobile ? 'FitV' : 'FitH'; // FitV for mobile (vertical fit), FitH for desktop (horizontal fit)
    const url = filePath + `#view=${viewParam}&toolbar=0&navpanes=0&zoom=page-fit`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}

