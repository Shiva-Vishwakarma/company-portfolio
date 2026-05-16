import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  testimonials = [
    {
      brand: 'TECHFLOW',
      name: 'Jonathan Miller',
      role: 'CTO at TechFlow',
      text: 'Nexus delivered a complex cloud migration ahead of schedule. Their DevOps expertise is truly world-class.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jonathan'
    },
    {
      brand: 'BIOCORE',
      name: 'Sarah Chen',
      role: 'Head of Product',
      text: 'The AI solution provided by Nexus has increased our inventory efficiency by 40%. Highly professional team.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      brand: 'NEXUS BANK',
      name: 'Robert Thorne',
      role: 'Global Security Lead',
      text: 'Cybersecurity is our top priority, and Nexus has proven to be the most reliable partner in this domain.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert'
    }
  ];
}
