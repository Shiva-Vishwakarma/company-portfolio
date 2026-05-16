import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-case-study-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-overview.component.html',
  styleUrls: ['./case-study-overview.component.css']
})
export class CaseStudyOverviewComponent {
  @Input() id: string | null = null;
  objectives = [
    'Sub-millisecond transaction processing',
    'Real-time predictive market analytics',
    'Multi-layer biometric security integration',
    'Seamless cloud-native scalability'
  ];
}
