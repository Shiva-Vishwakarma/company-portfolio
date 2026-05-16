import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trust-metrics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trust-metrics.component.html',
  styleUrls: ['./trust-metrics.component.css']
})
export class TrustMetricsComponent {
  stats = [
    { value: '500+', label: 'Happy Clients' },
    { value: '1.2k', label: 'Projects Delivered' },
    { value: '98%', label: 'Retention Rate' },
    { value: '45', label: 'Countries Served' },
    { value: '10M+', label: 'User Reach' }
  ];
}
