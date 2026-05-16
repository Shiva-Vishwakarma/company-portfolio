import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing-plans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing-plans.component.html',
  styleUrls: ['./pricing-plans.component.css']
})
export class PricingPlansComponent {
  plans = [
    {
      name: 'Starter',
      desc: 'Ideal for early-stage startups needing a solid digital foundation.',
      price: '2,499',
      features: [
        'Custom Web Development',
        'UI/UX Design Concept',
        'Standard SEO Setup',
        '3 Months Support',
        'Cloud Deployment'
      ],
      cta: 'Get Started',
      featured: false
    },
    {
      name: 'Professional',
      desc: 'Perfect for scaling businesses requiring advanced features and AI.',
      price: '5,999',
      features: [
        'Advanced Web & Mobile',
        'Full Design System',
        'AI Integration (Basic)',
        'DevOps Automation',
        'Priority 24/7 Support',
        'Enterprise Security'
      ],
      cta: 'Choose Pro',
      featured: true
    },
    {
      name: 'Custom',
      desc: 'Tailored enterprise solutions for global-scale infrastructures.',
      price: '9,999',
      features: [
        'Full Digital Transformation',
        'Custom AI Ecosystem',
        'High-Scale Architecture',
        'Cybersecurity Audit',
        'Dedicated Dev Team',
        'Lifetime Optimization'
      ],
      cta: 'Contact Sales',
      featured: false
    }
  ];
}
