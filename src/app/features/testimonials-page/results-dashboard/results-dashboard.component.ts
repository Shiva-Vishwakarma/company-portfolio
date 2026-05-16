import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-results-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results-dashboard.component.html',
  styleUrls: ['./results-dashboard.component.css']
})
export class ResultsDashboardComponent {
  metrics = [
    { val: '$45M+', lab: 'Revenue Generated', trend: 'up', change: '24%' },
    { val: '3.5M', lab: 'New Users Acquired', trend: 'up', change: '15%' },
    { val: '99.9%', lab: 'System Uptime', trend: 'up', change: '2%' }
  ];
}
