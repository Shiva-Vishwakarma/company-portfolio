import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tech-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tech-stats.component.html',
  styleUrls: ['./tech-stats.component.css']
})
export class TechStatsComponent {
  stats = [
    { value: '50+', label: 'Tech Stack Tools', progress: 95 },
    { value: '100+', label: 'APIs Developed', progress: 85 },
    { value: '25+', label: 'Cloud Clusters', progress: 90 },
    { value: '500k', label: 'Lines of Code', progress: 98 }
  ];
}
