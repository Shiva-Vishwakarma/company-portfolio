import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials-grid.component.html',
  styleUrls: ['./testimonials-grid.component.css']
})
export class TestimonialsGridComponent {
  filters = ['All', 'Web Dev', 'Mobile', 'AI Solutions', 'Cloud'];
  activeFilter = signal('All');

  testimonials = [
    { name: 'Sarah Miller', role: 'CEO @ HealthTrack', category: 'Mobile', text: 'The mobile app developed by Antigravity is a game-changer. Our patient engagement increased by 150%.' },
    { name: 'David Chen', role: 'CTO @ Finly', category: 'AI Solutions', text: 'Their AI predictive models are incredibly accurate. We\'ve automated 40% of our manual risk assessments.' },
    { name: 'Mark Wilson', role: 'Founder @ CloudNet', category: 'Cloud', text: 'Migration was seamless. Zero downtime and a 50% reduction in server costs. Highly recommended.' },
    { name: 'Aisha Khan', role: 'Dev Lead @ EduPro', category: 'Web Dev', text: 'The Angular architecture they built is clean, scalable, and extremely fast. A pleasure to work with.' },
    { name: 'Robert Blake', role: 'Product Manager @ RetailX', category: 'Web Dev', text: 'Our conversion rates spiked after the UI/UX overhaul. The glassmorphism design is breathtaking.' },
    { name: 'Sofia Lopez', role: 'Director @ BioTech', category: 'AI Solutions', text: 'Cutting-edge solutions for complex biological data processing. Truly an expert team.' }
  ];

  filteredTestimonials = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All') return this.testimonials;
    return this.testimonials.filter(t => t.category === filter);
  });

  setFilter(f: string) {
    this.activeFilter.set(f);
  }
}
