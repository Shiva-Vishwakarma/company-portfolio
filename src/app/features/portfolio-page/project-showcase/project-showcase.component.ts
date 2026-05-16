import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-showcase',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-showcase.component.html',
  styleUrls: ['./project-showcase.component.css']
})
export class ProjectShowcaseComponent {
  showcases = [
    {
      title: 'Global Logistics Hub',
      description: 'A massive digital transformation for a Fortune 500 logistics provider, integrating real-time AI tracking and automated routing.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
      metrics: [
        { label: 'Efficiency', value: '+45%' },
        { label: 'Uptime', value: '99.9%' },
        { label: 'Users', value: '2M+' }
      ]
    },
    {
      title: 'FinEdge Analytics',
      description: 'Predictive financial modeling platform used by tier-1 banks to anticipate market shifts with 94% accuracy.',
      image: 'https://images.unsplash.com/photo-1611974714652-51df09e23588?auto=format&fit=crop&q=80&w=1200',
      metrics: [
        { label: 'ROI', value: '300%' },
        { label: 'Latency', value: '12ms' },
        { label: 'Security', value: 'Tier-4' }
      ]
    }
  ];
}
