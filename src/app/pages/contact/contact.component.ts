import { Component, OnInit, OnDestroy, AfterViewInit, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { ContactService } from '../../shared/services/contact.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NavbarComponent,
    FooterComponent,
    IconComponent
  ],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit, OnDestroy, AfterViewInit {
  private fb = inject(FormBuilder);
  private contactService = inject(ContactService);
  private observer!: IntersectionObserver;

  contactForm!: FormGroup;
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal<string | null>(null);

  // Configuration - can be moved to environment or service
  whatsappNumber = '+6564649020';
  contactEmail = 'admin@saflink.net';
  contactPhone = '+65 6464 9020';
  officeHours = 'Monday - Friday: 9:00 AM - 6:00 PM';
  singaporeAddress = '2 Joo Koon Rd, 628966, Singapore';

  ngOnInit(): void {
    this.initializeForm();
    this.initializeScrollObserver();
  }

  ngAfterViewInit(): void {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => this.observer.observe(el));
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private initializeScrollObserver(): void {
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

  openOfficeMap(): void {
    const mapUrl = 'https://www.google.com/maps?q=280+Woodlands+Ind+Park+E5,+Singapore+757322';
    window.open(mapUrl, '_blank');
  }

  openStoreMap(): void {
    const mapUrl = 'https://www.google.com/maps?q=2+Joo+Koon+Rd,+628966,+Singapore';
    window.open(mapUrl, '_blank');
  }

  private initializeForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  getWhatsAppUrl(): string {
    // Remove any non-digit characters except + for WhatsApp URL
    const cleanNumber = this.whatsappNumber.replace(/[^\d+]/g, '');
    return `https://wa.me/${cleanNumber}`;
  }

  getTelUrl(): string {
    // Remove spaces from phone number for tel: link
    const cleanPhone = this.contactPhone.replace(/\s/g, '');
    return `tel:${cleanPhone}`;
  }

  scrollToFormSection(): void {
    const formSection = document.getElementById('form-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.markFormGroupTouched(this.contactForm);
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(null);
    this.submitSuccess.set(false);

    const formData = this.contactForm.value as { name: string; email: string; phone?: string; message: string };

    this.contactService.submitContactForm(formData).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.contactForm.reset();
        setTimeout(() => this.submitSuccess.set(false), 5000);
      },
      error: (err) => {
        this.isSubmitting.set(false);
        const message = err?.error?.message ?? err?.message ?? 'Failed to send message. Please try again or email us directly.';
        this.submitError.set(message);
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string | null {
    const control = this.contactForm.get(fieldName);
    if (control && control.invalid && control.touched) {
      if (control.errors?.['required']) {
        return `${this.getFieldLabel(fieldName)} is required`;
      }
      if (control.errors?.['email']) {
        return 'Please enter a valid email address';
      }
      if (control.errors?.['minlength']) {
        const requiredLength = control.errors['minlength'].requiredLength;
        return `${this.getFieldLabel(fieldName)} must be at least ${requiredLength} characters`;
      }
    }
    return null;
  }

  private getFieldLabel(fieldName: string): string {
    const labels: Record<string, string> = {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      message: 'Message'
    };
    return labels[fieldName] || fieldName;
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.contactForm.get(fieldName);
    return !!(control && control.invalid && control.touched);
  }
}

