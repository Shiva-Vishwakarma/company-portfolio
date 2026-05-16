import { Component, Input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-case-study-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-study-hero.component.html',
  styleUrls: ['./case-study-hero.component.css']
})
export class CaseStudyHeroComponent {
  @Input() id: string | null = null;

  // Mock project data - in a real app this would come from a service
  project = computed(() => ({
    title: 'Quantum Banking Ecosystem',
    category: 'FinTech / SaaS',
    industry: 'Financial Services',
    description: 'Transforming global banking infrastructure with a high-performance, AI-driven digital ecosystem.',
    tech: ['Angular 18', 'Node.js', 'AWS', 'TensorFlow'],
    heroImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
    meta: [
      { label: 'Client', value: 'Global FinCorp' },
      { label: 'Timeline', value: '8 Months' },
      { label: 'Role', value: 'End-to-End Dev' },
      { label: 'Impact', value: '+45% Efficiency' }
    ]
  }));
}
