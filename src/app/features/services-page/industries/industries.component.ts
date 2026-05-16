import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.css']
})
export class IndustriesComponent {
  industries = [
    { name: 'FinTech', icon: '🏦', desc: 'Secure banking and payment ecosystems.' },
    { name: 'HealthTech', icon: '🏥', desc: 'Innovative healthcare management systems.' },
    { name: 'E-commerce', icon: '🛒', desc: 'High-conversion retail platforms.' },
    { name: 'EdTech', icon: '🎓', desc: 'Interactive learning and training portals.' },
    { name: 'Logistics', icon: '🚛', desc: 'Real-time supply chain tracking.' },
    { name: 'SaaS', icon: '🏢', desc: 'Scalable multi-tenant cloud software.' }
  ];
}
