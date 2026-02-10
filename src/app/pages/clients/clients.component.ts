import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';
import { ClientsSectionComponent } from '../../shared/components/clients-section/clients-section.component';
import { IconComponent } from '../../shared/components/icon/icon.component';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, FooterComponent, ClientsSectionComponent, IconComponent],
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.scss']
})
export class ClientsComponent {
}