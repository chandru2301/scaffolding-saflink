import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logo.component.html',
  styleUrls: ['./logo.component.scss']
})
export class LogoComponent {
  @Input() logoText: string = 'Saflink';
  @Input() imageUrl?: string;
  @Input() altText?: string;
  @Input() width: number = 120;
  @Input() height: number = 40;
  @Input() fontSize: number = 24;
}

