import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrls: ['./pricing.component.css']
})
export class PricingComponent {
  isYearly = signal(false);

  plans = [
    {
      name: 'Startup',
      monthlyPrice: 99,
      yearlyPrice: 790,
      description: 'Perfect for small teams and MVPs.',
      features: ['Web Development', 'Basic UI/UX Design', 'Cloud Hosting', '24/7 Email Support'],
      featured: false
    },
    {
      name: 'Business',
      monthlyPrice: 299,
      yearlyPrice: 2390,
      description: 'Ideal for scaling enterprises.',
      features: ['Full Stack Development', 'Advanced AI Modules', 'Dedicated DevOps Team', 'Priority Support'],
      featured: true
    },
    {
      name: 'Enterprise',
      monthlyPrice: 999,
      yearlyPrice: 7990,
      description: 'Custom solutions for global scale.',
      features: ['Digital Transformation', 'Cybersecurity Suite', 'Dedicated Project Manager', 'On-site Consulting'],
      featured: false
    }
  ];
}
