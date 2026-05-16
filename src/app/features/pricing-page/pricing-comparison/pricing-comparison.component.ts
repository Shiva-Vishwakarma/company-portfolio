import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing-comparison',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing-comparison.component.html',
  styleUrls: ['./pricing-comparison.component.css']
})
export class PricingComparisonComponent {
  comparisonRows = [
    { name: 'Core Framework', starter: 'Angular', pro: 'Angular + AI', enterprise: 'Custom Ecosystem' },
    { name: 'Cloud Provider', starter: 'Shared', pro: 'Dedicated AWS', enterprise: 'Multi-Cloud' },
    { name: 'Security', starter: 'Standard', pro: 'Enterprise', enterprise: 'Military-Grade' },
    { name: 'Support', starter: 'Email', pro: '24/7 Priority', enterprise: 'Dedicated Lead' },
    { name: 'CI/CD Pipelines', starter: 'Basic', pro: 'Full Automation', enterprise: 'Advanced DevOps' },
    { name: 'Scalability', starter: 'Limited', pro: 'High', enterprise: 'Unlimited' }
  ];
}
