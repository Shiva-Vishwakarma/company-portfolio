import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-featured-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './featured-testimonials.component.html',
  styleUrls: ['./featured-testimonials.component.css']
})
export class FeaturedTestimonialsComponent {
  featured = [
    {
      name: 'Jonathan Vance',
      role: 'Head of Engineering',
      company: 'TechFlow Systems',
      text: 'Antigravity transformed our legacy infrastructure into a high-performance ecosystem. Their AI solutions didn\'t just optimize our flow; they redefined our business model.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      stats: [
        { val: '+300%', lab: 'Growth Speed' },
        { val: '-60%', lab: 'Operational Cost' }
      ]
    },
    {
      name: 'Elena Rodriguez',
      role: 'Chief Product Officer',
      company: 'Global Retailers',
      text: 'The UI/UX design quality is absolutely world-class. Our user engagement metrics doubled within 3 months of the new mobile app launch. Truly enterprise-grade work.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      stats: [
        { val: '2X', lab: 'User Engagement' },
        { val: '+45%', lab: 'Conversion Rate' }
      ]
    }
  ];
}
