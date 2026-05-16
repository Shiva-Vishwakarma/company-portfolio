import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-case-study-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-results.component.html',
  styleUrls: ['./case-study-results.component.css']
})
export class CaseStudyResultsComponent {
  @Input() id: string | null = null;
  results = [
    { value: '45%', label: 'Efficiency Boost', desc: 'Reduction in overall transaction processing time through system optimization.' },
    { value: '2M+', label: 'Daily Users', desc: 'Seamlessly handling high-concurrency traffic during peak global market hours.' },
    { value: 'Zero', label: 'Security Breaches', desc: 'Maintaining enterprise-grade security standards with 24/7 proactive monitoring.' }
  ];
}
