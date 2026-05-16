import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-careers-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './careers-section.component.html',
  styleUrls: ['./careers-section.component.css']
})
export class CareersSectionComponent {
  jobs = [
    { title: 'Senior Angular Developer', type: 'Full-time', location: 'Remote / Berlin' },
    { title: 'AI Solutions Architect', type: 'Full-time', location: 'Remote / London' },
    { title: 'Product Designer (UI/UX)', type: 'Full-time', location: 'Remote / NYC' },
    { title: 'DevOps Engineer', type: 'Contract', location: 'Remote' }
  ];
}
